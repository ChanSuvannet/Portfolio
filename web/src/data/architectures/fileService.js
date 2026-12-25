import {
  IconBrandGolang, IconBrandNextjs, IconBrowser, IconDatabase, IconEye, IconFileSearch, IconPlugConnected, IconServer2,
  IconShieldLock,
} from "@tabler/icons-react";

// File Service: two ways in, two checks, one place to store, then a link to share.
export const fileServiceArchitecture = {
  label:
    "How File Service works. People use a browser and other systems use the API, and both go through Nginx. " +
    "Nginx sends pages to the Next.js dashboard and requests to the Go API. " +
    "The API checks access by login and role or by project key, then checks the file type, size and storage quota. " +
    "The file is stored on a local disk, MinIO or Amazon S3, and its details are saved in PostgreSQL. " +
    "The file then has a link: public links open directly, and private links are signed and expire.",

  parts: {
    browser: { icon: IconBrowser, text: ["Browser"] },
    systems: { icon: IconPlugConnected, text: ["Other", "systems"] },
    nginx: { icon: IconServer2, text: ["Nginx"] },
    dashboard: { icon: IconBrandNextjs, text: ["Next.js", "dashboard"] },
    api: { icon: IconBrandGolang, text: ["Go API"], strong: true },
    access: { icon: IconShieldLock, text: ["Check", "access"] },
    rules: { icon: IconFileSearch, text: ["Check", "the file"] },
    database: { icon: IconDatabase, text: ["PostgreSQL"] },
    visitor: { icon: IconEye, text: ["Visitor", "opens it"] },
  },

  panels: {
    who: { title: "Who can upload", items: ["Users: login and role", "Systems: project key"] },
    limits: { title: "Project limits", items: ["Type and size", "Storage quota"] },
    storage: { title: "Storage", items: ["Local disk", "MinIO", "Amazon S3"] },
    links: { title: "File link", items: ["Public: opens directly", "Private: signed, expires"] },
  },

  cycle: 10,
  steps: [
    { id: "browser-nginx", start: 0, seconds: 0.9 },
    { id: "systems-nginx", start: 0, seconds: 0.9 },
    { id: "nginx-dashboard", start: 1.1, seconds: 0.8 },
    { id: "nginx-api", start: 2.1, seconds: 0.6 },
    { id: "dashboard-api", start: 2.1, seconds: 0.6 },
    { id: "api-access", start: 3, seconds: 0.6 },
    { id: "who-access", start: 3.1, seconds: 0.5, dashed: true },
    { id: "access-rules", start: 3.9, seconds: 0.6 },
    { id: "limits-rules", start: 4, seconds: 0.5, dashed: true },
    { id: "rules-storage", start: 4.8, seconds: 0.6 },
    { id: "storage-database", start: 5.7, seconds: 0.7 },
    { id: "database-links", start: 6.7, seconds: 0.8 },
    { id: "links-visitor", start: 7.8, seconds: 0.6 },
  ],

  wide: {
    width: 1080, height: 588, tile: 56, font: 17,
    headings: [
      { text: "1. Upload a file", x: 52, y: 40 },
      { text: "2. Share the link", x: 510, y: 406 },
    ],
    at: {
      browser: [80, 110], dashboard: [410, 110],
      nginx: [245, 300], api: [410, 300], access: [575, 300], rules: [740, 300],
      systems: [80, 490], visitor: [410, 490], database: [944, 490],
    },
    panels: {
      who: { x: 476, y: 50, width: 200, height: 120 },
      limits: { x: 696, y: 50, width: 160, height: 120 },
      storage: { x: 860, y: 240, width: 168, height: 120 },
      links: { x: 510, y: 430, width: 224, height: 120 },
    },
    paths: {
      "browser-nginx": "M114 110 L 233 110 Q 245 110 245 122 L 245 264",
      "systems-nginx": "M114 490 L 233 490 Q 245 490 245 478 L 245 368",
      "nginx-dashboard": "M279 300 L 315 300 Q 327 300 327 288 L 327 122 Q 327 110 339 110 L 374 110",
      "nginx-api": "M279 300 L 374 300",
      "dashboard-api": "M410 198 L 410 264",
      "api-access": "M444 300 L 539 300",
      "who-access": "M575 174 L 575 264",
      "access-rules": "M609 300 L 704 300",
      "limits-rules": "M740 174 L 740 264",
      "rules-storage": "M774 300 L 854 300",
      "storage-database": "M944 364 L 944 454",
      "database-links": "M910 490 L 740 490",
      "links-visitor": "M504 490 L 446 490",
    },
    chips: [{ text: "File details", x: 944, y: 406, width: 112 }],
    notes: [],
  },

  tall: {
    width: 384, height: 876, tile: 48, font: 14,
    headings: [
      { text: "1. Upload a file", x: 24, y: 28 },
      { text: "2. Share the link", x: 24, y: 722 },
    ],
    at: {
      browser: [66, 78], nginx: [192, 78], systems: [318, 78],
      dashboard: [66, 210], api: [192, 210],
      access: [66, 350], rules: [66, 474],
      database: [318, 626], visitor: [66, 793],
    },
    panels: {
      who: { x: 176, y: 309, width: 184, height: 82 },
      limits: { x: 176, y: 433, width: 184, height: 82 },
      storage: { x: 24, y: 574, width: 140, height: 104 },
      links: { x: 172, y: 752, width: 188, height: 82 },
    },
    paths: {
      "browser-nginx": "M98 78 L 160 78",
      "systems-nginx": "M286 78 L 224 78",
      "nginx-dashboard": "M192 132 L 192 144 Q 192 156 180 156 L 78 156 Q 66 156 66 168 L 66 178",
      "nginx-api": "M192 132 L 192 178",
      "dashboard-api": "M98 210 L 160 210",
      "api-access": "M192 264 L 192 280 Q 192 292 180 292 L 78 292 Q 66 292 66 304 L 66 318",
      "who-access": "M172 350 L 98 350",
      "access-rules": "M66 420 L 66 442",
      "limits-rules": "M172 474 L 98 474",
      "rules-storage": "M66 544 L 66 568",
      "storage-database": "M168 626 L 286 626",
      "database-links": "M318 682 L 318 746",
      "links-visitor": "M168 793 L 98 793",
    },
    chips: [{ text: "File details", x: 227, y: 610, bare: true }],
    notes: [],
  },
};
