export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  monumentType: 'ai-academy' | 'cloud-hub' | 'commerce-station' | 'radar-tower';
  tag?: string;
  image?: string;
  mascotQuote: string;
  summary: string;
  highlights: string[];
  tech: string;
  links: ProjectLink[];
  roleFocus?: RoleLens[];
}

export interface GitTimelineItem {
  id: string;
  hash: string;
  date: string;
  branch: 'education' | 'backend' | 'ai-qa' | 'main';
  branchColor: string;
  cardBorderColor: string;
  category: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  primary: boolean;
}

export interface SkillCategory {
  index: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface SocialLink {
  name: string;
  hint: string;
  url: string;
  icon: 'Github' | 'Linkedin' | 'Youtube' | 'Camera' | 'Palette';
  category: 'code' | 'professional' | 'creative';
}

export type RoleLens = 'backend' | 'ai' | 'fullstack' | 'mobile' | 'all' | 'qa';

export const PORTFOLIO_DATA = {
  personal: {
    fullName: "F. M. Shefat Hossain Niloy",
    displayName: "SIFAT NILOY",
    shortName: "Sifat",
    location: "Dhaka, Bangladesh",
    email: "sifatniloy26@gmail.com",
    primaryTitles: {
      backend: "BACKEND ENGINEER",
      ai: "AI & LLM ENGINEER",
      fullstack: "FULL-STACK SOFTWARE ENGINEER",
      mobile: "MOBILE APP DEVELOPER",
      all: "SOFTWARE & AI ENGINEER",
      qa: "AI DATA QA SPECIALIST",
    },
    subPillars: ["FULL-STACK", "BACKEND ENGINEER", "AI & LLMs", "MOBILE APP DEVELOPER"],
    bioCards: [
      {
        id: "who-i-am",
        label: "Who I am",
        headline: "Sifat Niloy, Dhaka.",
        body: "Software & AI Engineer with an MSc in CSE (Major in Data Science, UIU). I build resilient backend systems and wire them to modern AI models.",
      },
      {
        id: "my-path",
        label: "My path",
        headline: "Backend APIs → Applied AI Systems",
        body: "Examinabinary (NeovoTech), SuperAnnotate & Nexulyze. From reducing API latency by 30% via payload optimization to orchestrating LLM pipelines.",
      },
      {
        id: "my-motto",
        label: "My motto",
        headline: '"Clean architecture first. Intelligence second."',
        body: "Every great AI feature relies on rock-solid schemas, low-latency endpoints, and rigorously verified data.",
      },
    ],
    notebookSummary: {
      headerName: "Sifat Niloy",
      headerRole: "Software & AI Engineer · MSc in Data Science",
      headerSub: "Backend · Full-Stack · LLMs & Data QA",
      paragraphs: [
        "I build scalable systems to enable intelligence working under the hood.",
        "Production engineer: TypeScript & Python APIs, LangChain/LlamaIndex RAG workflows, MongoDB/MySQL/PostgreSQL databases, and high-precision AI data evaluation.",
        "Academic foundation: MSc in CSE (Major in Data Science) at United International University (UIU, 2023–2025).",
        "Experience: Backend Engineer at Exambinary (formerly NeovoTech, Oct 2024 – May 2026) and Software Engineer II at Nexulyze.",
      ],
      quote: '"Want to engineer reliable systems that think."',
    },
  },
  gitTimeline: [
    {
      id: "cs-foundations",
      hash: "2020–2023",
      date: "2020 – 2023",
      branch: "foundations",
      branchColor: "#3b82f6",
      cardBorderColor: "#3b82f6",
      category: "foundations · 2020 — 2023",
      title: "CS & Software Engineering Foundations",
      organization: "Academic & First-Principles Studies · Dhaka",
      description:
        "Built a rigorous analytical foundation in algorithmic thinking, data structures, mathematical logic, and software design principles before advancing into high-traffic backend engineering.",
      tags: ["Data Structures", "Algorithms", "First Principles", "Python", "Problem Solving"],
    },
    {
      id: "msc-data-science",
      hash: "2023–2025",
      date: "2023 – 2025",
      branch: "data-science",
      branchColor: "#6366f1",
      cardBorderColor: "#6366f1",
      category: "graduate studies · 2023 — 2025",
      title: "MSc in Data Science",
      organization: "United International University (UIU) · Dhaka",
      description:
        "Deepened expertise in advanced algorithms, machine learning pipelines, statistical modeling, and large-scale data engineering architectures.",
      tags: ["Data Science", "Machine Learning", "Algorithms", "Python", "Statistical Modeling"],
    },
    {
      id: "exambinary-backend",
      hash: "2024–2026",
      date: "October 2024 – May 2026",
      branch: "backend",
      branchColor: "#f97316",
      cardBorderColor: "#f97316",
      category: "backend engineering · oct 2024 — may 2026",
      title: "Software Engineer (Backend)",
      organization: "Exambinary (formerly NeovoTech Limited)",
      description:
        "Architected and scaled backend APIs across web and mobile. Collaborated in Agile sprints to cut API latency by 30% via payload optimization, integrated OpenAI & LangChain features, evaluated 10+ AI packages, updated 15+ endpoints, and maintained 100+ Postman test collections.",
      tags: ["TypeScript", "Node.js", "Express.js", "MongoDB", "OpenAI API", "LangChain"],
    },
    {
      id: "nexulyze-swe2",
      hash: "Jun 2026",
      date: "June 2026 – Present",
      branch: "fullstack-ai",
      branchColor: "#10b981",
      cardBorderColor: "#10b981",
      category: "software engineering ii · jun 2026 — present",
      title: "Software Engineer II",
      organization: "Nexulyze · AI & Systems",
      description:
        "Joined Nexulyze as Software Engineer II. Developing production full-stack systems and high-performance microservices with Next.js, FastAPI, PostgreSQL, and containerized Docker deployments.",
      tags: ["Next.js", "FastAPI", "Python", "Docker", "PostgreSQL", "Full-Stack"],
    },
    {
      id: "current-focus",
      hash: "Present",
      date: "Current Focus · 2026",
      branch: "applied-ai",
      branchColor: "#8b5cf6",
      cardBorderColor: "#8b5cf6",
      category: "specialization & r&d · present",
      title: "Advanced Backend & AI Engineering",
      organization: "Production Infrastructure & Applied Intelligence",
      description:
        "Actively focusing on high-throughput backend architecture paired with modern AI systems: low-latency microservices, autonomous LLM agents, and retrieval-augmented generation (RAG) pipelines.",
      tags: ["Backend Architecture", "Applied AI", "RAG Pipelines", "LLM Agents", "Distributed Systems"],
    },
  ] as GitTimelineItem[],
  skillCategories: [
    {
      index: "01 / 06",
      title: "Languages",
      subtitle: "Core programming languages and type systems.",
      skills: [
        { name: "TypeScript", primary: true },
        { name: "Python", primary: true },
        { name: "JavaScript", primary: true },
        { name: "SQL", primary: false },
        { name: "C++", primary: false },
        { name: "HTML5 / CSS3", primary: false },
      ],
    },
    {
      index: "02 / 06",
      title: "Backend Engineering",
      subtitle: "APIs, microservices, authentication & schema validation.",
      skills: [
        { name: "Node.js", primary: true },
        { name: "Express.js", primary: true },
        { name: "FastAPI", primary: true },
        { name: "RESTful APIs", primary: true },
        { name: "Zod", primary: true },
        { name: "JWT Auth", primary: false },
        { name: "Firebase", primary: false },
        { name: "OOP & DSA", primary: false },
      ],
    },
    {
      index: "03 / 06",
      title: "Databases & Storage",
      subtitle: "Relational schemas, document storage, and vector embeddings.",
      skills: [
        { name: "MongoDB", primary: true },
        { name: "PostgreSQL", primary: true },
        { name: "MySQL", primary: true },
        { name: "Mongoose", primary: false },
        { name: "Vector Stores", primary: false },
        { name: "Schema Design", primary: false },
      ],
    },
    {
      index: "04 / 06",
      title: "Applied AI & LLMs",
      subtitle: "LLM orchestration, RAG pipelines & high-precision AI evaluation.",
      skills: [
        { name: "LLMs", primary: true },
        { name: "LangChain", primary: true },
        { name: "LlamaIndex", primary: true },
        { name: "OpenAI API", primary: true },
        { name: "AI Data QA", primary: true },
        { name: "Prompt Engineering", primary: false },
        { name: "Data Annotation", primary: false },
      ],
    },
    {
      index: "05 / 06",
      title: "Frontend & Mobile",
      subtitle: "Web & mobile interfaces, reactive state, and performance optimization.",
      skills: [
        { name: "Next.js", primary: true },
        { name: "React", primary: true },
        { name: "React Native", primary: true },
        { name: "Tailwind CSS", primary: true },
        { name: "GSAP", primary: false },
        { name: "Three.js", primary: false },
      ],
    },
    {
      index: "06 / 06",
      title: "DevOps & Tools",
      subtitle: "Containers, API testing, version control & deployment workflows.",
      skills: [
        { name: "Git & GitHub", primary: true },
        { name: "Docker", primary: true },
        { name: "Postman", primary: true },
        { name: "CI/CD Concepts", primary: false },
        { name: "Linux / Ubuntu", primary: false },
        { name: "Agile / Scrum", primary: false },
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: "exam-binary",
      index: "Project 1 of 3",
      title: "Exam Binary",
      monumentType: "ai-academy",
      tag: "PRODUCTION SYSTEM",
      image: "/exambinary.jpg",
      mascotQuote: "Personalized educational platform powered by AI tutors and low-latency APIs!",
      summary:
        "An AI-based personalized educational platform where users take automated exams, practice mock interviews, generate tests from uploaded documents, build study plans, create lecture notes, and interact with a personalized AI tutor.",
      highlights: [
        "Engineered scalable backend APIs supporting 10,000+ active users across web & mobile.",
        "Reduced API latency by 30% via payload optimization and integrated OpenAI & LangChain workflows.",
        "Designed clean SaaS learning management interfaces with real-time analytics and attendance tracking.",
      ],
      tech: "TypeScript, Express.js, MongoDB, Mongoose, Zod, OpenAI API, LangChain · 2024–2026",
      links: [
        { label: "Live Project (exambinary.com)", url: "https://exambinary.com" },
      ],
      roleFocus: ["backend", "ai", "fullstack", "mobile"],
    },
    {
      id: "nexulyze-pawslyf",
      index: "Project 2 of 3",
      title: "Pawslyf (Nexulyze)",
      monumentType: "cloud-hub",
      tag: "PET-CARE PLATFORM",
      mascotQuote: "Scalable multi-role backend services & veterinary workflows!",
      summary:
        "A comprehensive pet-care platform engineered with Nexulyze, providing unified digital services and access control across web and mobile ecosystems.",
      highlights: [
        "Built backend services for a pet-care platform from scratch, supporting web and mobile applications with multiple user roles, including pet owners, doctors, organization admins, and super admins.",
        "Developed role-based APIs and workflows for veterinary organizations, independent doctors, pet owners, and administrators, including doctor-organization relationships and access control across the platform.",
      ],
      tech: "Node.js, TypeScript, Express.js, PostgreSQL, Docker · 2026",
      links: [],
      roleFocus: ["fullstack", "backend", "ai", "mobile"],
    },
    {
      id: "peubi",
      index: "Project 3 of 3",
      title: "Peubi",
      monumentType: "commerce-station",
      tag: "PERSONAL PROJECT",
      image: "/peubi.jpg",
      mascotQuote: "Sleek hardware storefront for Gen4 NVMe, Portable SSDs & DDR4 RAM!",
      summary:
        "High-performance, dark-mode e-commerce web platform for computer storage and memory hardware. Built with a responsive category architecture across NVMe internal SSDs, Portable Type-C SSDs, DDR4/DDR5 RAM kits, and everyday USB drives with seamless cart management.",
      highlights: [
        "Architected dynamic category filtering across 11+ storage & memory hardware SKUs with instant client-side updates.",
        "Built responsive shopping cart state, interactive product cards, and smooth navigation.",
        "Engineered for sub-second load times and deployed with continuous integration on Netlify.",
      ],
      tech: "React, TypeScript, Tailwind CSS, Netlify CI/CD · 2025",
      links: [
        { label: "Live Storefront (Netlify)", url: "https://peubi.netlify.app/" },
        { label: "View on GitHub", url: "https://github.com/SifatNiloy" },
      ],
      roleFocus: ["fullstack", "backend", "mobile"],
    },
  ] as ProjectItem[],
  socials: [
    {
      name: "GitHub",
      hint: "Code & pinned repos",
      url: "https://github.com/SifatNiloy",
      icon: "Github",
      category: "code",
    },
    {
      name: "LinkedIn",
      hint: "Experience & connect",
      url: "https://linkedin.com/in/sifat-niloy?originalSubdomain=bd",
      icon: "Linkedin",
      category: "professional",
    },
    {
      name: "YouTube · Tech",
      hint: "Tutorials & experiments",
      url: "https://www.youtube.com/@IMakeTutorialsToTeachMyself",
      icon: "Youtube",
      category: "creative",
    },
    {
      name: "YouTube · Life",
      hint: "Nature & exploration",
      url: "https://www.youtube.com/@sifatsverden",
      icon: "Youtube",
      category: "creative",
    },
    {
      name: "Unsplash",
      hint: "Photography",
      url: "https://unsplash.com/@sifat_niloy",
      icon: "Camera",
      category: "creative",
    },
    {
      name: "Behance",
      hint: "Design work",
      url: "https://www.behance.net/sifat_niloy",
      icon: "Palette",
      category: "creative",
    },
  ] as SocialLink[],
};

