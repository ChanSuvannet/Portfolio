import {
  IconBinary, IconBuildingBank, IconDatabase, IconFileSearch, IconFileText, IconLanguage, IconMessageCheck,
  IconMessageQuestion, IconRobot, IconScissors, IconShieldCheck, IconTags, IconUser,
} from "@tabler/icons-react";

// The AI Assistant, from official documents to a checked answer.
// "wide" is for computers and "tall" is for phones. Both show the same parts and the same journey.
export const assistantArchitecture = {
  label:
    "How the AI Assistant works. Official documents get metadata, are split into chunks and stored in a vector database. " +
    "A citizen's question goes through language and intent analysis, embedding and vector search, then a source check. " +
    "If sources are found, the AI writes an answer that cites them. If not, the citizen is sent to the responsible office, " +
    "and a learning loop finds the gaps, experts add documents, and the knowledge base is updated.",

  parts: {
    documents: { icon: IconFileText, text: ["Official", "documents"] },
    metadata: { icon: IconTags, text: ["Metadata"] },
    chunking: { icon: IconScissors, text: ["Chunking"] },
    database: { icon: IconDatabase, text: ["Vector", "database"] },
    citizen: { icon: IconUser, text: ["Citizen"] },
    question: { icon: IconMessageQuestion, text: ["Question"] },
    language: { icon: IconLanguage, text: ["Language", "and intent"] },
    embedding: { icon: IconBinary, text: ["Embedding"] },
    search: { icon: IconFileSearch, text: ["Vector", "search"] },
    check: { icon: IconShieldCheck, text: ["Source", "check"] },
    writer: { icon: IconRobot, text: ["Write the", "answer"], strong: true },
    answer: { icon: IconMessageCheck, text: ["Answer"] },
    office: { icon: IconBuildingBank, text: ["Responsible", "office"] },
  },

  panels: { loop: { title: "Learning loop", items: ["1. Find the gaps", "2. Experts add documents", "3. Update the brain"] } },

  // One dot makes the whole journey. Times are in seconds.
  cycle: 15,
  steps: [
    { id: "documents-metadata", start: 0, seconds: 0.6 },
    { id: "metadata-chunking", start: 0.8, seconds: 0.6 },
    { id: "chunking-database", start: 1.6, seconds: 0.6 },
    { id: "citizen-question", start: 2.6, seconds: 0.6 },
    { id: "question-language", start: 3.4, seconds: 0.6 },
    { id: "language-embedding", start: 4.2, seconds: 0.6 },
    { id: "embedding-search", start: 5, seconds: 0.6 },
    { id: "database-search", start: 4.8, seconds: 0.8, dashed: true },
    { id: "search-check", start: 5.9, seconds: 0.6 },
    { id: "check-writer", start: 6.8, seconds: 1 },
    { id: "writer-answer", start: 8.1, seconds: 0.9 },
    { id: "answer-citizen", start: 9.3, seconds: 0.7, dashed: true },
    { id: "check-office", start: 10.5, seconds: 0.8 },
    { id: "office-loop", start: 11.6, seconds: 0.5 },
    { id: "loop-database", start: 12.5, seconds: 1.3, dashed: true },
  ],

  wide: {
    width: 1080, height: 612, tile: 56, font: 17,
    headings: [
      { text: "1. Build the knowledge base", x: 52, y: 40 },
      { text: "2. Answer the question", x: 52, y: 234 },
    ],
    at: {
      documents: [80, 110], metadata: [300, 110], chunking: [520, 110], database: [740, 110],
      citizen: [80, 300], question: [245, 300], language: [410, 300], embedding: [575, 300], search: [740, 300],
      check: [740, 490], writer: [410, 490], answer: [80, 490], office: [960, 490],
    },
    panels: { loop: { x: 836, y: 224, width: 230, height: 152 } },
    paths: {
      "documents-metadata": "M114 110 L 264 110",
      "metadata-chunking": "M334 110 L 484 110",
      "chunking-database": "M554 110 L 704 110",
      "citizen-question": "M114 300 L 209 300",
      "question-language": "M279 300 L 374 300",
      "language-embedding": "M444 300 L 539 300",
      "embedding-search": "M609 300 L 704 300",
      "database-search": "M740 196 L 740 264",
      "search-check": "M740 386 L 740 454",
      "check-writer": "M706 490 L 446 490",
      "writer-answer": "M376 490 L 116 490",
      "answer-citizen": "M80 456 L 80 368",
      "check-office": "M774 490 L 924 490",
      "office-loop": "M960 456 L 960 384",
      "loop-database": "M960 224 L 960 122 Q 960 110 948 110 L 776 110",
    },
    chips: [
      { text: "RAG context", x: 740, y: 230, width: 118 },
      { text: "Sources found", x: 576, y: 490, width: 132 },
      { text: "None", x: 846, y: 490, width: 66 },
    ],
    notes: [{ text: "Cites forms, procedures, annexes and law articles", x: 410, y: 588 }],
  },

  tall: {
    width: 384, height: 886, tile: 48, font: 14,
    headings: [
      { text: "1. Build the knowledge base", x: 24, y: 28 },
      { text: "2. Answer the question", x: 24, y: 290 },
    ],
    at: {
      documents: [66, 78], metadata: [192, 78], chunking: [318, 78], database: [318, 194],
      citizen: [66, 342], question: [192, 342], language: [66, 468], embedding: [192, 468], search: [318, 468],
      check: [318, 596], writer: [192, 596], answer: [66, 596], office: [318, 746],
    },
    panels: { loop: { x: 24, y: 722, width: 206, height: 124 } },
    paths: {
      "documents-metadata": "M96 78 L 160 78",
      "metadata-chunking": "M222 78 L 286 78",
      "chunking-database": "M318 132 L 318 162",
      "citizen-question": "M96 342 L 160 342",
      "question-language": "M192 396 L 192 408 Q 192 416 184 416 L 74 416 Q 66 416 66 424 L 66 436",
      "language-embedding": "M96 468 L 160 468",
      "embedding-search": "M222 468 L 286 468",
      "database-search": "M318 264 L 318 436",
      "search-check": "M318 538 L 318 564",
      "check-writer": "M288 596 L 224 596",
      "writer-answer": "M162 596 L 98 596",
      "answer-citizen": "M36 596 L 24 596 Q 12 596 12 584 L 12 354 Q 12 342 24 342 L 34 342",
      "check-office": "M318 666 L 318 714",
      "office-loop": "M288 746 L 238 746",
      "loop-database": "M127 846 L 127 856 Q 127 866 137 866 L 360 866 Q 372 866 372 854 L 372 206 Q 372 194 360 194 L 350 194",
    },
    chips: [
      { text: "RAG context", x: 318, y: 350, width: 94 },
      { text: "Found", x: 256, y: 578, bare: true },
      { text: "None", x: 342, y: 690, bare: true },
    ],
    notes: [
      { text: "Cites forms, procedures,", x: 129, y: 680 },
      { text: "annexes and law articles", x: 129, y: 698 },
    ],
  },
};
