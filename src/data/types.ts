/** 首页「你知道吗？」问题文本的一段；带 link 的段落会渲染成可点击的高亮词条 */
export interface Segment {
  text: string;
  /** 站内词条 id，或站内绝对路径（以 / 开头） */
  link?: string;
}

/** 词条详情页的正文块 */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'list'; items: string[]; ordered?: boolean }
  | { kind: 'code'; code: string; caption?: string; file?: string; lines?: string }
  | { kind: 'callout'; title?: string; text: string }
  | { kind: 'table'; head: string[]; rows: string[][]; note?: string };

/** 源码坐标（路径相对解包后的 scripts/ 目录） */
export interface SourceRef {
  file: string;
  lines?: string;
  note: string;
}

export interface Entry {
  /** URL 片段：/entry/<id>/ */
  id: string;
  /** 首页「你知道吗？」里的问句，由若干段组成，可高亮 1~3 个关键词 */
  segments: Segment[];
  /** 纯文本问句，用于 <title>、列表与搜索 */
  short: string;
  /** 一句话答案 */
  answer: string;
  /** 卡片摘要 */
  teaser: string;
  /** 第一个标签作为主分类 */
  tags: string[];
  /** 收录日期 YYYY-MM-DD */
  date: string;
  /** 是否参与首页默认展示 */
  featured?: boolean;
  blocks: Block[];
  sources: SourceRef[];
  related?: string[];
}

/** 「候选」页里的线索：还没写成正式词条的源码发现 */
export interface Candidate {
  id: string;
  title: string;
  status: '待考证' | '整理中' | '待复现';
  lead: string;
  next: string;
  anchor: SourceRef;
}
