import { BASE } from './site';

/** 线上正式地址（GitHub Pages 项目站点，与 astro.config.mjs 保持一致） */
export const PROD_ORIGIN = 'https://rationalol.github.io';
export const PROD_BASE = '/dst-source-wiki';

/** 站内路径（不含部署子路径）→ 线上绝对 URL */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${PROD_ORIGIN}${PROD_BASE}${clean}`;
}

/**
 * 把当前构建环境的 pathname 规范成线上 canonical URL：
 * - 去掉本地/生产环境各自的 base 前缀
 * - 忽略查询参数（如 /archive/?tag=… 统一指回 /archive/）
 */
export function canonicalUrl(pathname: string): string {
  let p = pathname || '/';
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length) || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  return absoluteUrl(p);
}

/** 把站内行内标记（`code`、**加粗**、[文本](链接)）转成纯文本，用于 meta description / JSON-LD */
export function plainText(md: string): string {
  return md
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 单行、截断到指定长度，避免 description 被截成半个词 */
export function clip(text: string, max = 150): string {
  const s = plainText(text);
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

/** 安全序列化 JSON-LD（防止 </script> 注入） */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** 二级页面的面包屑结构化数据：首页 > 当前页 */
export function breadcrumbLd(name: string, path: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) },
    ],
  };
}
