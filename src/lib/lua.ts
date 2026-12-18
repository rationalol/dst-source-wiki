import { escapeHtml } from './render';

const LUA_KEYWORDS = new Set([
  'and', 'break', 'do', 'else', 'elseif', 'end', 'false', 'for', 'function', 'goto', 'if', 'in',
  'local', 'nil', 'not', 'or', 'repeat', 'return', 'then', 'true', 'until', 'while',
]);

/**
 * 极简 Lua 高亮：注释、字符串、数字、关键字。
 * 先 tokenize 再逐个转义，保证不会把用户内容当 HTML 解释。
 */
export function highlightLua(code: string): string {
  const re = /(--\[\[[\s\S]*?\]\]|--[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    out += escapeHtml(code.slice(last, m.index));
    if (m[1]) {
      out += `<span class="tok-c">${escapeHtml(m[1])}</span>`;
    } else if (m[2]) {
      out += `<span class="tok-s">${escapeHtml(m[2])}</span>`;
    } else if (m[3]) {
      out += `<span class="tok-n">${escapeHtml(m[3])}</span>`;
    } else if (m[4]) {
      out += LUA_KEYWORDS.has(m[4]) ? `<span class="tok-k">${escapeHtml(m[4])}</span>` : escapeHtml(m[4]);
    }
    last = m.index + m[0].length;
  }
  out += escapeHtml(code.slice(last));
  return out;
}
