import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://dst-trivia.example.com',
  output: 'static',
  compressHTML: true,
  devToolbar: { enabled: false },
  // 局域网可访问：监听所有网卡（0.0.0.0），手机 / 同网段设备可用 http://<本机LAN IP>:4321/ 打开
  server: { host: true, port: 4321 },
  preview: { host: true, port: 4321 },
});
