import type { APIRoute } from 'astro';
import { blogBrand, blogTagline, blogPosts } from '../data/blog';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://example.com');
  const items = blogPosts
    .map(
      (post) => `  <item>
    <title>${post.title.replace(/&/g, '&amp;')}</title>
    <link>${new URL(`/blog/${post.slug}/`, base).href}</link>
    <guid>${new URL(`/blog/${post.slug}/`, base).href}</guid>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    <description>${post.excerpt.replace(/&/g, '&amp;')}</description>
  </item>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${blogBrand} Journal</title>
  <link>${new URL('/blog/', base).href}</link>
  <description>${blogTagline}</description>
${items}
</channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
