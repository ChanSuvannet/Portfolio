import {
  IconBellOff, IconBrandTelegram, IconCalendarEvent, IconCategory, IconChartBar, IconClockHour4, IconCopyOff,
  IconDatabase, IconFlame, IconGauge, IconRobot, IconRss,
} from "@tabler/icons-react";

// Gold Agent: two tracks run at the same time and meet at the AI.
export const goldAgentArchitecture = {
  label:
    "How Gold Agent works. A scheduler reads gold news every 15 minutes and economic events every minute. " +
    "News is classified, scored, and repeats are removed. Events are filtered to those with high impact and timed around their release. " +
    "Both are saved in a database. With the live gold price and past events as context, Llama 3.3 explains the likely effect on gold. " +
    "If the AI is confident enough, a Telegram alert is sent. If not, the agent stays silent.",

  parts: {
    feeds: { icon: IconRss, text: ["News", "feeds"] },
    classify: { icon: IconCategory, text: ["Classify"] },
    score: { icon: IconChartBar, text: ["Score", "impact"] },
    repeats: { icon: IconCopyOff, text: ["Remove", "repeats"] },
    calendar: { icon: IconCalendarEvent, text: ["Economic", "calendar"] },
    impact: { icon: IconFlame, text: ["High impact", "only"] },
    timer: { icon: IconClockHour4, text: ["Release", "timer"] },
    database: { icon: IconDatabase, text: ["Database"] },
    ai: { icon: IconRobot, text: ["Llama 3.3", "explains"], strong: true },
    gate: { icon: IconGauge, text: ["Confidence", "check"] },
    telegram: { icon: IconBrandTelegram, text: ["Telegram", "alert"] },
    silent: { icon: IconBellOff, text: ["Stay", "silent"] },
  },

  panels: {
    schedule: { title: "Runs by itself", items: ["News: every 15 minutes", "Events: every minute"] },
    context: { title: "Context", items: ["Live gold price", "Past events"] },
  },

  cycle: 10,
  steps: [
    { id: "schedule-feeds", start: 0, seconds: 0.5 },
    { id: "schedule-calendar", start: 0, seconds: 0.5 },
    { id: "feeds-classify", start: 0.8, seconds: 0.6 },
    { id: "calendar-impact", start: 0.8, seconds: 0.6 },
    { id: "classify-score", start: 1.7, seconds: 0.6 },
    { id: "impact-timer", start: 1.7, seconds: 0.6 },
    { id: "score-database", start: 2.6, seconds: 0.6, dashed: true },
    { id: "timer-database", start: 2.6, seconds: 0.6, dashed: true },
    { id: "score-repeats", start: 2.6, seconds: 0.6 },
    { id: "database-context", start: 3.5, seconds: 0.5, dashed: true },
    { id: "repeats-ai", start: 3.7, seconds: 1.1 },
    { id: "timer-ai", start: 3.7, seconds: 1.1 },
    { id: "context-ai", start: 4.3, seconds: 0.5 },
    { id: "ai-gate", start: 5.4, seconds: 0.6 },
    { id: "gate-telegram", start: 6.3, seconds: 0.6 },
    { id: "gate-silent", start: 7.8, seconds: 0.6 },
  ],

  wide: {
    width: 1080, height: 588, tile: 56, font: 17,
    headings: [
      { text: "1. Read the news", x: 52, y: 40 },
      { text: "2. Watch economic events", x: 104, y: 418 },
    ],
    at: {
      feeds: [80, 110], classify: [245, 110], score: [410, 110], repeats: [575, 110],
      calendar: [80, 490], impact: [245, 490], timer: [410, 490],
      database: [410, 300], ai: [740, 300], gate: [880, 300], telegram: [1012, 300], silent: [880, 490],
    },
    panels: {
      schedule: { x: 52, y: 240, width: 236, height: 120 },
      context: { x: 494, y: 240, width: 160, height: 120 },
    },
    paths: {
      "schedule-feeds": "M80 236 L 80 200",
      "schedule-calendar": "M80 364 L 80 454",
      "feeds-classify": "M114 110 L 209 110",
      "calendar-impact": "M114 490 L 209 490",
      "classify-score": "M279 110 L 374 110",
      "impact-timer": "M279 490 L 374 490",
      "score-database": "M410 198 L 410 264",
      "timer-database": "M410 456 L 410 366",
      "score-repeats": "M444 110 L 539 110",
      "database-context": "M444 300 L 488 300",
      "repeats-ai": "M609 110 L 728 110 Q 740 110 740 122 L 740 264",
      "timer-ai": "M444 490 L 728 490 Q 740 490 740 478 L 740 388",
      "context-ai": "M658 300 L 704 300",
      "ai-gate": "M774 300 L 844 300",
      "gate-telegram": "M914 300 L 976 300",
      "gate-silent": "M880 388 L 880 454",
    },
    chips: [
      { text: "Before and after release", x: 584, y: 490, width: 214 },
      { text: "Not sure", x: 880, y: 418, width: 88 },
    ],
    notes: [
      { text: "News: 70% sure or more", x: 946, y: 226 },
      { text: "Events: 80% sure or more", x: 946, y: 248 },
    ],
  },

  tall: {
    width: 384, height: 900, tile: 48, font: 14,
    headings: [
      { text: "1. News", x: 24, y: 28 },
      { text: "2. Events", x: 360, y: 28, anchor: "end" },
    ],
    at: {
      feeds: [66, 78], calendar: [318, 78],
      classify: [66, 256], impact: [318, 256],
      score: [66, 380], timer: [318, 380], database: [192, 380],
      repeats: [66, 504], ai: [192, 652], gate: [192, 784], telegram: [318, 784], silent: [66, 784],
    },
    panels: {
      schedule: { x: 98, y: 146, width: 188, height: 82 },
      context: { x: 122, y: 466, width: 140, height: 82 },
    },
    paths: {
      "schedule-feeds": "M150 142 L 150 90 Q 150 78 138 78 L 98 78",
      "schedule-calendar": "M234 142 L 234 90 Q 234 78 246 78 L 286 78",
      "feeds-classify": "M66 146 L 66 224",
      "calendar-impact": "M318 146 L 318 224",
      "classify-score": "M66 310 L 66 348",
      "impact-timer": "M318 326 L 318 348",
      "score-database": "M96 380 L 160 380",
      "timer-database": "M288 380 L 224 380",
      "score-repeats": "M66 450 L 66 472",
      "database-context": "M192 434 L 192 460",
      "repeats-ai": "M66 574 L 66 640 Q 66 652 78 652 L 160 652",
      "timer-ai": "M318 450 L 318 640 Q 318 652 306 652 L 224 652",
      "context-ai": "M192 552 L 192 620",
      "ai-gate": "M192 722 L 192 752",
      "gate-telegram": "M222 784 L 286 784",
      "gate-silent": "M162 784 L 98 784",
    },
    chips: [
      { text: "Before and after", x: 302, y: 592, width: 122 },
      { text: "Sure", x: 254, y: 768, bare: true },
      { text: "Not sure", x: 130, y: 768, bare: true },
    ],
    notes: [{ text: "Sure means 70% for news and 80% for events", x: 192, y: 874 }],
  },
};
