
export const profile = {
  name: "Renuka E",

  title: "Aspiring Software Engineer | Java Developer",

  location: "Thiruchengode, Namakkal, Tamil Nadu",

  email: "renukaeswaran18@gmail.com",

  phone: "+91 6374226658",

  github: "https://github.com/Renuka18-eswaran",

  githubLabel: "github.com/Renuka18-eswaran",

  linkedin:
    "https://linkedin.com/in/renuka-eswaran-723739322",

  linkedinLabel:
    "linkedin.com/in/renuka-eswaran-723739322",

  // HOME CONTENT
  homeIntro:
    "Code. Create. Innovate.",

  homeDescription:
    "Passionate about turning ideas into code and building meaningful software solutions. Exploring Java, Spring Boot, Python, and React.js to create practical applications, solve problems, and grow as a software developer.",

  // ABOUT CONTENT
  summary:
    "I'm Renuka E, an aspiring Software Engineer passionate about coding, problem-solving, and building technology-driven solutions. I enjoy transforming ideas into functional applications and exploring how software works behind the scenes. My journey involves learning programming concepts, experimenting with technologies, and developing practical projects. I believe every challenge is an opportunity to learn, improve, and grow. My goal is to become a skilled software developer and contribute to innovative projects that make a difference.",

  aboutHighlights: [
    {
      label: "Passion for Coding",
      detail:
        "Enjoy writing code, exploring programming concepts, and turning ideas into working applications.",
    },
    {
      label: "Building Solutions",
      detail:
        "Interested in developing practical applications and solving real-world problems through technology.",
    },
    {
      label: "Continuous Learning",
      detail:
        "Always curious to explore new technologies, tools, and development practices.",
    },
    {
      label: "Growing as a Developer",
      detail:
        "Improving technical knowledge, problem-solving abilities, and practical development skills.",
    },
  ],

  resumeFile: "/Renuka-Resume.pdf",

  photo: "/profile.jpg",
};

export const summaryHighlights = [
  {
    label: "Programming Languages",
    detail: "Java, Python and C",
  },
  {
    label: "Frameworks & Technologies",
    detail: "Spring Boot, RESTful APIs and React.js",
  },
  {
    label: "Technical Strengths",
    detail: "OOP, CRUD Operations and API Integration",
  },
];

/* =========================================================
   SKILLS
   ========================================================= */

export const skills = [
  {
    category: "Programming Languages",
    items: [
      "Java",
      "Python",
      "C",
    ],
  },

  {
    category: "Frameworks & Technologies",
    items: [
      "Spring Boot",
      "RESTful APIs",
      "React.js",
    ],
  },

  {
    category: "Tools",
    items: [
      "Git",
      "GitHub",
      "Eclipse IDE",
      "Visual Studio Code",
      "Postman",
      "PostgreSQL",
    ],
  },

  {
    category: "Technical Concepts",
    items: [
      "Object-Oriented Programming (OOP)",
      "CRUD Operations",
      "API Integration",
    ],
  },

  {
    category: "AI Technologies",
    items: [
      "Prompt Engineering",
      "Generative AI Tools",
    ],
  },

  {
    category: "Soft Skills",
    items: [
      "Self-Learning",
      "Problem-Solving",
      "Logical Thinking",
      "Adaptability",
      "Team Collaboration",
    ],
  },
];

/* =========================================================
   INTERNSHIP
   EXISTING CONTENT - UNCHANGED
   ========================================================= */

export const experience = [
  {
    role: "Java Developer Intern",
    company: "Infosys Springboard Virtual Internship",
    period: "Jul 2026 – Sep 2026",

    points: [
      "Developed backend modules and REST APIs using Java and Spring Boot for core platform features.",
      "Built and integrated React.js frontend components with the backend and PostgreSQL database.",
      "Collaborated with a cross-functional team following Agile development practices.",
    ],

    tech: [
      "Java",
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "Agile",
    ],
  },

  {
    role: "Python Developer Intern",
    company: "Codec Technologies Ltd",
    period: "Jun 2026 – Jul 2026",

    points: [
      "Developed and tested Python-based modules and scripts, applying object-oriented programming principles.",
      "Debugged and optimized code to improve functionality and reliability of assigned tasks.",
    ],

    tech: [
      "Python",
      "OOP",
      "Debugging",
    ],
  },
];

/* =========================================================
   PROJECTS
   EXISTING CONTENT - UNCHANGED
   ========================================================= */

export const projects = [
  {
    name: "FarmVerse — Precision Agriculture Management Platform",

    tagline:
      "Farm management, irrigation scheduling & inventory, end to end.",

    description:
      "Designed and developed backend REST APIs using Java and Spring Boot for farm management, irrigation scheduling, and inventory modules. Built React.js frontend components integrated with backend APIs and PostgreSQL for seamless data flow. Tested REST API endpoints using Postman to validate functionality before integration.",

    contributions: [
      "Designed and developed backend REST APIs (farm management, irrigation scheduling, inventory)",
      "Built React.js frontend components integrated with backend APIs and PostgreSQL",
      "Tested REST API endpoints using Postman before integration",
    ],

    tech: [
      "Java",
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "Postman",
    ],

    github:
      "https://github.com/Renuka18-eswaran/farmVerseApplication",

    image:
      "https://images.pexels.com/photos/2600222/pexels-photo-2600222.jpeg",
  },

  {
    name: "Offline AI Voice Translator",

    tagline:
      "Speech-to-speech translation that works without an internet connection.",

    description:
      "Built a Python application with a CustomTkinter GUI to translate speech offline across multiple languages. Implemented speech-to-text, translation, and text-to-speech pipelines using Whisper AI for real-time, offline processing. Designed local data handling using JSON/SQLite for offline storage and retrieval.",

    contributions: [
      "Built a Python application with a CustomTkinter GUI for offline speech translation",
      "Implemented speech-to-text, translation & text-to-speech pipelines using Whisper AI",
      "Designed local data handling using JSON/SQLite for offline storage and retrieval",
    ],

    tech: [
      "Python",
      "Whisper AI",
      "Speech Recognition",
      "Text-to-Speech",
      "CustomTkinter",
    ],

    github:
      "https://github.com/Renuka18-eswaran/offline_voiceTransalator",

    image:
      "https://media.istockphoto.com/id/1024463026/photo/smart-speaker-concept-ai-speaker-voice-recognition.jpg?b=1&s=612x612&w=0&k=20&c=IhvbNxutzC60-O0MnjHUrVNb6Y4TVGDf0SGmJkJrpgM=",
  },
];

/* =========================================================
   EDUCATION
   ========================================================= */

export const education = [
  {
    degree:
      "Bachelor of Engineering – Electronics and Communication Engineering",

    institution:
      "AVS Engineering College, Salem",

    period: "2023–2027",

    detail: "CGPA: 8.36 (up to VI Semester)",
  },

  {
    degree:
      "Higher Secondary Certificate (HSC)",

    institution:
      "Government Girls Higher Secondary School, Thiruchengode",

    period: "2022–2023",

    detail: "Percentage: 82%",
  },
];

/* =========================================================
   CERTIFICATIONS & TRAININGS
   ========================================================= */

export const certifications = [
  {
    name: "Java Programming",
    issuer: "New Leaf Ins Pvt Ltd",
  },

  {
    name: "Python Programming",
    issuer: "Infosys Springboard",
  },

  {
    name: "Generative AI Workshop",
    issuer: "Gen-AI Tech Networks",
  },

  {
    name: "UI Development Training",
    issuer: "ICT Academy",
  },

  {
    name:
      "Introduction to Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL (Elite, 73%)",
  },
];

/* =========================================================
   LANGUAGES
   ========================================================= */

export const languages = [
  "Tamil",
  "English",
];

/* =========================================================
   NAVIGATION
   ========================================================= */

export const navLinks = [
  {
    id: "home",
    label: "Home",
  },

  {
    id: "about",
    label: "About",
  },

  {
    id: "skills",
    label: "Skills",
  },

  {
    id: "experience",
    label: "Internship",
  },

  {
    id: "projects",
    label: "Projects",
  },

  {
    id: "education",
    label: "Education",
  },

  {
    id: "certifications",
    label: "Certifications",
  },

  {
    id: "contact",
    label: "Contact",
  },
];
