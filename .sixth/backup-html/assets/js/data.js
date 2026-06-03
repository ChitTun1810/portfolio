// ============================================================
//  data.js — Default Portfolio Data & localStorage Helpers
// ============================================================

const DEFAULT_DATA = {
  profile: {
    name: "ChitTun",
    title: "Software Developer",
    tagline: "Building elegant solutions to complex problems",
    bio: "Passionate software developer with expertise in building scalable web applications and innovative digital experiences. I love turning ideas into reality through clean, efficient code and modern design principles.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ChitTun&backgroundColor=b6e3f4",
    location: "Yangon, Myanmar",
    email: "chittun@dev.com",
    phone: "+95 9 123 456 789",
    github: "https://github.com/chittun",
    linkedin: "https://linkedin.com/in/chittun",
    twitter: "https://twitter.com/chittun",
    website: "https://chittun.dev",
    roles: ["Software Developer", "Full Stack Engineer", "UI/UX Enthusiast", "Open Source Contributor"],
    experience_years: "3+",
    projects_count: "20+",
    clients_count: "15+",
    cv_url: "#"
  },

  skills: [
    { id: "sk1", name: "JavaScript", category: "Language", level: 90, icon: "devicon-javascript-plain" },
    { id: "sk2", name: "TypeScript", category: "Language", level: 82, icon: "devicon-typescript-plain" },
    { id: "sk3", name: "Python", category: "Language", level: 78, icon: "devicon-python-plain" },
    { id: "sk4", name: "HTML5", category: "Language", level: 95, icon: "devicon-html5-plain" },
    { id: "sk5", name: "CSS3", category: "Language", level: 90, icon: "devicon-css3-plain" },
    { id: "sk6", name: "React.js", category: "Framework", level: 88, icon: "devicon-react-original" },
    { id: "sk7", name: "Node.js", category: "Framework", level: 80, icon: "devicon-nodejs-plain" },
    { id: "sk8", name: "Express.js", category: "Framework", level: 78, icon: "devicon-express-original" },
    { id: "sk9", name: "Next.js", category: "Framework", level: 75, icon: "devicon-nextjs-original" },
    { id: "sk10", name: "MongoDB", category: "Database", level: 75, icon: "devicon-mongodb-plain" },
    { id: "sk11", name: "MySQL", category: "Database", level: 72, icon: "devicon-mysql-plain" },
    { id: "sk12", name: "Git", category: "Tool", level: 88, icon: "devicon-git-plain" },
    { id: "sk13", name: "Docker", category: "Tool", level: 65, icon: "devicon-docker-plain" },
    { id: "sk14", name: "Figma", category: "Tool", level: 70, icon: "devicon-figma-plain" }
  ],

  projects: [
    {
      id: "pr1",
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce platform with real-time inventory management, payment integration, and admin dashboard. Built with React, Node.js, and MongoDB.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      github: "https://github.com/chittun/ecommerce",
      live: "https://ecommerce.chittun.dev",
      featured: true,
      category: "Full Stack"
    },
    {
      id: "pr2",
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and progress tracking.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      tech: ["React", "Firebase", "Material UI", "DnD Kit"],
      github: "https://github.com/chittun/taskflow",
      live: "https://taskflow.chittun.dev",
      featured: true,
      category: "Web App"
    },
    {
      id: "pr3",
      title: "Weather Dashboard",
      description: "An interactive weather dashboard with 7-day forecasts, hourly data, dynamic backgrounds based on weather conditions, and multiple city tracking.",
      image: "https://images.unsplash.com/photo-1504608524841-42584120d693?w=600&h=400&fit=crop",
      tech: ["JavaScript", "OpenWeather API", "Chart.js", "CSS3"],
      github: "https://github.com/chittun/weather",
      live: "https://weather.chittun.dev",
      featured: false,
      category: "Web App"
    },
    {
      id: "pr4",
      title: "Portfolio CMS",
      description: "A headless CMS built for managing portfolio content with a RESTful API, markdown support, image optimization, and a React-based admin interface.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tech: ["Next.js", "Prisma", "PostgreSQL", "TypeScript"],
      github: "https://github.com/chittun/portfolio-cms",
      live: "#",
      featured: true,
      category: "Full Stack"
    },
    {
      id: "pr5",
      title: "Chat Application",
      description: "A real-time chat application with WebSocket support, private messaging, group channels, file sharing, and end-to-end message encryption.",
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=400&fit=crop",
      tech: ["Socket.io", "React", "Node.js", "Redis"],
      github: "https://github.com/chittun/chat-app",
      live: "https://chat.chittun.dev",
      featured: false,
      category: "Full Stack"
    },
    {
      id: "pr6",
      title: "AI Content Generator",
      description: "An AI-powered content generation tool that creates blog posts, social media content, and marketing copy using OpenAI API with custom fine-tuning.",
      image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=400&fit=crop",
      tech: ["Python", "OpenAI", "FastAPI", "React"],
      github: "https://github.com/chittun/ai-writer",
      live: "https://aiwriter.chittun.dev",
      featured: false,
      category: "AI/ML"
    }
  ],

  experience: [
    {
      id: "ex1",
      type: "work",
      title: "Junior Software Developer",
      company: "Tech Innovations Co.",
      location: "Yangon, Myanmar",
      period: "2023 – Present",
      description: "Developing and maintaining full-stack web applications using React and Node.js. Collaborating with cross-functional teams to deliver high-quality software solutions.",
      skills: ["React", "Node.js", "MongoDB", "REST APIs"]
    },
    {
      id: "ex2",
      type: "work",
      title: "Frontend Developer Intern",
      company: "Digital Agency Myanmar",
      location: "Yangon, Myanmar",
      period: "2022 – 2023",
      description: "Built responsive web interfaces for clients across various industries. Worked closely with designers to implement pixel-perfect UI components.",
      skills: ["HTML/CSS", "JavaScript", "React", "Figma"]
    },
    {
      id: "ex3",
      type: "education",
      title: "B.Sc. Computer Science",
      company: "University of Computer Studies",
      location: "Yangon, Myanmar",
      period: "2018 – 2022",
      description: "Graduated with honors. Focused on software engineering, algorithms, and data structures. Led the university coding club and participated in national hackathons.",
      skills: ["Algorithms", "Data Structures", "OOP", "Database Design"]
    }
  ],

  messages: [],

  settings: {
    adminPassword: "admin123",
    maintenanceMode: false,
    siteTitle: "ChitTun | Software Developer",
    metaDescription: "Portfolio of ChitTun — Software Developer specializing in full-stack web development."
  }
};

// ── Storage Helpers ──────────────────────────────────────────
const STORAGE_KEY = "chittun_portfolio";

function getData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    return JSON.parse(raw);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function generateId(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// Export for use in other scripts
window.PortfolioData = { getData, saveData, resetData, generateId, DEFAULT_DATA };
