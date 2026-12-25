import {
  IconCopyOff, IconDatabase, IconDownload, IconFilter, IconInbox, IconMoodSearch, IconNews, IconPencil, IconPhoto,
  IconStar, IconUserCheck, IconWorld,
} from "@tabler/icons-react";

// AI News Scraping: the AI collects and reads, then people decide what is published.
export const newsArchitecture = {
  label:
    "How AI News Scraping works. The engine collects articles from news sites, keeps those about the ministry, " +
    "extracts text and images, stores them, and marks each as positive, neutral or negative. Repeats are skipped and the rest go to an inbox. " +
    "The media team chooses the top stories and writes a draft. A leader reviews it: approved stories go on the ministry website, " +
    "and rejected ones return to the media team with a reason.",

  parts: {
    sites: { icon: IconNews, text: ["News", "sites"] },
    collect: { icon: IconDownload, text: ["Collect"] },
    filter: { icon: IconFilter, text: ["Filter", "by topic"] },
    extract: { icon: IconPhoto, text: ["Extract text", "and images"] },
    store: { icon: IconDatabase, text: ["Store"] },
    sentiment: { icon: IconMoodSearch, text: ["Read the", "sentiment"], strong: true },
    repeats: { icon: IconCopyOff, text: ["Skip", "repeats"] },
    inbox: { icon: IconInbox, text: ["News", "inbox"] },
    choose: { icon: IconStar, text: ["Choose the", "top stories"] },
    write: { icon: IconPencil, text: ["Write", "the draft"] },
    leader: { icon: IconUserCheck, text: ["Leader", "review"] },
    website: { icon: IconWorld, text: ["Ministry", "website"] },
  },

  panels: { result: { title: "AI result", items: ["Positive", "Neutral", "Negative"] } },

  // The dot shows one rejected story, which is fixed, reviewed again and approved.
  cycle: 15.5,
  steps: [
    { id: "sites-collect", start: 0, seconds: 0.6 },
    { id: "collect-filter", start: 0.8, seconds: 0.6 },
    { id: "filter-extract", start: 1.6, seconds: 0.6 },
    { id: "extract-store", start: 2.4, seconds: 0.6 },
    { id: "store-sentiment", start: 3.2, seconds: 0.6 },
    { id: "sentiment-result", start: 4, seconds: 0.5 },
    { id: "result-repeats", start: 4.8, seconds: 0.6 },
    { id: "repeats-inbox", start: 5.6, seconds: 0.8 },
    { id: "inbox-choose", start: 6.6, seconds: 0.8 },
    { id: "choose-write", start: 7.6, seconds: 0.8 },
    { id: "write-leader", start: 8.6, seconds: 1 },
    { id: "leader-write", start: 9.9, seconds: 1, dashed: true },
    { id: "write-leader", start: 11.2, seconds: 1, again: true },
    { id: "leader-website", start: 12.5, seconds: 1.2 },
  ],

  wide: {
    width: 1080, height: 588, tile: 56, font: 17,
    headings: [
      { text: "1. AI collects and reads", x: 52, y: 40 },
      { text: "2. People decide", x: 52, y: 234 },
    ],
    at: {
      sites: [80, 110], collect: [220, 110], filter: [360, 110], extract: [500, 110], store: [640, 110], sentiment: [780, 110],
      repeats: [960, 300], inbox: [667, 300], choose: [373, 300], write: [80, 300],
      leader: [373, 490], website: [960, 490],
    },
    panels: { result: { x: 882, y: 40, width: 156, height: 140 } },
    paths: {
      "sites-collect": "M114 110 L 184 110",
      "collect-filter": "M254 110 L 324 110",
      "filter-extract": "M394 110 L 464 110",
      "extract-store": "M534 110 L 604 110",
      "store-sentiment": "M674 110 L 744 110",
      "sentiment-result": "M814 110 L 876 110",
      "result-repeats": "M960 184 L 960 264",
      "repeats-inbox": "M926 300 L 703 300",
      "inbox-choose": "M633 300 L 409 300",
      "choose-write": "M339 300 L 116 300",
      "write-leader": "M64 388 L 64 478 Q 64 490 76 490 L 337 490",
      "leader-write": "M373 456 L 373 436 Q 373 424 361 424 L 108 424 Q 96 424 96 412 L 96 390",
      "leader-website": "M407 490 L 924 490",
    },
    chips: [
      { text: "Send for review", x: 206, y: 490, width: 144 },
      { text: "Rejected, with a reason", x: 232, y: 424, width: 206 },
      { text: "Approved", x: 666, y: 490, width: 98 },
    ],
    notes: [],
  },

  tall: {
    width: 384, height: 766, tile: 48, font: 14,
    headings: [
      { text: "1. AI collects and reads", x: 24, y: 28 },
      { text: "2. People decide", x: 24, y: 462 },
    ],
    at: {
      sites: [66, 78], collect: [192, 78], filter: [318, 78],
      extract: [318, 204], store: [192, 204], sentiment: [66, 204],
      repeats: [318, 362], inbox: [318, 520], choose: [192, 520], write: [66, 520],
      leader: [192, 690], website: [318, 690],
    },
    panels: { result: { x: 24, y: 306, width: 150, height: 112 } },
    paths: {
      "sites-collect": "M96 78 L 160 78",
      "collect-filter": "M222 78 L 286 78",
      "filter-extract": "M318 148 L 318 172",
      "extract-store": "M288 204 L 224 204",
      "store-sentiment": "M162 204 L 98 204",
      "sentiment-result": "M66 274 L 66 300",
      "result-repeats": "M178 362 L 286 362",
      "repeats-inbox": "M318 432 L 318 488",
      "inbox-choose": "M288 520 L 224 520",
      "choose-write": "M162 520 L 98 520",
      "write-leader": "M54 590 L 54 678 Q 54 690 66 690 L 160 690",
      "leader-write": "M192 660 L 192 646 Q 192 634 180 634 L 90 634 Q 78 634 78 622 L 78 592",
      "leader-website": "M222 690 L 286 690",
    },
    chips: [
      { text: "Rejected", x: 135, y: 634, width: 72 },
      { text: "Review", x: 110, y: 690, width: 60 },
      { text: "Approved", x: 254, y: 674, bare: true },
    ],
    notes: [],
  },
};
