import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_NAME } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	const site = context.site.toString().replace(/\/$/, '');
	return rss({
		title: `${SITE_NAME}'s blog`,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
			// Full post HTML, with root-relative links made absolute for feed readers.
			content: (post.rendered?.html ?? '').replace(/(href|src)="\//g, `$1="${site}/`),
		})),
		customData: '<language>en-ca</language>',
	});
}
