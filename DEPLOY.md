# 个人博客部署与域名绑定指南

## 项目简介

基于 **Next.js 14** + **Tailwind CSS** 构建的静态博客，支持 Markdown 渲染。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS 3
- **内容**: Markdown (gray-matter 解析 frontmatter)
- **Markdown 渲染**: react-markdown + remark-gfm
- **构建**: 静态导出 (Static Export)

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

## 如何添加新文章

在 `content/posts/` 目录下创建 `.md` 文件，格式如下：

```markdown
---
title: "文章标题"
date: "2026-07-21"
excerpt: "文章摘要描述"
tags: ["标签1", "标签2"]
coverImage: ""
---

## 文章正文开始

这里是 Markdown 内容...
```

## 构建部署

```bash
# 构建静态文件
npm run build

# 构建产物在 out/ 目录
# 将 out/ 目录下的所有文件上传到你的服务器即可
```

## 部署方式

### 方式一：EdgeOne Pages / CloudStudio（推荐，免费）

本项目已集成部署配置，可直接使用 IDE 的部署功能一键部署。

### 方式二：GitHub Pages

1. 在 GitHub 创建仓库
2. 推送代码
3. 在 Settings → Pages 中选择部署分支
4. 构建后 `out/` 目录即为静态站点

### 方式三：自有服务器

```bash
# 构建
npm run build

# 将 out/ 目录上传到服务器
scp -r out/* user@your-server:/var/www/blog/

# 或使用 Nginx 指向 out/ 目录
```

## 域名绑定

### 如果你使用 EdgeOne Pages / CloudStudio 部署

在部署平台后台直接添加自定义域名，然后：

1. 在域名 DNS 管理后台添加 **CNAME 记录**，指向平台提供的域名
2. 等待 DNS 生效（通常 10 分钟到 2 小时）

### 如果你使用自有服务器 + Nginx

Nginx 配置示例：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/blog;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    # 如果需要 HTTPS
    # listen 443 ssl;
    # ssl_certificate /path/to/cert.pem;
    # ssl_certificate_key /path/to/key.pem;
}
```

然后在域名 DNS 管理后台添加 **A 记录**，指向你的服务器 IP。

### DNS 配置步骤（通用）

1. 登录你的域名注册商（如阿里云、腾讯云、Namecheap 等）
2. 进入 DNS 管理页面
3. 添加记录：
   - 如果是云平台部署：添加 **CNAME 记录**，主机记录 `@` 或 `www`，指向平台提供的域名
   - 如果是自有服务器：添加 **A 记录**，主机记录 `@` 或 `www`，指向服务器 IP
4. 保存并等待生效

## 项目结构

```
├── app/                  # Next.js App Router 页面
│   ├── about/           # 关于页面
│   ├── posts/[slug]/    # 文章详情页
│   ├── tags/            # 标签列表页
│   │   └── [tag]/       # 按标签筛选页
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 首页（文章列表）
├── components/          # 公共组件
│   ├── Header.tsx       # 导航栏
│   ├── Footer.tsx       # 页脚
│   ├── PostCard.tsx     # 文章卡片
│   └── MarkdownRenderer.tsx  # Markdown 渲染器
├── content/posts/       # Markdown 文章目录
├── lib/posts.ts         # 文章数据工具函数
└── package.json
```
