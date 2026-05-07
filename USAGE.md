# Reveal Team Share 使用说明

这份文档面向模板使用者。默认目标是：你主要只需要维护 `content/slides.js`，其余布局、导航、主题和导出流程都已经准备好。

## 1. 准备环境

需要安装：

- Node.js 18 或更新版本
- npm
- Chrome 或 Chromium，导出 PDF 时会用到

检查命令：

```bash
node -v
npm -v
```

## 2. 创建项目

推荐直接用脚手架创建一个新项目：

```bash
npx reveal-team-share init my-deck
cd my-deck
```

你会看到类似这些文件：

```text
package.json
index.html
content/slides.js
src/main.js
README.md
```

## 3. 安装依赖

第一次运行前执行：

```bash
npm install
```

## 4. 本地预览

启动开发服务：

```bash
npm run dev
```

终端通常会显示：

```text
http://localhost:5173/
```

常用操作：

- 方向键：翻页
- 空格：下一页
- `s`：打开演讲者视图
- 修改 `content/slides.js` 后页面自动刷新

## 5. 只改内容文件

主要修改：

```text
content/slides.js
```

文件结构：

```js
export const deck = {
  meta: {
    eyebrow: "team share",
    title: "分享标题",
    subtitle: "一句话说明",
    owner: "Your Team",
    date: "2026.05",
  },
  slides: [
    // 每个对象是一页
  ],
};
```

### `deck.meta`

控制左侧固定区域的信息：

- `eyebrow`：左上角小标签
- `title`：整份分享标题
- `subtitle`：一句话说明
- `owner`：作者、团队或部门
- `date`：日期或版本

### `deck.slides`

数组里的每个对象就是一页。通用字段：

- `type`：页面类型
- `section`：左侧导航标题
- `title`：页面主标题
- `kicker`：页面上方小字
- `lead`：主标题下方说明
- `notes`：演讲者备注

## 6. 支持链接

支持文本的大多数字段里，可以直接写链接对象：

```js
{ label: "GitHub Repo", href: "https://github.com/example/repo" }
```

可选字段：

- `label`：页面显示文案
- `href`：跳转地址
- `external`：设为 `false` 时当前页打开

## 7. 常用页面类型

### `hero`

适合封面：

```js
{
  type: "hero",
  section: "Opening",
  title: "分享标题",
  kicker: "team share",
  lead: "一句话说明这次分享的价值。",
  meta: ["Presenter", "Team", "30 min"],
}
```

### `section`

适合章节页：

```js
{
  type: "section",
  section: "Part 01",
  title: "先讲背景，再讲转折",
  kicker: "01 / Context",
  lead: "用一页建立语境。",
}
```

### `cards`

适合三个观点、问题或结论：

```js
{
  type: "cards",
  section: "Summary",
  title: "三个关键问题",
  kicker: "takeaways",
  lead: "这一页用于快速建立共识。",
  cards: [
    { title: "问题一", body: "说明文字", accent: "coral" },
    { title: "问题二", body: "说明文字", accent: "blue" },
    { title: "问题三", body: "说明文字", accent: "green" },
  ],
}
```

可用 `accent`：

```text
coral
blue
green
lavender
```

### `timeline`

适合过程、路线、里程碑：

```js
{
  type: "timeline",
  section: "Flow",
  title: "推荐的叙事节奏",
  kicker: "storyline",
  lead: "展示事情如何一步步发生。",
  items: [
    { time: "00", title: "开场", body: "一句话说明主题。" },
    { time: "01", title: "背景", body: "解释为什么发生。" },
    { time: "02", title: "过程", body: "展示关键取舍。" },
  ],
}
```

### `closing`

适合结束页和链接集合：

```js
{
  type: "closing",
  section: "Closing",
  title: "谢谢",
  kicker: "Q&A",
  lead: "把最后一页留给讨论和下一步行动。",
  chips: [
    { label: "Repo", href: "https://github.com/example/repo" },
    "Owner",
    "Next Step",
  ],
}
```

## 8. 导出 PDF

执行：

```bash
npm run build
npm run export:pdf
```

默认会输出到：

```text
dist/team-share-template.pdf
```
