import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../site.config';
import { absolute } from '../lib/url';

export async function GET(context: APIContext) {
  const name = site.variant === 'general' ? 'journal' : 'learn';
  const posts = (await getCollection(name, ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: `${site.name} ${site.blog.name}`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: absolute(`${site.blog.path}${p.id}/`),
    })),
  });
}
