
export const profile = {
  name: "Chamika Oshani",
  firstName: "Chamika",
  role: "Web Developer",
  secondaryRole: "Aspiring Software Engineer",
  location: "Sri Lanka",
  introduction:
    "I build modern web experiences with a focus on clean design, practical functionality and continuous learning.",
  email: "", // Add your professional email
  linkedin: "", // Add your LinkedIn URL
  github: "", // Add your GitHub URL
  cv: "/documents/chamika-cv.pdf",
};

export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    id: 1,
    title: "NYC SmartDocs System",
    category: "Document Management System",
    description:
      "A document and file management web application developed for the National Youth Corps, Wariyapola.",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    status: "Development Completed – Awaiting Official Handover",
    liveDemo: null,
    github: null,
    image: null,
  },
  {
    id: 2,
    title: "SmartVolt Attendance Management System",
    category: "Web Application",
    description:
      "An attendance management system developed as a software project. More project details will be added after verification.",
    technologies: [],
    status: "Project details to be verified",
    liveDemo: null,
    github: null,
    image: null,
  },
];

export const skills = {
  webDevelopment: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Laravel",
    "PHP",
    "Bootstrap",
  ],
  databases: ["MySQL", "phpMyAdmin"],
  tools: ["VS Code", "Git", "GitHub", "Figma", "XAMPP"],
};

export const education = [
  {
    qualification: "Bachelor of Technology",
    institution:
      "Sri Lanka International Buddhist Academy (SIBA Campus)",
    field: "Information Technology and Communication",
    status: "Undergraduate",
  },
  {
    qualification: "IT Diploma",
    institution: "Wayamba University",
    field: "Information Technology",
    status: "Completed",
  },
];

export const experience = [
  {
    role: "IT Intern",
    organization: "National Youth Corps – Wariyapola",
    type: "Internship",
    duration: "6 Months",
    description:
      "Gained practical IT experience through web development, database-related tasks, technical support and ICT activities.",
  },
];
