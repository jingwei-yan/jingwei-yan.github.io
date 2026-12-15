# Jingwei Yan

[个人技术主页](https://jingwei-yan.github.io/) 使用 Hexo 8、Stellar 和 GitHub Pages。首页展示 Notes。

## 本地开发

使用 Node.js 20，首次安装执行 `npm ci`。运行 `npm run server`，打开 [本地预览](http://localhost:4000/)。修改配置或模板后重启服务。

```bash
npm run clean
npm run build
```

以上命令只生成本地 `public/`。推送到 `main` 会触发 `.github/workflows/pages.yml` 自动部署。不要提交 `node_modules/`、`db.json` 或 `public/`。

## 写文章

在 `source/_posts/` 新建 Markdown 文件，文件名使用稳定的英文短名。也可以运行 `npx hexo new post 文件名`。填好文件开头的元数据，在第二个 `---` 之后写正文。

```yaml
---
title: 文章标题
date: 2026-12-15
categories: [Notes, Statistics]
note_order: 3
tags: [统计]
---
```

- Notes 的第二级分类就是主题。例如 `[Notes, Statistics]`、`[Notes, Reinforcement Learning]`。首页和左栏只显示已有笔记的主题。只写 `[Notes]` 时归入 General。观点文章继续用 `[Insights]`。
- 每个主题从 001 自动编号。`note_order` 可选，填数字指定阅读顺序，未填的排在后面，按发布日期从早到晚排序。调整顺序会重新编号，文章网址不含编号。`short_title` 可选，给目录和侧栏指定短标题。
- Notes 是总目录，按主题列出笔记编号、标题和日期。文章页通过 `## 章节` 和 `### 小节` 生成文内目录。首页无需摘要，含公式的文章加 `mathjax: true`。
- 两篇统计笔记用 `permalink` 保留原网址。四篇数据开发原文和图片仍在仓库，恢复时从 `_config.yml` 的 `ignore` 移除相应条目，指定栏目并重新构建。
- 图片可写成 `![说明](/img/example.png)`。新模板中的站内地址使用 `url_for()`，不要写死站点前缀。

## 项目与个人信息

- 在 `source/projects/index.md` 复制一个项目条目，填写项目名、GitHub 仓库链接和首次提交日期（同步更新 time 标签的 datetime 属性和显示日期）。按日期倒序排列。Fork 标明来源类型，日期取仓库历史中的首次提交。
- 私有项目仅在确认可公开后手动添加，格式为 `- 公开名称 <small>Private</small> <time datetime="YYYY-MM-DD">YYYY.MM.DD</time>`，不填写仓库地址。
- 编辑 `source/about.md` 更新实习与教育经历。侧栏简介在 `layout/profile.ejs`。个人信息、About、Projects 用英文，Notes 和 Insights 以中文为主。
- 在 `_config.yml` 的 `contact.linkedin` 填完整主页网址，`contact.email` 填邮箱地址，无需加 `mailto:`。留空则隐藏。侧栏和 About 共用这份配置。

## 路径与部署

仓库 `jingwei-yan.github.io` 使用 GitHub Pages 根路径。`_config.yml` 中的 `url` 为 `https://jingwei-yan.github.io`，`root` 为 `/`。迁移到独立域名时，更新 `url` 并保持 `root` 为 `/`，清理并重新构建，在本地检查导航、静态资源、搜索和附件。修改这两项不会自动配置 GitHub Pages 或 DNS。

Stellar 的选项在 `_config.stellar.yml`。项目通过 `scripts/site.js` 加载 `layout/` 中的笔记分组、导航和侧栏模板，样式在 `source/css/stellar-custom.css`。升级主题时应复查这些模板及搜索功能。
