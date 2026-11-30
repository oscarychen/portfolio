import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AUTHOR_SUMMARY, SITE_NAME, SITE_URL } from '../consts';

// The full Markdown source of every blog post in one file, for AI assistants.
export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const parts = [
		`# ${SITE_NAME}: blog posts`,
		'',
		`> ${AUTHOR_SUMMARY}`,
		'',
		...posts.flatMap((post) => [
			'---',
			'',
			`## ${post.data.title}`,
			'',
			`URL: ${SITE_URL}/blog/${post.id}/`,
			`Published: ${post.data.pubDate.toISOString().slice(0, 10)}`,
			...(post.data.tags.length ? [`Tags: ${post.data.tags.join(', ')}`] : []),
			'',
			`${post.data.description}`,
			'',
			// Make relative links and images absolute so they work out of context.
			(post.body ?? '').trim().replace(/\]\(\//g, `](${SITE_URL}/`),
			'',
		]),
	];

	return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
