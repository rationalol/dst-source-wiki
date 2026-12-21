/**
 * 部署子路径：GitHub Pages 项目站点构建时为 '/dst-source-wiki'，本地开发 / 预览为 ''。
 * 所有站内绝对路径都要经过 withBase()，否则部署到子路径后会 404。
 */
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/** 给以 / 开头的站内绝对路径补上部署子路径；片段锚点（#…）等原样返回 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${BASE}${path}`;
}

export const SITE = {
  name: "Don't Starve?",
  /** 线上正式地址（GitHub Pages 子路径） */
  url: 'https://rationalol.github.io/dst-source-wiki/',
  tagline: '从 DST 脚本源码里挖出来的冷知识',
  description:
    '一个收集《饥荒：联机版》（Don\'t Starve Together）鲜为人知机制的百科：每一条冷知识都附有脚本源码坐标，逐行核对，可以自己复现。',
  /** 本机 DST 的 version.txt */
  gameVersion: '765779',
  /** 解包来源 */
  bundle: 'data/databundles/scripts.zip',
  founded: '2026-12-17',
  /** GitHub 仓库地址 */
  repoUrl: 'https://github.com/rationalol/dst-source-wiki',
  /** 社交分享图（public/og.png，由 scripts/build-og.mjs 生成，1200×630） */
  ogImage: { path: '/og.png', width: 1200, height: 630, alt: "Don't Starve? —— 从《饥荒：联机版》脚本源码里挖出来的冷知识" },
} as const;

/** 站点验证码（可选）：在 GitHub 仓库 Settings → Variables 里配置后自动注入 meta 标签 */
export const VERIFICATION = {
  google: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION as string | undefined,
  bing: import.meta.env.PUBLIC_BING_SITE_VERIFICATION as string | undefined,
};

/** 固定顺序的分类；词条的 tags[0] 即主分类 */
export const CATEGORIES = ['隐藏属性', '生物', '角色', '物品', '烹饪', '世界', '战斗', '机制', '代码考古'] as const;

export const CATEGORY_BLURB: Record<string, string> = {
  隐藏属性: '面板上看不见、却真实参与判定的数值',
  生物: '怪物、动物与中立生物的源码行为',
  角色: '每位幸存者身上藏着的细节',
  物品: '道具、装备与容器',
  烹饪: '烹饪锅、食材与料理规则',
  世界: '天气、落雷与大地图机制',
  战斗: '伤害、减益与仇恨',
  机制: '跨系统的通用规则',
  代码考古: '废案、注释与开发者的痕迹',
};
