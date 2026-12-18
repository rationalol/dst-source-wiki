import { defineConfig } from 'astro/config';

// GitHub Pages 项目站点部署在子路径 /dst-source-wiki/ 下（CI 里 GITHUB_ACTIONS=true）。
// 本地开发 / 预览保持根路径 http://localhost:4321，站内链接统一经 src/lib/site.ts 的 withBase() 适配。
const GH_PAGES_BASE = '/dst-source-wiki';
const isGhPages = process.env.GITHUB_ACTIONS === 'true';

// https://astro.build/config
export default defineConfig({
  site: isGhPages ? `https://rationalol.github.io${GH_PAGES_BASE}/` : 'http://localhost:4321/',
  base: isGhPages ? GH_PAGES_BASE : '/',
  output: 'static',
  compressHTML: true,
  devToolbar: { enabled: false },
  // 局域网可访问：监听所有网卡（0.0.0.0），手机 / 同网段设备可用 http://<本机LAN IP>:4321/ 打开
  server: { host: true, port: 4321 },
  preview: { host: true, port: 4321 },
});
