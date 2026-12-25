import AMTImage from "../assets/projects/amt.webp";
import CCNImage from "../assets/projects/ccn.webp";
import DmsImage from "../assets/projects/dms.webp";
import MMEImage from "../assets/projects/mme.webp";
import TDMSImage from "../assets/projects/tdms.webp";
import CoinXplorerImage from "../assets/projects/coinxplorer.webp";
import RsaEnglishImage from "../assets/projects/rsa_english.webp";
import { assistantArchitecture } from "./architectures/assistant";
import { fileServiceArchitecture } from "./architectures/fileService";
import { goldAgentArchitecture } from "./architectures/goldAgent";
import { newsArchitecture } from "./architectures/news";

// Grouped by category. The order here is the order in each tab.
const projects = [
  {
    id: 10,
    title: "AI Assistant",
    description:
      "Answers citizens' questions about land and construction services, in Khmer or English. It searches the ministry's official documents, answers only from what it finds, and names the document and page. If the documents have no answer, it says which office to ask.",
    category: "AI",
    status: "Team project",
    technologies: ["Python", "FastAPI", "Gemini", "FAISS", "RAG", "Docker"],
    architecture: assistantArchitecture,
  },
  {
    id: 11,
    title: "AI News Scraping",
    description:
      "Collects articles from news sites, keeps the ones about the ministry, and marks each as positive, neutral or negative. The media team writes up the most important stories, and a leader must approve each one before it goes on the ministry website.",
    category: "AI",
    status: "Team project",
    technologies: ["NestJS", "Angular", "PostgreSQL"],
    architecture: newsArchitecture,
  },
  {
    id: 8,
    title: "Gold Agent",
    description:
      "Watches gold news every 15 minutes and major US economic events every minute. It scores each item, removes repeats, and uses Llama 3.3 70B to explain what the news could mean for the gold price. It sends a Telegram alert only when the AI is confident enough.",
    category: "AI",
    status: "Personal project",
    technologies: ["Python", "FastAPI", "Llama 3.3 (Groq)", "PostgreSQL", "Redis", "Docker"],
    architecture: goldAgentArchitecture,
  },
  {
    id: 9,
    title: "RSA English Practice",
    description:
      "Free English course for Cambodia's Royal School of Administration entrance exam, from B1 to C2. It has 3,200 words with Khmer meanings, 60 grammar topics, 200 reading passages and 14 full practice papers, plus learner accounts and progress tracking.",
    category: "Open Source",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    status: "Live",
    image: RsaEnglishImage,
    link: "https://rsa-english-practice.vercel.app",
    githubLink: "https://github.com/ChanSuvannet/rsa-english-practice",
  },
  {
    id: 7,
    title: "CoinXplorer",
    description:
      "Cross-platform cryptocurrency market app inspired by CoinMarketCap: real-time market data, interactive coin charts, a personal watchlist, news updates, search and portfolio. Built with Flutter/Dart",
    category: "Open Source",
    technologies: ["Flutter", "Dart", "CoinGecko API"],
    status: "Completed",
    image: CoinXplorerImage,
    link: "https://www.figma.com/proto/UACZGroiQhOEURJsMSTY0m/flutter-Project?node-id=28-1248&p=f&t=YuO8ZLDxdjzCou82-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=28%3A1248&show-proto-sidebar=1",
    githubLink: "https://github.com/ChanSuvannet/CoinXplorer",
  },
  {
    id: 6,
    title: "File Service System",
    description:
      "One place to store and serve files for many projects, hosted on your own server. It has public and private links, nested folders, drag-and-drop uploads, project roles, and an API so other systems can upload files too.",
    category: "Open Source",
    status: "Completed",
    technologies: ["Go", "Fiber", "Next.js", "PostgreSQL", "Redis", "Nginx", "Docker"],
    architecture: fileServiceArchitecture,
    // The repository is private, so visitors get "not found". When it is public, add:
    // link: "https://github.com/ChanSuvannet/file-service",
  },
  {
    id: 2,
    title: "Document Management System",
    description:
      "Enterprise-grade document management system featuring review and approval workflows, intelligent task assignment with role-based permissions, real-time collaboration via WebSocket, and automated one-click PDF export.",
    category: "Application",
    technologies: ["NestJS", "Angular", "PostgreSQL", "Docker"],
    status: "Completed",
    image: DmsImage,
    documentation:
      "https://skitter-agenda-833.notion.site/Document-Management-System-21e07e0faa4e81059015c853045da6f1",
    link: "https://dms.uat.camcyber.com/#/auth",
  },
  {
    id: 1,
    title: "Technical Document Management System",
    description:
      "Built an internal document management platform with role-based access control, enabling teams to organize files by subject and category, pin priority documents, and manage project publication workflows efficiently.",
    category: "Application",
    technologies: ["PHP", "Laravel", "Angular", "MySQL"],
    status: "Completed",
    image: TDMSImage,
    link: "https://mpwt-gdt.info/#/auth/login",
  },
  {
    id: 3,
    title: "Cambodian Council of Nurses (CCN) System",
    description:
      "Full-stack registry platform for the Cambodian Council of Nurses supporting license application processing, automated renewal workflows, inter-institution transfer management, training tracking, and QR code credential verification.",
    category: "Application",
    technologies: ["Nuxt", "Angular", "NestJS", "PostgreSQL"],
    status: "Completed",
    image: CCNImage,
    link: "https://app.ccn.gov.kh/",
  },
  {
    id: 4,
    title: "ប្រព័ន្ធចុះលេខលិខិតចេញរ៉ែ (DRS)",
    description:
      "Government document registration system automating letter-numbering workflows, tracking document status across departments, enabling inter-agency document forwarding, and providing QR code-based document retrieval and verification.",
    category: "Application",
    technologies: ["Nuxt", "Angular", "NestJS", "PostgreSQL"],
    status: "Completed",
    image: MMEImage,
    link: "https://drs.mme.gov.kh/#/auth/sign-in",
  },
  {
    id: 5,
    title: "សមាគមសិស្ស-និស្សិត អ.ម.ត (AMT)",
    description:
      "Student association management platform supporting new member registration, scholarship application workflows, member record review and approval, and administrative data management for a university student organization.",
    category: "Application",
    technologies: ["NestJS", "Angular", "PostgreSQL"],
    status: "Completed",
    image: AMTImage,
    // This site answers with a server error (502). When it works again, add:
    // link: "https://amt.uat.camcyber.com/#/auth",
  },
];

// "All Projects" opens with these: AI Assistant, Document Management System and CoinXplorer.
const openingIds = [10, 2, 7];

export const projectsData = [
  ...openingIds.map((id) => projects.find((project) => project.id === id)),
  ...projects.filter(({ id }) => !openingIds.includes(id)),
];

export const projectsIn = (category) => projects.filter((project) => project.category === category);
