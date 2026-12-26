import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGithub,
} from "react-icons/fa";
import {
  SiJavascript,
  SiDart,
  SiFlutter,
  SiVercel,
  SiCanva,
} from "react-icons/si";
import { TbLetterC } from "react-icons/tb";
import { Database } from "lucide-react";

// Centralized content for the portfolio.
// Centralized content for the portfolio.
// Edit this file to update text across the whole site.

export const profile = {
  name: 'Pavithra Muthusamy',
  role: 'Full Stack Developer',
  headline: 'Full Stack Developer crafting scalable applications.',
  bio: [
    "I build modern software with a focus on performance, scalability, and user experience. My goal is to create applications that are not only functional but also intuitive and impactful.",
    "Beyond coding, I'm committed to continuous learning. From exploring new technologies to learning Japanese, I enjoy challenging myself and growing both personally and professionally.",
  ],
  location: 'Perundurai, Erode, Tamil Nadu',
  lookingFor: ['Internship', 'Freelance Opportunities'],
  email: 'pavithram9200718@gmail.com',
  github: 'https://github.com/Pavithra-2007',
  linkedin: 'https://linkedin.com/in/pavithra-muthusamy',
  leetcode: 'https://leetcode.com/Pavithra-2007',
  resumeUrl: '/resume.pdf',
}

export const navItems = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'about', label: 'About', icon: 'User' },
  { id: 'skills', label: 'Skills', icon: 'Layers' },
  { id: 'qualifications', label: 'Qualifications', icon: 'GraduationCap' },
  { id: 'projects', label: 'Projects', icon: 'FolderGit2' },
  { id: 'certificates', label: 'Certificates', icon: 'Award' },
  { id: 'achievements', label: 'Achievements', icon: 'Trophy' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
]

const skillIcons = {
  Java: FaJava,
  C: TbLetterC,
  Python: FaPython,
  Dart: SiDart,
  JavaScript: SiJavascript,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  React: FaReact,
  Flutter: SiFlutter,
  Oracle: Database,
  GitHub: FaGithub,
  Vercel: SiVercel,
  Canva: SiCanva,
};

export const skills = [
  { name: "Java", icon: skillIcons.Java, color: "#f89820" },
  { name: "C", icon: skillIcons.C, color: "#00599C" },
  { name: "Python", icon: skillIcons.Python, color: "#3776AB" },
  { name: "Dart", icon: skillIcons.Dart, color: "#0175C2" },
  { name: "JavaScript", icon: skillIcons.JavaScript, color: "#F7DF1E" },
  { name: "HTML", icon: skillIcons.HTML, color: "#E34F26" },
  { name: "CSS", icon: skillIcons.CSS, color: "#1572B6" },
  { name: "React", icon: skillIcons.React, color: "#61DAFB" },
  { name: "Flutter", icon: skillIcons.Flutter, color: "#02569B" },
  { name: "Oracle", icon: skillIcons.Oracle, color: "#F80000" },
  { name: "GitHub", icon: skillIcons.GitHub, color: "#181717" },
  { name: "Vercel", icon: skillIcons.Vercel, color: "#000000" },
  { name: "Canva", icon: skillIcons.Canva, color: "#00C4CC" },
];

export const education = [
  {
    title: 'B.Tech, Information Technology',
    place: 'Kongu Engineering College',
    period: '2024 — 2028',
    detail: 'CGPA 8.73',
  },
  {
    title: 'Higher Secondary Education',
    place: 'PRG VN Matric Hr Sec School',
    period: '2024',
    detail: '91%',
  },
  {
    title: 'SSLC',
    place: 'PRG VN Matric Hr Sec School',
    period: '2022',
    detail: '92.8%',
  },
]

export const experience = [
  {
    title: 'Currently Looking for Internship',
    detail: 'Open to internship roles in full-stack or product engineering teams.',
  },
  {
    title: 'Interested in Freelancing',
    detail: 'Available for freelance web and app development projects.',
  },
  {
    title: 'Open to Collaboration',
    detail: 'Keen to contribute to open-source and team-based builds.',
  },
]

export const projects = [
  {
    title: 'DSA Tracker',
    image: '/dsa-tracker.png',
    description:
      'A placement preparation dashboard that syncs LeetCode progress and brings problem tracking, revision schedules, topic analytics and streaks into one workspace.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    github: 'https://github.com/Pavithra-2007/dsatracker',
    demo: 'https://dsatracker-omega.vercel.app/',
  },
  {
    title: 'AI Resume Analyzer',
    image:'/ai-resume.png',
    description:
      'A tool that reviews resumes against job descriptions and surfaces concrete, actionable feedback — helping applicants understand exactly where to improve.',
    stack: ['React', 'Python', 'AI/NLP'],
    github: 'https://github.com/Pavithra-2007',
    demo: 'https://resume-analyser-67srvytehvvpsttzjmkbzz.streamlit.app/',
  },
  {
  title: 'Quickselect Algorithm Visualization',
  image:'/quick-algo.png',
  description:
    'An interactive visualization of the Quickselect algorithm that demonstrates how the median is found efficiently using the divide-and-conquer approach, with animated step-by-step execution and partitioning.',
  stack: ['HTML', 'CSS', 'JavaScript'],
  github: 'https://github.com/Pavithra-2007/quicksort-algo',
  demo: 'https://median-finder-using-decrease-and-co.vercel.app/',
},
  {
    title: 'Model ATM',
    image: '/atm.png',
    description:
      'A simulated ATM application demonstrating secure transaction flows, balance management, and PIN-based authentication logic.',
    stack: ['Java', 'OOP'],
    github: 'https://github.com/Pavithra-2007/model-atm',
    demo: 'https://model-atm.vercel.app/',
  },
  {
    title: 'Age Calculator',
    description:
      'A small, precise utility that calculates exact age in years, months, and days from a given date of birth — built for clarity over complexity.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Pavithra-2007',
    demo: '',
  },
]

export const certificates = [
  {
    title: 'Database Management System Part-1',
    image:'/infosysdbms.png',
    issuer: 'Infosys',
    year: '2026',
  },
  {
    title: 'Java Programming Certificate',
    issuer: 'Oracle',
    year: '2024',
  },
  {
    title: 'Web Development Certificate',
    issuer: 'freeCodeCamp',
    year: '2024',
  },
  {
    title: 'MATLAB Onramp',
    issuer: 'MathWorks',
    year: '2025',
    image: '/certificates/matlab-onramp.png',
    url: '/certificates/matlab-onramp.pdf',
  },
  {
    title: 'Calculations with Vectors and Matrices',
    issuer: 'MathWorks',
    year: '2025',
    image: '/certificates/vectors-and-matrices.png',
    url: '/certificates/vectors-and-matrices.pdf',
  },
  {
    title: 'Simulink Onramp',
    issuer: 'MathWorks',
    year: '2025',
    image: '/certificates/simulink-onramp.png',
    url: '/certificates/simulink-onramp.pdf',
  },
  {
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    year: '2026',
    image: '/certificates/nptel-online-social-media.png',
    url: '/certificates/nptel-online-social-media.pdf',
  },
  {
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'AWS',
    year: '2026',
    image: '/certificates/aws-training-certification.png',
  },
]

export const achievements = [
  {
    year: '2024',
    title: 'Began B.Tech in Information Technology',
    detail: 'Started at Kongu Engineering College, building a foundation in core CS concepts.',
  },
  {
    year: '2024',
    title: 'First independent projects',
    detail: 'Built Model ATM and Age Calculator to apply core logic and language fundamentals.',
  },
  {
    year: '2025',
    title: 'Expanded into full-stack development',
    detail: 'Picked up React and modern JavaScript to build complete, end-to-end applications.',
  },
  {
    year: '2025',
    title: 'Started learning Japanese',
    detail: 'Began studying Japanese alongside coursework — proof that learning never stops.',
  },
  {
    year: 'Ahead',
    title: 'Internship & freelance work',
    detail: 'Actively seeking an internship and freelance opportunities to apply these skills in the field.',
  },
]
