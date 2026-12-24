export type ProjectVisualId =
  | "deepasana"
  | "adas-module"
  | "lifetrack"
  | "ml-comparison";

export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  visualId: ProjectVisualId;
  category: string;
  title: string;
  subtitle: string;
  overview: string;
  highlights: string[];
  stack: string[];
  /** Leave empty until a real repository URL exists. Buttons hide when empty. */
  githubUrl: string;
  /** Leave empty until a live deployment URL exists. Buttons hide when empty. */
  liveUrl: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  workMode?: string;
  narrative: string;
  tools: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
}

export interface CredentialItem {
  id: string;
  label: string;
  detail: string;
  year?: string;
}

export interface SkillGroupItem {
  id: string;
  category: string;
  skills: string[];
}

export interface WorkPrincipleItem {
  index: string;
  title: string;
  description: string;
}

export const siteContent = {
  /** Toggle visibility of optional UI badges without touching components. */
  features: {
    showAvailabilityBadge: true,
  },

  /** Replace with your live domain after deploying. */
  siteUrl: "https://your-domain.example.com",

  profile: {
    name: "Charul Giri",
    displayName: "CHARUL GIRI",
    logo: "CG",
    title: "AI & Machine Learning Engineer | Data Science Graduate",
    shortRole: "AI & ML Engineer",
    location: "India",
    availabilityLabel: "Open to Opportunities",
    heroHeadline: "Building intelligent systems. Turning ideas into reality.",
    heroIntro:
      "I'm an AI & Data Science graduate passionate about machine learning, computer vision, and building intelligent applications that solve practical problems.",
    resumePath: "/Charul_Resume.pdf",
    resumeDownloadName: "Charul_Giri_Resume.pdf",
  },

  nav: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] satisfies NavLink[],

  about: {
    eyebrow: "About",
    heading: "Early-career engineer grounded in data and real builds.",
    paragraphs: [
      "I am pursuing a Bachelor of Engineering in Artificial Intelligence and Data Science (Lateral admission, 2023–2026) at MBM University, Jodhpur, building on a 3-year Polytechnic Diploma in Electrical Engineering from GPC, Bikaner (2020–2023).",
      "Through internships at Tecore labs and Octanet Services Pvt. Ltd., I've worked across ETL pipelines, exploratory data analysis, dashboard reporting, and responsive web development — learning how clean data preparation and thoughtful engineering work together.",
      "Across my projects, I focus on computer vision and practical AI systems, from CNN-RNN video pose classification and YOLOv5 object detection to an offline, privacy-first personal productivity assistant.",
    ],
    focusAreas: [
      {
        label: "Areas of Interest",
        value: "Data Science, AI, ML, IoT",
      },
      {
        label: "Education",
        value: "B.E. in AI & Data Science — MBM University, Jodhpur (2023–2026)",
      },
      {
        label: "Recent Internship",
        value: "Data Analyst & Application Developer — Tecore labs",
      },
      {
        label: "Base",
        value: "India",
      },
    ],
  },

  projectsSection: {
    eyebrow: "Selected Projects",
    heading: "Selected work, indexed.",
    intro:
      "Hover or select a row to inspect its architecture sketch and project notes.",
  },

  projects: [
    {
      id: "deepasana",
      index: "01",
      visualId: "deepasana",
      category: "Computer Vision · Deep Learning",
      title: "Deep Asana",
      subtitle: "A CNN RNN Based Yoga Pose Classifier",
      overview:
        "A deep learning-based system trained on full HD yoga videos to classify dynamic yoga poses from video sequences.",
      highlights: [
        "Trained on a dataset of full HD yoga videos, where each video represents a specific asana.",
        "Extracts frames and feeds them through a CNN for spatial feature extraction.",
        "Sequences frame-wise features into an RNN to model temporal dependencies, motion, and posture transitions over time.",
      ],
      stack: ["CNN", "RNN", "Deep Learning", "Video Classification"],
      githubUrl: "https://github.com/charul-giri/DeepAsana-A-CNN-RNN-Based-Yoga-Pose-Classifier", // [PASTE GITHUB URL] — resume labels "(GitHub)" without visible URL text
      liveUrl: "",
    },
    {
      id: "adas-module",
      index: "02",
      visualId: "adas-module",
      category: "Computer Vision · Object Detection",
      title: "ADAS Module",
      subtitle: "Real-time Advanced Driver Assistance System",
      overview:
        "A real-time Advanced Driver Assistance System integrating YOLOv5 object detection, custom dataset training, and AI optimization.",
      highlights: [
        "Developed a real-time Advanced Driver Assistance System (ADAS) with integrated object detection and AI optimization.",
        "Integrated YOLOv5 for object detection across driving scenes.",
        "Trained a custom ADAS dataset using Roboflow to improve detection accuracy.",
        "Conducted exploratory data analysis (EDA) to strengthen feature engineering and model performance.",
      ],
      stack: ["YOLOv5", "Roboflow", "EDA", "Object Detection"],
      githubUrl: "", // [PASTE GITHUB URL]
      liveUrl: "",
    },
    {
      id: "lifetrack",
      index: "03",
      visualId: "lifetrack",
      category: "Offline AI · Productivity",
      title: "Life Track",
      subtitle: "AI-Powered Personal Productivity and Commitment Assistant",
      overview:
        "An offline, privacy-first AI assistant designed to manage daily tasks via voice input, adaptive scheduling, and encrypted local storage.",
      highlights: [
        "Built an offline AI assistant using Flask, NLP, and Whisper for voice-driven task management and adaptive scheduling.",
        "Implemented transformer-based task categorization, a Flask dashboard for productivity analytics, and encrypted local storage.",
        "Designed a privacy-first architecture ensuring complete on-device AI processing and future IoT integration (ESP32).",
      ],
      stack: ["Flask", "NLP", "Whisper", "Transformers", "ESP32 (planned)"],
      githubUrl: "https://github.com/charul-giri/life-track",
      liveUrl: "",
    },
    {
      id: "ml-model-comparison",
      index: "04",
      visualId: "ml-comparison",
      category: "Experimental Study · Classical ML",
      title: "ML Model Comparison",
      subtitle: "Classification & Evaluation Dashboard",
      overview:
        "An experimental dashboard workflow covering dataset preprocessing, classical classification algorithms, and structured side-by-side performance evaluation.",
      highlights: [
        "Followed a consistent dataset preprocessing and model training pipeline across five classification algorithms.",
        "Compared Logistic Regression, Naive Bayes, KNN, SVM, and Decision Trees side by side.",
        "Evaluated model behavior using Accuracy, F1-score, and ROC-AUC metrics.",
      ],
      stack: [
        "Python",
        "scikit-learn",
        "Logistic Regression",
        "Naive Bayes",
        "KNN",
        "SVM",
        "Decision Trees",
      ],
      githubUrl: "https://github.com/charul-giri/ml-dashboard", // [PASTE GITHUB URL]
      liveUrl: "https://ml-dashboard-jfbfeuzucx5uamnyrbjosd.streamlit.app/",
    },
  ] satisfies ProjectItem[],

  experienceSection: {
    eyebrow: "Background",
    heading: "Internship History & Education.",

  },

  /** Ordered newest first, strictly matching facts & dates in public/resume.pdf. */
  experience: [
    {
      id: "tecore-labs",
      company: "Tecore labs",
      role: "Data Analyst & Application Developer",
      period: "Jul 2025 – Aug 2025",
      narrative:
        "I designed ETL pipelines that cleaned and structured over 150,000 records, cutting preprocessing time by 35%. I also ran exploratory data analysis and visualized key trends in Matplotlib and Seaborn before presenting findings to my project mentor through Tableau and Excel dashboards. The role showed me how much careful data preparation shapes clear analysis and useful reporting.",
      tools: ["ETL", "EDA", "Matplotlib", "Seaborn", "Tableau", "Excel"],
    },
    {
      id: "octanet-services",
      company: "Octanet Services Pvt. Ltd.",
      role: "Web Development Intern",
      workMode: "Remote",
      period: "May 2024 - Jul 2024",
      narrative:
        "I built responsive web applications with HTML, CSS, and JavaScript, including a functional watch shop landing page focused on clean UI/UX. Working alongside senior engineers, I helped improve page load speed by 20% and achieve full mobile responsiveness. Along the way, I strengthened my workflow with Git version control and modern front-end toolchains.",
      tools: ["HTML", "CSS", "JavaScript", "Git"],
    },
  ] satisfies ExperienceItem[],

  /** Short general principles on approaching machine learning work. */
  howIWork: {
    label: "How I work",
    principles: [
      {
        index: "01",
        title: "Start with clean data",
        description:
          "Thoughtful preprocessing, structure, and exploratory analysis matter before choosing a model.",
      },
      {
        index: "02",
        title: "Frame the problem clearly",
        description:
          "Understand what needs to be predicted or automated before adding architectural complexity.",
      },
      {
        index: "03",
        title: "Build for practical use",
        description:
          "Focus on clear workflows, maintainable code, and privacy-aware systems over unnecessary complexity.",
      },
    ] satisfies WorkPrincipleItem[],
  },

  currently: [
    {
      label: "Learning",
      value: "Deep learning, LLM applications and RAG",
    },
    {
      label: "Exploring",
      value: "Deploying and evaluating ML models",
    },
    {
      label: "Looking for",
      value: "Entry-level AI/ML, data and Python roles",
    },
  ],

  /** Education strictly from public/resume.pdf (CGPA intentionally excluded). */
  education: [
    {
      id: "mbm-university",
      degree: "Bachelor of Engineering",
      field: "Artificial Intelligence and Data Science",
      note: "Lateral admission",
      institution: "MBM University",
      location: "Jodhpur, Rajasthan, India",
      period: "2023-2026",
    },
    {
      id: "gpc-bikaner",
      degree: "3-Year Polytechnic Diploma",
      field: "Electrical Engineering",
      institution: "GPC",
      location: "Bikaner, Rajasthan, India",
      period: "2020-2023",
    },
  ] satisfies EducationItem[],

  /** Courses and Achievements strictly from public/resume.pdf. */
  credentials: [
    {
      id: "ml-codebasics",
      label: "Machine Learning",
      detail: "Code basics",
      year: "2024",
    },
    {
      id: "python-cwh",
      label: "Python",
      detail: "CodeWithHarry",
      year: "2023",
    },
    {
      id: "encarta-sponsorship",
      label: "Sponsorship Team Member",
      detail:
        "Encarta V'24, MBM University — Acquired sponsors (Burger Cop and others) for the tech fest.",
    },
  ] satisfies CredentialItem[],

  skillsSection: {
    eyebrow: "Skills",
    heading: "Skills, frameworks, and tools",
    intro:
      "Grouped by focus area — no proficiency bars or percentages.",
  },

  /** Strictly extracted from the Skills section of public/resume.pdf. */
  skillGroups: [
    {
      id: "programming-languages",
      category: "Programming Languages",
      skills: ["Python", "SQL", "C", "C++", "Arduino"],
    },
    {
      id: "data-analysis",
      category: "Data Analysis",
      skills: [
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Microsoft Power BI",
        "scikit-learn",
      ],
    },
    {
      id: "cv-cloud-frameworks",
      category: "Computer Vision, Cloud & Frameworks",
      skills: ["OpenCV", "YOLO", "AWS", "TensorFlow", "PyTorch"],
    },
    {
      id: "web-databases",
      category: "Web Development & Databases",
      skills: ["HTML", "CSS", "JavaScript", "MySQL"],
    },
    {
      id: "tools-os",
      category: "Tools & OS",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Google Colab",
        "Linux",
        "Virtual Machines",
        "Docker",
        "Vercel",
        "MLOps",
      ],
    },
    {
      id: "areas-of-interest",
      category: "Areas of Interest",
      skills: ["Data Science", "AI", "ML", "IoT"],
    },
    {
      id: "soft-skills",
      category: "Soft Skills",
      skills: ["Problem-Solving", "Communication", "Team Collaboration"],
    },
  ] satisfies SkillGroupItem[],

  contact: {
    eyebrow: "Contact",
    heading: "Have an interesting opportunity? Let's build something meaningful.",
    description:
      "I'm open to entry-level roles in AI/ML, Python development, and data engineering. Send a note directly or reach out through the channels beside the form.",
    formHeading: "Send me a message",
    email: "charulgiri28@gmail.com",
    /** Mobile from resume: +91 7849919547 (kept off public page by default for privacy) */
    linkedinUrl: "https://www.linkedin.com/in/charul-giri-8652482a4/", // [YOUR LINKEDIN URL] — resume hyperlink target not readable in OCR
    githubUrl: "https://github.com/charul-giri",
    location: "India",
  },
} as const;

const PLACEHOLDER_PATTERNS = [
  "example.com",
  "your-domain",
  "your-linkedin",
  "your-github",
  "your-username",
  "your.email",
  "paste ",
  "todo",
  "placeholder",
  "replace-me",
];

function containsPlaceholderToken(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return PLACEHOLDER_PATTERNS.some((pattern) => normalized.includes(pattern));
}

export function isRealUrl(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "#" || containsPlaceholderToken(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isRealEmail(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || containsPlaceholderToken(trimmed)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/** Collects every unfilled placeholder field so dev mode can flag them clearly. */
export function getUnfilledPlaceholders(): { field: string; value: string }[] {
  const missing: { field: string; value: string }[] = [];

  if (!isRealUrl(siteContent.siteUrl)) {
    missing.push({ field: "siteUrl", value: siteContent.siteUrl });
  }
  if (!isRealEmail(siteContent.contact.email)) {
    missing.push({ field: "contact.email", value: siteContent.contact.email });
  }
  if (!isRealUrl(siteContent.contact.linkedinUrl)) {
    missing.push({
      field: "contact.linkedinUrl",
      value: siteContent.contact.linkedinUrl,
    });
  }
  if (!isRealUrl(siteContent.contact.githubUrl)) {
    missing.push({
      field: "contact.githubUrl",
      value: siteContent.contact.githubUrl,
    });
  }

  for (const project of siteContent.projects) {
    if (!isRealUrl(project.githubUrl)) {
      missing.push({
        field: `projects[${project.id}].githubUrl`,
        value: project.githubUrl || "(empty)",
      });
    }
    if (!isRealUrl(project.liveUrl)) {
      missing.push({
        field: `projects[${project.id}].liveUrl`,
        value: project.liveUrl || "(optional / empty)",
      });
    }
  }

  return missing;
}
