import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getPosts, postHref } from '../lib/posts';

export async function GET(context: APIContext) {
  const items = await getPosts();
  return rss({
    title: `${SITE.name}: blog`,
    description: SITE.description,
    site: context.site!,
    items: items.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.date,
      link: postHref(e),
      categories: e.data.tags,
    })),
  });
}
