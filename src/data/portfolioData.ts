// ============================================================
// PORTFOLIO DATA — Edit this file to update all content
// ============================================================

export const personalInfo = {
  name: "Kannan S",
  title: "Senior Frontend Developer",
  taglines: ["Senior Frontend Developer", "React.js & TypeScript Developer", "UI Engineer", "Building Scalable Web Apps"],
  summary:
    "Senior Frontend Developer with 8.5+ years of experience building scalable web applications using React.js, TypeScript, and modern JavaScript. Passionate about crafting pixel-perfect, high-performance SPAs.",
  phone: "+91-8675108897",
  email: "kannan.msk83@gmail.com",
  location: "Chennai, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/kannan-msk",
  github: "https://github.com/kannan-frontend",
  experience: "8.5+",
  projects: "20+",
  teamLed: "4+",
  perfImproved: "40%",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend Core",
    icon: "⚛️",
    skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "State & Routing",
    icon: "🔄",
    skills: ["Redux Toolkit", "Redux", "Context API", "React Router", "Formik / Yup"],
  },
  {
    category: "Styling & UI",
    icon: "🎨",
    skills: ["Tailwind CSS", "Material UI", "Bootstrap", "Sass", "Responsive Design"],
  },
  {
    category: "API & Integration",
    icon: "🔗",
    skills: ["REST APIs", "Axios", "JSON Handling", "Firebase Firestore", "Mock APIs"],
  },
  {
    category: "Testing & Quality",
    icon: "✅",
    skills: ["Jest", "React Testing Library", "ESLint", "Prettier", "SonarQube"],
  },
  {
    category: "DevOps & Tools",
    icon: "🛠️",
    skills: ["Git / GitHub", "Jenkins CI/CD", "Docker", "Vite", "Webpack", "Vercel / Netlify"],
  },
  {
    category: "Performance",
    icon: "⚡",
    skills: ["Code Splitting", "Lazy Loading", "Memoization", "WCAG Accessibility", "Core Web Vitals"],
  },
  {
    category: "Design & AI",
    icon: "🤖",
    skills: ["Figma", "Adobe XD", "GitHub Copilot", "ChatGPT", "Agile / Scrum"],
  },
];

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  highlights: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    role: "Independent Frontend Developer",
    company: "Freelance",
    type: "Freelance",
    period: "Jan 2025 – Present",
    location: "Remote",
    current: true,
    highlights: [
      "Developed & deployed responsive static websites with mobile-first, cross-browser compatibility",
      "Built React-based Taskflow app with authentication and dashboards",
      "Implemented reusable components, protected routing, and scalable folder architecture",
      "Integrated REST/mock APIs; optimized performance via lazy loading & code splitting",
      "Deployed via Vercel / Netlify with Git-based version control",
    ],
  },
  {
    role: "Senior Frontend Developer",
    company: "Qualizeal Technology India Pvt Ltd",
    type: "Consultant",
    period: "Jul 2024 – Dec 2024",
    location: "Remote",
    highlights: [
      "Built reusable component libraries, reducing development time by 30%",
      "Integrated REST APIs and managed state using Redux",
      "Converted Figma / Adobe XD designs into pixel-perfect, responsive UI",
      "Improved application performance by 40% using code splitting and lazy loading",
      "Collaborated with backend and QA teams for timely feature delivery",
    ],
  },
  {
    role: "Senior Frontend Developer & Tech Lead",
    company: "Optisol Business Solutions Pvt Ltd",
    type: "Full-time",
    period: "Mar 2020 – Sep 2023",
    location: "Chennai",
    highlights: [
      "Developed scalable SPAs using React.js Hooks and modular architecture",
      "Led a team of 4 developers, conducted code reviews, enforced best practices",
      "Managed global state with Redux Toolkit and Context API",
      "Integrated REST APIs using Axios; implemented CI/CD pipelines with Jenkins",
      "Converted Figma/Adobe XD designs into pixel-perfect responsive UI",
    ],
  },
  {
    role: "UI Developer",
    company: "Blaze Dream Technologies",
    type: "Full-time",
    period: "Feb 2019 – Mar 2020",
    location: "Chennai",
    highlights: [
      "Developed responsive web apps using HTML5, CSS3, Bootstrap, and JavaScript",
      "Converted PSD designs into React and Angular components",
      "Ensured cross-browser compatibility and mobile responsiveness",
      "Customized WordPress themes and resolved UI defects",
    ],
  },
  {
    role: "UI Developer",
    company: "Gharuda Softwares / RTBS Info Tech / Picky Software",
    type: "Full-time",
    period: "May 2015 – Aug 2018",
    location: "Chennai",
    highlights: [
      "Developed static and dynamic web pages using HTML5, CSS3, JavaScript",
      "Converted PSD designs into pixel-perfect responsive HTML/CSS templates",
      "Customized WordPress themes; improved UI consistency across web apps",
      "Ensured mobile responsiveness and optimized UI performance",
    ],
  },
];

export interface Project {
  title: string;
  subtitle: string;
  tech: string[];
  highlights: string[];
  color: string;
  icon: "taskflow" | "intranet" | "jobportal";
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "TaskFlow",
    subtitle: "Web-based task tracking & collaboration app",
    tech: ["React", "TypeScript", "Tailwind CSS", "Firebase", "React Router", "Vite", "Vercel"],
    highlights: [
      "Role-based access: Admins manage tasks; users view and update their own tasks",
      "Real-time updates with Firebase Firestore for instant cross-user synchronization",
      "Responsive dashboards, task lists, filters, notifications, and confirmation modals",
      "Secure protected routing and scalable component architecture",
    ],
    color: "#0AFFD9",
    icon: "taskflow",
    liveUrl: "https://taskflow-apps.vercel.app/",
  },
  {
    title: "Cortland Connection",
    subtitle: "SharePoint Intranet Platform — Qualizeal Technology",
    tech: ["React", "TypeScript", "Redux", "REST APIs"],
    highlights: [
      "Developed SharePoint intranet modules: News, Blogs, Quick Links",
      "Built reusable, scalable components using React Hooks and Context API",
      "Integrated REST APIs for dynamic data handling and content management",
      "Improved performance through optimization techniques and efficient state handling",
    ],
    color: "#00B8FF",
    icon: "intranet",
  },
  {
    title: "Trewlink",
    subtitle: "Job Portal for Medical Professionals — Optisol Business Solutions",
    tech: ["React", "JavaScript", "Redux", "Formik", "Yup", "Bootstrap 5", "Axios"],
    highlights: [
      "Scalable job portal with job posting, messaging, and admin dashboard features",
      "Reusable components using React Hooks; global state with Redux",
      "REST APIs via Axios; dynamic forms with Formik & Yup validation",
      "Lazy loading, code splitting, and secure role-based routing",
    ],
    color: "#7C3AED",
    icon: "jobportal",
  },
];

export const education = {
  degree: "Master of Computer Applications (MCA)",
  university: "Anna University",
  location: "Chennai",
  year: "2014",
};
