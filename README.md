# 动效 UI 档案库

动效 UI 档案库是一个基于 React + Vite 的个人素材网站，用来记录可复用的界面模式、动效判断、实现笔记和代码片段。视觉方向保留暗色霓虹、绿色能量条、胶囊控件和细线卡片，内容默认面向中文使用场景。

## 常用命令

- `npm install` 安装依赖。
- `npm run dev` 启动本地 Vite 开发服务。
- `npm test -- --run` 单次运行 Vitest 测试。
- `npm run build` 构建生产包到 `dist/`。
- `npm run preview` 本地预览生产构建。

## 编辑素材数据

素材记录位于 `src/data/patterns.js`。新增条目时沿用现有字段：`title`、`category`、`summary`、`scenario`、`motionTags`、`techTags`、`difficulty`、`reusableNotes`、`implementation` 和 `snippets`。

分类和标签请与文件顶部导出的 `categories`、`tags` 数组保持一致，这样搜索、分类筛选和标签筛选都会稳定工作。

## 验证方式

交付前运行：

```bash
npm test -- --run
npm run build
```

视觉检查时启动 `npm run dev`，分别查看桌面和窄屏移动端。重点确认：中文文案无乱码、搜索、分类、标签、重置、弹窗打开/关闭、Escape 关闭、代码片段 tabs，以及移动端没有横向溢出。
