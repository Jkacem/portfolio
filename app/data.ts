export const personalInfo = {
  name: "Kacem Jemni",
  title: "AI & Software Developer.",
  subtitle: "Embedded Systems · IoT · Computer Vision · LLM",
  location: "Tunis, Tunisia",
  email: "kacemjemni@gmail.com",
  phone: "+216 27 655 163",
  github: "https://github.com/Jkacem",
  linkedin: "https://www.linkedin.com/in/jemni-kacem-812239297/",
  bio: "Recent graduate and top of class in Computer Systems Engineering — Embedded Systems & IoT. I build intelligent systems that bridge AI, computer vision, and real-world hardware. Seeking an AI / software development position.",
  aboutText:
    "I'm a recent graduate and top of class in Computer Systems Engineering specializing in Embedded Systems & IoT at Institut Supérieur d'Informatique de Mahdia. I'm passionate about building intelligent end-to-end systems — from training deep learning models and building RAG pipelines with LLMs, to designing full-stack APIs and mobile apps. My final-year project, SmartFocus, combines a Raspberry Pi 5, computer vision, and an AI-powered pedagogical assistant into a real product. I'm based in Tunis, Tunisia, and actively looking for opportunities in AI and software development.",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Dart", "JavaScript", "Java", "C", "VHDL", "HTML/CSS"],
  },
  {
    category: "Web & Mobile",
    items: ["React", "Next.js", "FastAPI", "Flask", "Flutter", "Node.js", "Express.js", "Bootstrap"],
  },
  {
    category: "AI & Computer Vision",
    items: ["YOLOv8", "OpenCV", "MediaPipe", "EasyOCR", "Deep Learning", "LangChain", "RAG", "Whisper STT"],
  },
  {
    category: "Databases & Tools",
    items: ["PostgreSQL", "ChromaDB", "SQLAlchemy", "Git", "GitHub", "VS Code", "Scrum/Agile", "UML"],
  },
  {
    category: "LLM & Agents",
    items: ["Groq (Llama 3.3 70B)", "Sentence Transformers", "Piper TTS", "OpenWakeWord", "Groq API"],
  },
  {
    category: "IoT & Embedded",
    items: ["Raspberry Pi 5", "ESP32-CAM", "Proteus", "VHDL", "Logic Circuits"],
  },
  {
    category: "Security",
    items: ["JWT", "bcrypt", "Google OAuth 2.0"],
  },
  {
    category: "Electronics",
    items: ["Circuit Design", "VHDL", "Computer Architecture", "Proteus Simulation"],
  },
];

export const experience = [
  {
    title: "Final Year Project: SmartFocus",
    company: "APII Mahdia Business Incubator",
    period: "4 months · 2026",
    description:
      "IoT/AI real-time concentration monitoring system built on Raspberry Pi 5 with a FastAPI backend and Flutter mobile app.",
    highlights: [
      "Computer vision pipeline (OpenCV + MediaPipe + YOLOv8) for fatigue, posture, and distraction detection",
      "Dynamic concentration score using EMA smoothing — multi-criteria weighted formula",
      "RAG pedagogical assistant: PDF chatbot (ChromaDB + Sentence Transformers + Groq Llama 3.3 70B), auto quiz generation, spaced-repetition flashcards (SM-2 algorithm)",
      "Intelligent adaptive scheduler and embedded voice assistant (OpenWakeWord + Whisper STT + Piper TTS)",
      "Auth: JWT + bcrypt + Google OAuth 2.0",
    ],
    tech: ["Python", "Dart/Flutter", "FastAPI", "OpenCV", "MediaPipe", "YOLOv8", "LangChain", "ChromaDB", "PostgreSQL", "Groq API", "Raspberry Pi 5"],
  },
  {
    title: "Internship: License Plate Recognition",
    company: "Tunisie Autoroutes",
    period: "2 months · Summer 2025",
    description:
      "Built a complete Tunisian license plate detection and recognition system using deep learning.",
    highlights: [
      "Detection and recognition pipeline using YOLOv8 + EasyOCR with real-time image processing",
      "Web interface (React + FastAPI) for detection management, history, and documented REST APIs",
    ],
    tech: ["Python", "YOLOv8", "EasyOCR", "OpenCV", "FastAPI", "React", "PostgreSQL"],
  },
];

export const projects = [
  {
    title: "SmartFocus",
    description:
      "AI-powered real-time concentration monitoring system. Raspberry Pi 5 + computer vision pipeline detects fatigue, posture, and distractions. Includes a RAG PDF chatbot, auto quiz generation, spaced-repetition flashcards (SM-2), and an embedded voice assistant.",
    tech: ["Python", "Flutter", "FastAPI", "YOLOv8", "LangChain", "ChromaDB", "Raspberry Pi 5"],
    github: "https://github.com/Jkacem",
    featured: true,
  },
  {
    title: "License Plate Recognition",
    description:
      "End-to-end Tunisian license plate detection using YOLOv8 + EasyOCR. Real-time processing pipeline with a React + FastAPI web dashboard for history and management.",
    tech: ["Python", "YOLOv8", "EasyOCR", "FastAPI", "React", "PostgreSQL"],
    github: "https://github.com/Jkacem",
    featured: true,
  },
  {
    title: "SPARK — Intelligent Parking",
    description:
      "Automatic vehicle recognition and access control via ESP32-CAM + YOLOv8. React dashboard for real-time visualization and entry/exit history.",
    tech: ["ESP32-CAM", "FastAPI", "React", "YOLOv8", "Python"],
    github: "https://github.com/Jkacem",
    featured: false,
  },
  {
    title: "Food Detection & Calorie Estimation",
    description:
      "Industry 4.0 project: YOLOv8 segmentation for food detection and automatic calorie calculation. Hardware simulation with Proteus + Raspberry Pi 3.",
    tech: ["Python", "YOLOv8", "OpenCV", "Raspberry Pi 3", "Proteus"],
    github: "https://github.com/Jkacem",
    featured: false,
  },
  {
    title: "Business Incubator Management App",
    description:
      "Full-stack web app for managing startups, room reservations, internal messaging, and documents in a business incubator.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "Flask"],
    github: "https://github.com/Jkacem",
    featured: false,
  },
];

export const education = [
  {
    degree: "Bachelor in Computer Systems Engineering",
    specialty: "Embedded Systems & Internet of Things",
    school: "Institut Supérieur d'Informatique de Mahdia",
    period: "Sept 2023 – June 2026",
    badge: "Top of Class",
  },
  {
    degree: "Baccalauréat in Mathematics",
    specialty: "",
    school: "Lycée Mourouj 1",
    period: "Sept 2020 – May 2023",
    badge: "",
  },
];

export const certifications = [
  {
    name: "Python for Data Science, AI & Development",
    issuer: "Coursera / IBM",
    year: "2024",
    url: "https://www.coursera.org/account/accomplishments/verify/RWHM24STLQ54",
  },
  {
    name: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    year: "2025",
    url: "https://learn.nvidia.com/certificates?id=JqL_vqXZTWmghW2bg4ztMw#",
  },
  {
    name: "The Complete Web Development Bootcamp",
    issuer: "Udemy",
    year: "In progress",
    url: "https://www.udemy.com/course/the-complete-web-development-bootcamp/",
  },
];

export const languages = [
  { lang: "Arabic", level: "Native" },
  { lang: "French", level: "C1" },
  { lang: "English", level: "B2" },
];
