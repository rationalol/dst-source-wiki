// 生成社交分享图 public/og.png（1200×630），供 og:image / twitter:image 使用。
// 用法：node scripts/build-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'og.png');

const FONT = `'Noto Serif SC', 'Source Han Serif SC', 'Microsoft YaHei', 'PingFang SC', 'SimSun', serif`;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="78%" cy="18%" r="70%">
      <stop offset="0%" stop-color="#e6b45c" stop-opacity=".22"/>
      <stop offset="55%" stop-color="#e6b45c" stop-opacity=".04"/>
      <stop offset="100%" stop-color="#0b0f14" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e6b45c" stop-opacity="0"/>
      <stop offset="50%" stop-color="#e6b45c" stop-opacity=".9"/>
      <stop offset="100%" stop-color="#e6b45c" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0b0f14"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="0" y="0" width="1200" height="6" fill="#e6b45c" opacity=".85"/>

  <!-- 品牌图标（与 favicon.svg 同源） -->
  <g transform="translate(88, 62) scale(4.2)">
    <rect width="32" height="32" rx="8" fill="#131a23"/>
    <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="none" stroke="#e6b45c" stroke-opacity=".45"/>
    <path d="M16 2.6v3.1" stroke="#e6b45c" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M11.6 5.9h8.8" stroke="#e6b45c" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M10.2 9.4h11.6l1.5 11a2.1 2.1 0 0 1-2.1 2.4H10.8a2.1 2.1 0 0 1-2.1-2.4l1.5-11Z" stroke="#f2d391" stroke-width="1.5" fill="rgba(230,180,92,.15)"/>
    <path d="M16 12.4c1.8 2.1 2.9 3.5 2.9 5a2.9 2.9 0 1 1-5.8 0c0-1.5 1.1-2.9 2.9-5Z" fill="#e6b45c"/>
    <path d="M13.6 23.2 16 26.8l2.4-3.6" stroke="#e6b45c" stroke-width="1.2" stroke-linejoin="round" opacity=".7"/>
    <path d="M11.4 27.4h9.2" stroke="#e6b45c" stroke-width="1.6" stroke-linecap="round"/>
  </g>

  <text x="252" y="124" font-family="${FONT}" font-size="30" fill="#e6b45c" letter-spacing="6">DST FIELD NOTES</text>

  <text x="82" y="340" font-family="${FONT}" font-size="118" font-weight="900" fill="#f6efe0">Don&apos;t Starve?</text>

  <rect x="88" y="384" width="760" height="2" fill="url(#line)"/>

  <text x="88" y="452" font-family="${FONT}" font-size="38" font-weight="700" fill="#f2d391">你知道吗？</text>
  <text x="88" y="510" font-family="${FONT}" font-size="32" fill="#c9c2b2">从《饥荒：联机版》脚本源码里挖出来的冷知识</text>
  <text x="88" y="566" font-family="${FONT}" font-size="26" fill="#8f8a7e">每一条都附有源码坐标，逐行核对，可以自己复现</text>

  <text x="1112" y="560" text-anchor="end" font-family="'Consolas', 'Courier New', monospace" font-size="24" fill="#e6b45c" opacity=".55">item.prefab == "nightmarefuel"</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log(`wrote ${out}`);
