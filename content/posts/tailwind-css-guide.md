---
title: "使用 Tailwind CSS 构建现代化界面"
date: "2026-07-20"
excerpt: "分享如何使用 Tailwind CSS 快速构建美观、响应式的用户界面。"
tags: ["CSS", "前端", "Tailwind"]
coverImage: ""
---

## 为什么选择 Tailwind CSS？

Tailwind CSS 是一个功能类优先的 CSS 框架，它提供了大量的工具类，让你可以快速构建自定义设计。

### 核心概念

- **Utility-First**：通过组合工具类来构建设计
- **响应式设计**：内置响应式前缀系统
- **暗色模式**：原生支持暗色模式

### 实战示例

```html
<div class="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
  <div class="md:flex">
    <div class="md:shrink-0">
      <img class="h-48 w-full object-cover md:h-full md:w-48" src="/img.jpg" alt="">
    </div>
    <div class="p-8">
      <div class="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
        Case study
      </div>
      <p class="mt-2 text-slate-500">
        这是一个使用 Tailwind CSS 构建的卡片组件示例。
      </p>
    </div>
  </div>
</div>
```

### 常用技巧

1. **使用 `@apply` 提取组件类**
2. **善用 JIT 模式进行开发**
3. **配置 `tailwind.config.js` 自定义主题**

Tailwind CSS 让样式开发变得更加高效和一致，强烈推荐尝试！
