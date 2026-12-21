import type { APIRoute } from 'astro';
import { entries } from '../data';
import { absoluteUrl } from '../lib/seo';

// 静态页面自动发现：src/pages/ 下的 .astro 文件（排除 404、动态路由 [id]）
// 新增普通页面无需手动改这里；新增词条来自 src/data/entries/*，自动进入 sitemap。
const staticPageModules = import.meta.glob('/src/pages/*.astro');

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = () => {
  const urls: { loc: string; lastmod?: string }[] = [];

  for (const key of Object.keys(staticPageModules).sort()) {
    const name = key.split('/').pop()!.replace(/\.astro$/, '');
    if (name === '404' || name.startsWith('[')) continue;
    urls.push({ loc: absoluteUrl(name === 'index' ? '/' : `/${name}/`) });
  }

  for (const entry of entries) {
    urls.push({ loc: absoluteUrl(`/entry/${entry.id}/`), lastmod: entry.date });
  }

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        (u) =>
          `  <url><loc>${escapeXml(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`,
      )
      .join('\n') +
    '\n</urlset>\n';

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
