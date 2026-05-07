# Reveal Team Share Deck

这个项目已经帮你把布局、导航、样式和导出流程都准备好了。

你平时主要只需要改一个文件：

```text
content/slides.js
```

## 开始使用

```bash
npm install
npm run dev
```

默认预览地址通常是：

```text
http://localhost:5173/
```

## 导出 PDF

本机安装 Chrome 或 Chromium 后执行：

```bash
npm run build
npm run export:pdf
```

## 内容入口

修改 `content/slides.js` 里的：

- `deck.meta`：左侧标题、作者、日期
- `deck.slides`：每一页的内容

如果你只是写内容，其他文件一般都不用改。
