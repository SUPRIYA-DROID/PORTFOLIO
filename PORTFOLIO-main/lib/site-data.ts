export type NavItem = {
  id: string;
  label: string;
};

export type Skill = {
  category: string;
  items: string[];
};

export type TechSkill = {
  name: string;
  level: number;
};

export type TechGroup = {
  category: string;
  skills: TechSkill[];
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  size?: "compact" | "regular" | "tall";
};

export type EducationItem = {
  degree: string;
  institution: string;
  location?: string;
  yearRange: string;
};

export const navItems: NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const profile = {
  name: "Nallakukkala Supriya",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer",
  valueStatement: "I build scalable and user-focused web applications.",
  aboutIntro:
    "I am a software engineering student focused on crafting modern, reliable interfaces and backend systems that scale with real product needs.",
  email: "gnrsupriya2006@gmail.com",
  location: "Chittoor, India",
  status: "Student",
  university: "Apollo University",
  degree: "2nd year",
  githubUsername: "SUPRIYA-DROID",
  resumeUrl: "/resume.pdf",
};

export const skills: Skill[] = [
  {
    category: "Programming",
    items: ["Python", "Java", "C++"],
  },
  {
    category: "Frontend",
    items: ["React", "HTML", "CSS", "Tailwind"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express"],
  },
  {
    category: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "Other",
    items: ["AI", "ML"],
  },
];

export const highlights = ["Problem solving", "Leadership", "Teamwork"];

export const techGroups: TechGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 86 },
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "Tailwind", level: 85 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "Express", level: 74 },
    ],
  },
  {
    category: "Programming",
    skills: [
      { name: "Python", level: 88 },
      { name: "Java", level: 78 },
      { name: "C++", level: 72 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", level: 82 },
      { name: "MySQL", level: 78 },
    ],
  },
];

export const featuredProject = {
  title: "Smart Campus Hub",
  description:
    "A unified platform for campus announcements, events, and student collaboration.",
  image: "/featured-project.svg",
  tech: ["Next.js", "Node.js", "MongoDB"],
  githubUrl: "#",
  liveUrl: "#",
};

export const learningNow = ["System Design", "Cloud Deployments", "TypeScript"];

export const githubRepos = [
  {
    name: "portfolio",
    description: "Personal portfolio with Next.js and Tailwind CSS.",
    language: "TypeScript",
    url: "https://github.com/SUPRIYA-DROID",
  },
  {
    name: "ml-playground",
    description: "Machine learning practice experiments and mini projects.",
    language: "Python",
    url: "https://github.com/SUPRIYA-DROID",
  },
];

export const projects: Project[] = [
  {
    title: "TaskFlow Manager",
    description: "Task planner with drag-and-drop workflow management.",
    tech: ["React", "Node.js", "MongoDB"],
    githubUrl: "#",
    liveUrl: "#",
    size: "regular",
  },
  {
    title: "Career Compass",
    description: "Career guidance platform with curated learning paths.",
    tech: ["Next.js", "Express", "MySQL"],
    githubUrl: "#",
    liveUrl: "#",
    size: "compact",
  },
  {
    title: "VisionBoard AI",
    description: "AI-powered board for collecting and organizing ideas.",
    tech: ["React", "Python", "Django"],
    githubUrl: "#",
    liveUrl: "#",
    size: "tall",
  },
];

export const educationTimeline: EducationItem[] = [
  {
    degree: "BTech - Software Engineering",
    institution: "Apollo University",
    location: "Murukambattu",
    yearRange: "2024 - 2028",
  },
  {
    degree: "Higher Secondary School",
    institution: "Sri Chaitanya College",
    location: "Vijayawada",
    yearRange: "2022 - 2024",
  },
];

export const education = educationTimeline[0];

export const socialLinks = {
  linkedIn: "https://www.linkedin.com/in/supriya-n-07034b33a/",
  github: "https://github.com/SUPRIYA-DROID",
  email: "mailto:gnrsupriya2006@gmail.com",
};
