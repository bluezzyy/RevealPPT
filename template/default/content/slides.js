import { defineDeck } from "reveal-team-share/defineDeck";

export const deck = defineDeck({
  meta: {
    eyebrow: "team share",
    title: "把注意力留给内容本身",
    subtitle: "你只需要维护这一份内容文件。",
    owner: "Your Team",
    date: "2026.05",
  },
  slides: [
    {
      type: "hero",
      section: "Opening",
      title: "一次清晰、克制、有节奏的分享",
      kicker: "reveal-team-share",
      lead: "这个模板适合技术复盘、方案评审、项目总结、学习路线和团队方法论沉淀。",
      meta: ["Presenter Name", "Team / Group", "20 min"],
    },
    {
      type: "section",
      section: "Part 01",
      title: "先讲背景，再讲转折",
      kicker: "01 / Context",
      lead: "用一页建立语境：为什么现在值得讲，听众应该带走什么。",
    },
    {
      type: "cards",
      section: "Summary",
      title: "三个最重要的结论",
      kicker: "takeaways",
      lead: "把屏幕留给关键信息，而不是把文档原样搬上来。",
      cards: [
        {
          title: "先给结论",
          body: "让听众尽快知道这次分享的主线和价值。",
          accent: "coral",
        },
        {
          title: "再给证据",
          body: "用过程、数据和案例支持关键判断。",
          accent: "blue",
        },
        {
          title: "最后给行动",
          body: "留下可以复用的原则、清单或下一步。",
          accent: "green",
        },
      ],
    },
    {
      type: "timeline",
      section: "Flow",
      title: "推荐的叙事节奏",
      kicker: "storyline",
      lead: "大部分分享只要叙事清楚，就已经比复杂排版更有效。",
      items: [
        { time: "00", title: "开场", body: "一句话说明主题和收益。" },
        { time: "01", title: "背景", body: "解释问题为什么值得今天讨论。" },
        { time: "02", title: "过程", body: "展示关键决策、取舍和修正。" },
        { time: "03", title: "结论", body: "沉淀复用方法和下一步行动。" },
      ],
    },
    {
      type: "closing",
      section: "Closing",
      title: "谢谢",
      kicker: "Q&A",
      lead: "最后一页适合留给讨论、文档链接和后续动作。",
      chips: [
        { label: "Repo", href: "https://github.com/example/repo" },
        { label: "Design Doc", href: "https://example.com/design-doc" },
        "Owner",
        "Next Step",
      ],
    },
  ],
});
