export const PROFILE = {
  name: "Sachintha Madushanka",
  study: "HNDIT Student",
  bio: "I study information technology at SLIATE. Alongside my coursework, I am learning Next.js and WordPress and working with Java and MySQL.",
  monogram: "SM",
  role: "Full-stack Developer",
  headlineRole: "Full-stack Laravel Developer Intern",
  tagline:
    "I build web applications with Laravel and React, from the APIs that power them to the interfaces people use.",
  location: "Sri Lanka",
  timezone: "GMT+5:30",
  languages: "English, Sinhala",
  email: "sachinthamadushanka8@gmail.com",
  whatsapp: "https://wa.me/94716031582",
  github: "https://github.com/SachinthaMadushanka",
  availability: "Open to opportunities",
};
export const SOCIAL_LINKS = [
  { id: "github", name: "GitHub", url: PROFILE.github },
  { id: "whatsapp", name: "WhatsApp", url: PROFILE.whatsapp },
  { id: "email", name: "Email", url: "mailto:" + PROFILE.email },
];
export const TECH_STACK = [
  "Laravel",
  "PHP",
  "React",
  "JavaScript",
  "Tailwind CSS",
  "MySQL",
  "Git",
];
export const EDUCATION = [
  {
    degree: "Higher National Diploma in Information Technology (HNDIT)",
    institution: "SLIATE",
    period: "2023 – Present",
    current: true,
    description:
      "Focusing on software engineering, web technologies, relational databases, and enterprise application architecture.",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "SITC Campus",
    period: "2022 – 2023",
    current: false,
    description:
      "Built strong fundamentals in programming, computer systems, networking, and web development.",
  },
];

export const PROJECTS = [
  {
    id: 7,
    title: "Developer Portfolio",
    category: "web",
    date: "2026",
    featured: true,
    github: PROFILE.github + "/portfolio",
    description:
      "My personal site for sharing projects, education and contact details.",
    longDescription:
      "I built this portfolio with React and Vite. Visitors can filter projects by technology, explore the details and draft an email.",
    features: ["Responsive layout", "Project filters", "Email drafts"],
    technologies: ["React", "JavaScript", "CSS", "Vite"],
  },
  {
    id: 8,
    title: "Laravel Admin Panel",
    category: "web",
    date: "2025",
    featured: false,
    github: PROFILE.github + "/Admin-Panel-Assignment",
    description:
      "A Laravel assignment focused on building an administration interface.",
    longDescription:
      "A web development assignment combining Laravel routes and PHP with a custom interface styled in CSS.",
    features: ["Admin interface", "Laravel routing"],
    technologies: ["PHP", "Laravel", "CSS"],
  },
  {
    id: 1,
    title: "Cleaning Service Management System",
    github: PROFILE.github + "/Cleaning-Service",
    description:
      "A booking website for cleaning services with separate customer and admin accounts.",
    longDescription:
      "Customers can register, sign in and book a cleaning service. Administrators use a dedicated dashboard to review bookings.",
    technologies: ["JavaScript", "PHP", "MySQL", "HTML", "CSS"],
    category: "web",
    date: "2024",
    featured: true,
    features: [
      "Customer registration",
      "Online booking",
      "Booking confirmation",
      "Admin dashboard",
    ],
  },
  {
    id: 2,
    title: "Red Dragon",
    description:
      "Desktop computer shop management system with real-time inventory control, supplier tracking, and billing.",
    longDescription:
      "Complete inventory and point-of-sale management solution built for computer hardware retailers. Features include stock level alerts, supplier management, automated invoice generation, sales analytics, and a customer database.",
    technologies: ["Java", "MySQL", "JDBC"],
    category: "desktop",
    date: "2023",
    featured: false,
    features: [
      "Inventory Tracking",
      "Billing System",
      "Supplier Management",
      "Sales Reports",
      "Customer Database",
    ],
  },
  {
    id: 3,
    title: "CodePlus",
    description:
      "Career platform helping university students and graduates discover tech internships and job opportunities.",
    longDescription:
      "A dedicated job portal tailored for university students and fresh graduates. Features include an interactive resume builder, smart job matching, verified company profiles, application status tracking, and interview scheduling.",
    technologies: ["JavaScript", "React", "MySQL", "Node.js", "Tailwind CSS"],
    category: "web",
    date: "2024",
    featured: true,
    features: [
      "Job Matching",
      "Resume Builder",
      "Company Profiles",
      "Application Tracking",
      "Interview Scheduling",
    ],
  },
  {
    id: 4,
    title: "Fuel Management System",
    description:
      "Web-based fuel tracking and analytics platform for fleet operators and fuel station managers.",
    longDescription:
      "Advanced fuel management system designed for fleet operators and fuel stations. Tracks daily fuel consumption, manages tank inventory, generates automated usage reports, and provides real-time visual analytics.",
    technologies: ["PHP", "JavaScript", "MySQL", "HTML", "CSS", "Chart.js"],
    category: "web",
    date: "2023",
    featured: false,
    features: [
      "Fuel Tracking",
      "Inventory Management",
      "Usage Reports",
      "Fleet Management",
      "Analytics Dashboard",
    ],
  },
  {
    id: 5,
    title: "Mobile Shop POS",
    description:
      "Cross-platform point-of-sale application for mobile retailers with barcode scanning and multi-branch sync.",
    longDescription:
      "Modern POS system built for mobile phone shops. Includes fast barcode scanning, customer warranty & purchase history, multi-branch inventory synchronization, and live sales analytics.",
    technologies: ["React Native", "Node.js", "MongoDB", "Express"],
    category: "mobile",
    date: "2024",
    featured: false,
    features: [
      "Barcode Scanning",
      "Customer Management",
      "Multi-branch Sync",
      "Sales Analytics",
      "Inventory Alerts",
    ],
  },
  {
    id: 6,
    title: "AI Chat Assistant",
    description:
      "Intelligent customer support chatbot powered by natural language processing and sentiment analysis.",
    longDescription:
      "AI-powered support assistant that handles customer inquiries, surfaces product recommendations, and integrates seamlessly with existing CRM workflows. Includes sentiment analysis and multi-language capabilities.",
    technologies: ["Python", "TensorFlow", "React", "FastAPI", "PostgreSQL"],
    category: "ai",
    date: "2024",
    featured: false,
    features: [
      "NLP Processing",
      "Sentiment Analysis",
      "CRM Integration",
      "Continuous Learning",
      "Multi-language Support",
    ],
  },
];
