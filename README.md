# Don't Starve? · DST-source-wiki

从《饥荒：联机版》（Don't Starve Together）脚本源码里挖出来的冷知识百科。
首页模仿百科的「你知道吗？」栏目：每期 6 个带高亮关键词的小问题，可以就地揭晓答案，也可以点进词条详情页查看完整解析与 `file:line` 源码坐标。

- 当前核对版本：**765779**（`version.txt`）
- 源码来源：`data/databundles/scripts.zip`（4098 个 Lua 文件），解包至本地 `game-scripts/scripts/`（已 gitignore）
- 已收录：25 条已核对词条 + 5 条「候选」线索

## 页面

| 路径 | 说明 |
| --- | --- |
| `/` | 首页：Hero、羊皮纸「你知道吗？」卡片（看答案 / 换一批 / 关键词跳转）、数据条、分类、最近收录 |
| `/entry/<id>/` | 词条详情：问句、一句话答案、解析（段落 / 列表 / 表格 / 代码块 / 提示卡）、源码坐标侧栏、相关词条、上下篇 |
| `/archive/` | 全部词条存档：分类筛选 + 关键词搜索，支持 `?tag=分类` 直达 |
| `/candidates/` | 候选题线索：读过源码但还没写成正式词条的线索与下一步 |
| `/about/` | 关于、核对方法、数据格式与新增词条流程 |

## 技术栈

- [Astro 5](https://astro.build/) 纯静态输出（无后端、无运行时数据库），共 19 个页面
- 原生 TypeScript 处理词条数据、行内标记渲染与 Lua 代码高亮
- 字体：Noto Serif SC（400 / 700 / 900），按站点用字子集化后放在 `public/fonts/`（每个字重约 180 KB）

## 目录结构

```
src/
  data/
    types.ts             # Entry / Block / Segment / SourceRef / Candidate 类型
    entries/
      world.ts           # 生物、隐藏属性与代码考古（9 条）
      characters.ts      # 角色相关（6 条）
      items.ts           # 物品、生物蛋与烹饪（6 条）
      mechanics.ts       # 通用机制、复活代价、狩猎踪迹与世界设置（4 条）
    candidates.ts        # 「候选」页线索
    index.ts             # 汇总、统计与查询辅助
  lib/
    render.ts            # 行内标记（`code` / **加粗** / [链接](...)）与问句渲染
    lua.ts               # 极简 Lua 语法高亮
    site.ts              # 站点信息与分类文案
  components/
    DidYouKnow.astro     # 首页「你知道吗？」卡片 + 换一批 / 看答案交互
    Blocks.astro         # 词条正文块渲染（含响应式表格）
    EntryCard.astro / BrandMark.astro
  layouts/Base.astro
  pages/
    index.astro  archive.astro  candidates.astro  about.astro  404.astro
    entry/[id].astro
  styles/global.css      # 设计系统（夜色底 + 羊皮纸卡片 + 灯焰金 / 词条蓝）
scripts/
  extract-scripts.py     # 解包 DST scripts.zip 到 game-scripts/
  build-fonts.py         # 扫描 src/ 用字并子集化字体
public/
  favicon.svg  robots.txt  fonts/
game-scripts/            # 本地解包出的 DST 源码（gitignore，仅核对用）
```

## 本地开发

```powershell
npm install
python scripts/extract-scripts.py    # 可选：解包本机 DST 源码，便于检索与核对行号

npm run dev        # http://localhost:4321（同时监听局域网）
npm run build      # 产物输出到 dist/
npm run preview    # 预览构建产物，同样监听局域网
```

### 局域网访问

`astro.config.mjs` 里已设置 `server.host: true` 与 `preview.host: true`，`dev` / `preview` 脚本也带了 `--host`，因此会监听所有网卡（`0.0.0.0:4321`）。同一 Wi-Fi / 局域网下的手机、平板或另一台电脑直接打开：

```
http://<本机局域网 IP>:4321/
```

- 查本机 IP：`ipconfig`（找 WLAN / 以太网的 IPv4 地址；本项目开发机为 `192.168.10.137`）。
- `npm run preview` 提供的是已构建的 `dist/`：改完内容要先 `npm run build` 再重启 preview；想边改边看就用 `npm run dev`（Vite HMR，同样可局域网访问）。
- 若其他设备打不开：确认在同一网段、路由器未开启 AP 隔离，并检查 Windows 防火墙是否放行 `node.exe` 的入站 TCP。需要时以管理员身份执行：

```powershell
New-NetFirewallRule -DisplayName "dst-wiki 4321" -Direction Inbound -Protocol TCP -LocalPort 4321 -Action Allow -Profile Private,Public
```

新增词条并引入了新汉字后，重新子集化字体再构建：

```powershell
python scripts/build-fonts.py
```

（字体脚本需要 `pip install fonttools brotli`。若跳过这一步，未包含在子集中的生僻字会回退到系统宋体，不影响功能。）

## 部署（GitHub Pages）

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动 `npm ci && npm run build` 并发布到 GitHub Pages：

- 线上地址：<https://rationalol.github.io/dst-source-wiki/>
- GitHub Pages 项目站点挂在 `/dst-source-wiki/` 子路径下：`astro.config.mjs` 在 CI（`GITHUB_ACTIONS=true`）里自动设置 `base`，本地开发 / 预览仍保持根路径 `http://localhost:4321`。
- 页面与数据里的站内绝对路径（`href="/archive/"`、Markdown 链接 `[文本](/entry/xxx/)` 等）必须包一层 `withBase()`（`src/lib/site.ts`），由它按 `import.meta.env.BASE_URL` 补上子路径；字体等 `public/` 资源在 CSS 里写 `/fonts/…`，Vite 构建时会自动加 `base`。
- 想在本地验证线上子路径效果：PowerShell 里设 `$env:GITHUB_ACTIONS="true"; npm run build`，然后 `npm run preview` 打开 <http://localhost:4321/dst-source-wiki/>（验证完可 `Remove-Item Env:GITHUB_ACTIONS` 恢复）。

## 新增一条冷知识

1. 在 `game-scripts/scripts/` 里定位实现（先看 `tuning.lua` / `constants.lua` 的定义，再对照 prefab / component 的使用处）。
2. 在 `src/data/entries/world.ts`、`characters.ts`、`items.ts` 或 `mechanics.ts` 的数组里追加一个 `Entry`：

```ts
{
  id: 'my-trivia',                       // → /entry/my-trivia/
  segments: [                            // 首页问句；带 link 的段渲染为高亮词条链接
    { text: '在 DST 里，' },
    { text: '关键词', link: 'my-trivia' },
    { text: '……？' },
  ],
  short: '纯文本问句，用于 <title>、列表与搜索',
  answer: '一句话答案，支持 `行内代码` 与 **加粗**。',
  teaser: '卡片摘要。',
  tags: ['物品', '机制'],                 // 第一个是主分类
  date: '2026-12-17',
  featured: true,                        // 是否优先进入首页默认批次
  blocks: [                              // 详情页正文
    { kind: 'p', text: '支持 `code`、**加粗**、[链接](/entry/luck/)。' },
    { kind: 'h', text: '小标题' },
    { kind: 'list', items: ['…'], ordered: false },
    { kind: 'code', file: 'prefabs/xxx.lua', lines: '10-12', code: '...' },
    { kind: 'callout', title: '提示', text: '…' },
    { kind: 'table', head: ['列 A', '列 B'], rows: [['a', '1']], note: '表注' },
  ],
  sources: [                             // 相对 game-scripts/scripts/ 的路径
    { file: 'prefabs/xxx.lua', lines: '10-12', note: '这段代码做了什么' },
  ],
  related: ['luck'],
}
```

3. 运行 `python scripts/build-fonts.py`（如引入新字）与 `npm run build`。
4. 有疑问或只有旁证的发现，先写进 `src/data/candidates.ts`（候选页），核对后再转为正式词条。

## 免责声明

非官方粉丝项目，与 Klei Entertainment 无关。《饥荒：联机版》的名称、内容与素材版权归 Klei Entertainment 所有；站内代码片段仅用于说明机制，版权归原作者所有。
