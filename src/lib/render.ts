import type { Segment } from '../data/types';
import { withBase } from './site';

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function resolveHref(link: string): string {
  if (link.startsWith('#')) return link;
  if (link.startsWith('/')) return withBase(link);
  return withBase(`/entry/${link}/`);
}

/**
 * 极简行内标记渲染：
 *   `code`、**加粗**、[文本](/站内路径)
 * 先转义 HTML，因此内容里不能写原生 HTML。
 */
export function renderInline(src: string): string {
  const codes: string[] = [];
  let s = src.replace(/`([^`]+)`/g, (_, code: string) => {
    codes.push(code);
    return `\u0000${codes.length - 1}\u0000`;
  });

  s = escapeHtml(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, href: string) => {
    const safeHref = href.startsWith('/')
      ? withBase(href)
      : href.startsWith('#') || href.startsWith('https://')
        ? href
        : '#';
    return `<a href="${safeHref}">${text}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => `<code>${escapeHtml(codes[Number(i)])}</code>`);
  return s;
}

/** 把问句片段渲染成 HTML；高亮词渲染为 .kw 链接 */
export function renderQuestion(segments: Segment[]): string {
  return segments
    .map((seg) =>
      seg.link
        ? `<a class="kw" href="${resolveHref(seg.link)}">${escapeHtml(seg.text)}</a>`
        : escapeHtml(seg.text),
    )
    .join('');
}

export function plainQuestion(segments: Segment[]): string {
  return segments.map((s) => s.text).join('');
}
