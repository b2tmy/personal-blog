/** @type {import('next').NextConfig} */
// 部署到项目页 https://<user>.github.io/personal-blog/ 时必须带 basePath，
// 否则 /_next/* 静态资源会 404；自定义域名或根站则留空。
const basePath = process.env.BASE_PATH || '';

const nextConfig = {
  images: {
    unoptimized: true,
  },
  output: 'export',
  // 导出成 /xxx/index.html，GitHub Pages 上带不带结尾斜杠都能打开
  trailingSlash: true,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

module.exports = nextConfig;
