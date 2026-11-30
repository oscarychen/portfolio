import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AUTHOR_SKILLS, AUTHOR_SUMMARY, SITE_NAME, SITE_URL, SOCIAL_LINKS } from '../consts';
import { projects } from '../data/projects';

// llms.txt (https://llmstxt.org): a Markdown overview of the site for AI assistants.
export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	const abs = (url: string) => (url.startsWith('http') ? url : `${SITE_URL}${url}`);

	const lines = [
		`# ${SITE_NAME}`,
		'',
		`> ${AUTHOR_SUMMARY} Based in Calgary, Alberta, Canada.`,
		'',
		`Skills: ${AUTHOR_SKILLS.join(', ')}.`,
		'',
		`To contact Oscar or request his resume, use the form at ${SITE_URL}/contact/. The full text of every blog post is in ${SITE_URL}/llms-full.txt.`,
		'',
		'## Pages',
		'',
		`- [Home](${SITE_URL}/): introduction and project timeline`,
		`- [About](${SITE_URL}/about/): background, from operations engineering in Alberta's oil industry to software engineering`,
		`- [Contact](${SITE_URL}/contact/): contact form, resume requests`,
		`- [Blog](${SITE_URL}/blog/): articles and notes`,
		'',
		'## Projects',
		'',
		...projects.map((p) => {
			const link = p.url ?? p.repo;
			const name = link ? `[${p.name}](${abs(link)})` : p.name;
			return `- ${name} (${p.date}): ${p.description.replace(/\.$/, '')}`;
		}),
		'',
		'## Blog posts',
		'',
		...posts.map(
			(post) =>
				`- [${post.data.title}](${SITE_URL}/blog/${post.id}/) (${post.data.pubDate.toISOString().slice(0, 10)}): ${post.data.description}`,
		),
		'',
		'## Optional',
		'',
		`- [GitHub](${SOCIAL_LINKS.github}): open-source code`,
		`- [Mastodon](${SOCIAL_LINKS.mastodon})`,
		`- [RSS feed](${SITE_URL}/rss.xml)`,
		'',
	];

	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
