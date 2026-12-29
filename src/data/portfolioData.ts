import type { RoleLens } from '../types';

export type { RoleLens };

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'code';
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  year: string;
  context: string;
  image: string;
  imageWebp?: string;
  url?: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
  note?: string;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  period: string;
  title: string;
  organization: string;
  current?: boolean;
  color: string;
  bullets: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  /** Specific tools behind a broader skill, e.g. the providers behind "Multi-provider LLM integration". */
  detail?: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  icon: 'code' | 'server' | 'database' | 'cpu' | 'chart' | 'layers' | 'tool';
  /** Core strengths get a larger card in the Skills section. */
  featured?: boolean;
  skills: SkillItem[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'youtube' | 'camera' | 'palette' | 'video';
}

export interface CreativeItem extends SocialLink {
  title: string;
  description: string;
  cta: string;
}

export interface BuildStage {
  step: string;
  title: string;
  description: string;
  tools: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: 'F. M. Shefat Hossain Niloy',
    displayName: 'SIFAT NILOY',
    shortName: 'Sifat',
    location: 'Dhaka, Bangladesh',
    email: 'sifatniloy26@gmail.com',
    github: 'https://github.com/SifatNiloy',
    linkedin: 'https://linkedin.com/in/sifat-niloy',
    currentRole: 'Software Engineer II at Nexulyze',
    availability: 'Open to backend, AI & full-stack roles',
    primaryTitles: {
      backend: 'Backend Engineer',
      ai: 'AI & LLM Engineer',
      fullstack: 'Full-Stack Software Engineer',
    } as Record<RoleLens, string>,
    taglines: {
      backend: 'I design fast, secure APIs, multi-tenant auth and data models that hold up under real traffic.',
      ai: 'I connect LLMs to production backends: RAG pipelines, embeddings and semantic search, streamed to the user.',
      fullstack: 'I build scalable backend systems and connect them to modern AI, end to end.',
    } as Record<RoleLens, string>,
    summary:
      'Software engineer with two years of production experience building backend APIs and LLM features for web and mobile products.',
    about: [
      "I'm Sifat, a software engineer based in Dhaka, Bangladesh. I design and build backend systems: typed APIs, clean data models and the infrastructure that keeps them fast under real traffic.",
      'At Exambinary I scaled the backend of an AI-powered learning platform serving 10,000+ active users, cut API latency by 30% through payload optimization and shipped OpenAI and LangChain features to production. Today I work as a Software Engineer II at Nexulyze, building full-stack systems with Next.js, FastAPI, PostgreSQL and Docker.',
      "I hold an MSc in CSE with a major in Data Science, and I've done AI data evaluation work at SuperAnnotate, so I care about model quality as much as API quality.",
    ],
    motto: 'Clean architecture first. Intelligence second.',
  },

  experience: [
    {
      id: 'nexulyze',
      type: 'work',
      period: 'Jun 2026 – Present',
      title: 'Software Engineer II',
      organization: 'Nexulyze',
      current: true,
      color: '#10b981',
      bullets: [
        'Building production full-stack systems and services with Next.js, FastAPI, PostgreSQL and containerized Docker deployments.',
        'Built the backend for Pawslyf, a multi-role pet-care platform, from scratch, with role-based APIs for pet owners, doctors, organization admins and super admins.',
      ],
      tags: ['Next.js', 'FastAPI', 'Python', 'PostgreSQL', 'Docker', 'TypeScript'],
    },
    {
      id: 'exambinary',
      type: 'work',
      period: 'Oct 2024 – May 2026',
      title: 'Software Engineer (Backend)',
      organization: 'Exambinary (formerly NeovoTech Limited)',
      color: '#f97316',
      bullets: [
        'Architected and scaled backend APIs for the web and mobile clients of an AI-powered learning platform with 10,000+ active users.',
        'Reduced API latency by 30% through payload optimization and leaner response contracts.',
        'Integrated OpenAI and LangChain features into production and evaluated 10+ AI packages for fit.',
        'Updated 15+ endpoints and maintained 100+ Postman test collections while working in Agile sprints.',
      ],
      tags: ['TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API', 'LangChain'],
    },
    {
      id: 'msc',
      type: 'education',
      period: '2023 – 2025',
      title: 'MSc in CSE, Major in Data Science',
      organization: 'United International University (UIU), Dhaka',
      color: '#6366f1',
      bullets: [
        'Advanced algorithms, machine learning pipelines, statistical modeling and large-scale data engineering.',
      ],
      tags: ['Machine Learning', 'Data Science', 'Algorithms', 'Python', 'Statistics'],
    },
    {
      id: 'bsc',
      type: 'education',
      period: '2017 – 2020',
      title: 'BSc in Physics',
      organization: 'Dhaka College',
      color: '#3b82f6',
      bullets: [],
      tags: [],
    },
  ] as ExperienceItem[],

  buildStages: [
    {
      step: '01',
      title: 'Design the system',
      description:
        'Start with domain modeling, data contracts and endpoint specifications before writing code.',
      tools: ['Domain modeling', 'API contracts', 'Schema design'],
    },
    {
      step: '02',
      title: 'Build typed, validated APIs',
      description:
        'Python and TypeScript services with validated requests, JWT/RBAC auth and REST, WebSocket or streaming endpoints.',
      tools: ['FastAPI', 'Express.js', 'Zod', 'JWT / RBAC', 'WebSockets'],
    },
    {
      step: '03',
      title: 'Ground it in solid data',
      description:
        'Relational schemas in PostgreSQL, documents in MongoDB, Redis for caching and vector databases for retrieval.',
      tools: ['PostgreSQL', 'MongoDB', 'Redis', 'Vector databases'],
    },
    {
      step: '04',
      title: 'Connect intelligence',
      description:
        'Add LLMs with LangChain: embeddings, semantic search and RAG across OpenAI, Gemini and open models, streamed back to the user.',
      tools: ['LangChain', 'RAG', 'Embeddings', 'Multi-provider LLMs'],
    },
  ] as BuildStage[],

  skillCategories: [
    {
      title: 'AI & LLM Engineering',
      subtitle: 'Retrieval, embeddings and multi-provider LLMs in production',
      icon: 'cpu',
      featured: true,
      skills: [
        { name: 'LangChain' },
        { name: 'Multi-provider LLM integration', detail: 'OpenAI, Gemini, LLaMA, Qwen, Sentence Transformers' },
        { name: 'RAG' },
        { name: 'Vector embeddings' },
        { name: 'Semantic search' },
      ],
    },
    {
      title: 'Backend & APIs',
      subtitle: 'Secure, real-time services for web and mobile clients',
      icon: 'server',
      featured: true,
      skills: [
        { name: 'FastAPI' },
        { name: 'Node.js & Express.js' },
        { name: 'REST APIs' },
        { name: 'Request validation', detail: 'Zod' },
        { name: 'API gateway architecture' },
        { name: 'Multi-tenant auth', detail: 'JWT, RBAC' },
        { name: 'WebSockets' },
        { name: 'Streaming responses' },
      ],
    },
    {
      title: 'Databases & Caching',
      subtitle: 'Relational, document, vector and cache',
      icon: 'database',
      skills: [{ name: 'PostgreSQL' }, { name: 'MongoDB' }, { name: 'Vector databases' }, { name: 'Redis caching' }],
    },
    {
      title: 'Frontend & Mobile',
      subtitle: 'Clients for the APIs I build',
      icon: 'layers',
      skills: [{ name: 'React' }, { name: 'Next.js' }, { name: 'React Native' }],
    },
    {
      title: 'Languages',
      subtitle: 'What I write every day',
      icon: 'code',
      skills: [{ name: 'Python' }, { name: 'TypeScript' }, { name: 'JavaScript' }],
    },
    {
      title: 'Data Processing & ML',
      subtitle: 'Exploring and preparing data',
      icon: 'chart',
      skills: [{ name: 'NumPy' }, { name: 'Pandas' }, { name: 'Exploratory data analysis' }],
    },
    {
      title: 'DevOps & Tools',
      subtitle: 'Shipping and testing',
      icon: 'tool',
      skills: [{ name: 'Docker' }, { name: 'Git' }, { name: 'GitHub' }, { name: 'CI/CD' }, { name: 'Postman' }],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'exam-binary',
      title: 'Exam Binary',
      tag: 'Production · EdTech',
      year: '2024 – 2026',
      context: 'Built at Exambinary',
      image: '/exambinary.jpg',
      imageWebp: '/exambinary.webp',
      url: 'exambinary.com',
      summary:
        'An AI-powered learning platform where students take automated exams, practice mock interviews, generate tests from their own documents, build study plans and learn with a personal AI tutor.',
      highlights: [
        'Engineered backend APIs serving 10,000+ active users across web and mobile.',
        'Cut API latency by 30% with payload optimization; shipped OpenAI and LangChain workflows.',
        'Delivered real-time analytics and attendance tracking for learning management.',
      ],
      tech: ['TypeScript', 'Express.js', 'MongoDB', 'Mongoose', 'Zod', 'OpenAI API', 'LangChain'],
      links: [{ label: 'Live site', url: 'https://exambinary.com', kind: 'live' }],
    },
    {
      id: 'pawslyf',
      title: 'Pawslyf',
      tag: 'Production · Pet care',
      year: '2026',
      context: 'Built at Nexulyze',
      image: '/pawslyf.jpg',
      imageWebp: '/pawslyf.webp',
      summary:
        'A pet-care platform that brings pet owners, independent doctors and veterinary organizations together across web and mobile apps.',
      highlights: [
        'Built the backend from scratch for web and mobile clients with four user roles.',
        'Designed role-based APIs and workflows for doctor–organization relationships and platform-wide access control.',
      ],
      tech: ['Node.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Docker'],
      links: [],
      note: 'Private codebase',
    },
    {
      id: 'nearnative',
      title: 'NearNative',
      tag: 'Personal project · AI & language',
      year: '2026',
      context: 'Personal project',
      image: '/nearnative.jpg',
      imageWebp: '/nearnative.webp',
      url: 'nearnative.sifatniloy.xyz',
      summary:
        'An English fluency platform for non-native speakers, with English–Bengali translation, speaking coaching and vocabulary extraction in one full-stack web app.',
      highlights: [
        'Translates between English, Bengali and phonetic Banglish.',
        'Created a multithreaded background pipeline using OCR and speech-to-text to extract B2–C2 idioms and vocabulary from videos, audio and PDFs.',
      ],
      tech: ['Python', 'FastAPI', 'Pydantic', 'React', 'Vite', 'Tailwind CSS', 'SQLite', 'Google Gemini API', 'Whisper', 'Groq API', 'CUDA', 'PyMuPDF', 'Tesseract', 'EasyOCR', 'FFmpeg', 'Caddy'],
      links: [{ label: 'Live site', url: 'https://nearnative.sifatniloy.xyz/', kind: 'live' }],
    },
    {
      id: 'jobradar',
      title: 'JobRadar',
      tag: 'Personal project · AI job search',
      year: '2026',
      context: 'Personal project',
      image: '/jobradar.jpg',
      imageWebp: '/jobradar.webp',
      url: 'jobradar.sifatniloy.xyz',
      summary:
        'An AI job search copilot that finds jobs from multiple sources and scores each one against your profile and resume. Upload a resume, get ranked jobs and track applications.',
      highlights: [
        'Sends Telegram alerts for strong matches.',
        'Integrated Google Gemini for job-fit analysis, resume tailoring, a chat assistant and a voice mock-interview coach with speech-to-text feedback.',
        'Uses multi-key, multi-model fallback to stay available when quotas are hit.',
      ],
      tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'Google Gemini API', 'REST APIs', 'GitHub Actions', 'Telegram Bot API', 'Caddy', 'PM2', 'Linux VPS'],
      links: [{ label: 'Live site', url: 'https://jobradar.sifatniloy.xyz/', kind: 'live' }],
    },
    {
      id: 'ielts-mock',
      title: 'IELTS Mock',
      tag: 'Personal project · AI & EdTech',
      year: '2026',
      context: 'Personal project',
      image: '/ielts.jpg',
      imageWebp: '/ielts.webp',
      url: 'ielts.sifatniloy.xyz',
      summary:
        'Exam-realistic IELTS practice with official timing, question types and band scoring. Take a full mock test or a single section, for Academic or General Training.',
      highlights: [
        'Covers Listening, Reading, Writing and Speaking, with AI-voiced recordings in real accents.',
        'An AI examiner marks writing tasks and recorded speaking answers.',
        'Generates fresh tests in the background, each on a different subject.',
      ],
      tech: ['Next.js', 'React', 'Tailwind CSS'],
      links: [{ label: 'Live site', url: 'https://ielts.sifatniloy.xyz/', kind: 'live' }],
    },
    {
      id: 'peubi',
      title: 'Peubi',
      tag: 'Personal project · E-commerce',
      year: '2025',
      context: 'Personal project',
      image: '/peubi.jpg',
      imageWebp: '/peubi.webp',
      url: 'peubi.netlify.app',
      summary:
        'A fast, dark-mode storefront for storage and memory hardware: NVMe SSDs, portable SSDs, DDR4/DDR5 RAM and USB drives, with category filtering and a persistent cart.',
      highlights: [
        'Dynamic category filtering across 11+ hardware SKUs with instant client-side updates.',
        'Responsive cart state, interactive product cards and smooth navigation.',
        'Optimized for fast loads and deployed with continuous delivery on Netlify.',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      links: [
        { label: 'Live site', url: 'https://peubi.netlify.app/', kind: 'live' },
        { label: 'GitHub', url: 'https://github.com/SifatNiloy', kind: 'code' },
      ],
    },
  ] as ProjectItem[],

  creative: [
    {
      name: 'Unsplash',
      handle: '@sifat_niloy',
      url: 'https://unsplash.com/@sifat_niloy',
      icon: 'camera',
      title: 'Photography',
      description: 'Street scenes, architectural geometry and natural light.',
      cta: 'View gallery',
    },
    {
      name: 'Behance',
      handle: '@sifat_niloy',
      url: 'https://www.behance.net/sifat_niloy',
      icon: 'palette',
      title: 'Visual design',
      description: 'Interface layouts, typographic posters and brand identity work.',
      cta: 'View projects',
    },
    {
      name: 'YouTube',
      handle: '@Eigenmind',
      url: 'https://www.youtube.com/@Eigenmind-027',
      icon: 'youtube',
      title: 'Tech tutorials',
      description: 'Hands-on coding walkthroughs, full-stack setups and AI explainers.',
      cta: 'Watch tutorials',
    },
    {
      name: 'YouTube',
      handle: '@sifatsverden',
      url: 'https://www.youtube.com/@sifatsverden',
      icon: 'video',
      title: 'Life & nature',
      description: 'Quiet observation, nature journeys and short films away from the screen.',
      cta: 'Watch channel',
    },
  ] as CreativeItem[],
};
