import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 项目站点部署在子路径 /dst-source-wiki/ 下（CI 里 GITHUB_ACTIONS=true）。
// 本地开发 / 预览保持根路径 http://localhost:4321，站内链接统一经 src/lib/site.ts 的 withBase() 适配。
const GH_PAGES_BASE = '/dst-source-wiki';
const PROD_SITE = `https://rationalol.github.io${GH_PAGES_BASE}/`;
const isGhPages = process.env.GITHUB_ACTIONS === 'true';

// https://astro.build/config
export default defineConfig({
  // site 始终指向线上正式地址，这样 sitemap / canonical 在本地构建时也是生产 URL
  site: PROD_SITE,
  base: isGhPages ? GH_PAGES_BASE : '/',
  output: 'static',
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  // 局域网可访问：监听所有网卡（0.0.0.0），手机 / 同网段设备可用 http://<本机LAN IP>:4321/ 打开
  server: { host: true, port: 4321 },
  preview: { host: true, port: 4321 },
});
