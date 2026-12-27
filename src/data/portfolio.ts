export type ProjectCategory = "All" | "Web" | "AI & Mobile" | "IoT & Hardware";

export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
  fit?: "cover" | "contain";
}

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  role: string;
  summary: string;
  metrics: string;
  details: string[];
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  images: ProjectImage[];
}

export const SITE_CONFIG = {
  name: "M. Zainul Arifin",
  monogram: "MA.",
  subtitle: "Full-Stack | Web & AI | Systems",
  role: "Full-Stack Web Developer",
  location: "Sidoarjo, East Java, Indonesia",
  heroDesc:
    "A final-semester Telecommunication Engineering student at PENS (D3 Cum Laude) building responsive web apps, REST APIs, and applied AI systems. Welcome to my portfolio.",
  email: "mzarifin711@gmail.com",
  github: "https://github.com/Sunyss5",
  linkedin: "https://linkedin.com/in/mzarifin",
  cvPath: "/CV_ATS_M_Zainul_Arifin.pdf",
  portraitCasual: "/images/avatar-casual.png",
  cvUpdated: "December 2026",
};

export const PROJECTS: Project[] = [
  {
    id: "smarttrafficwatch",
    title: "SmartTrafficWatch",
    category: "AI & Mobile",
    period: "Jan – Dec 2026",
    role: "Final Project · 1st Author, ICOSNIKOM 2026",
    summary:
      "End-to-end traffic congestion prediction system forecasting vehicle volume 15 minutes ahead in Keputih, Surabaya using Stacked LSTM, PostgreSQL, Laravel 12 REST API on Raspberry Pi 4B, and Flutter.",
    metrics: "R² 0.9503 · 96% MKJI 1997 accuracy · +15 min horizon",
    details: [
      "Trained and tuned a 2-layer Stacked LSTM (64+64 units, Dropout 0.1, Nadam) across 320 KerasTuner trials.",
      "Applied dynamic MKJI 1997 thresholds (<60 smooth, 60–90 dense, >90 congested per 5 minutes).",
      "Deployed PostgreSQL, Python inference, AR(1) simulator, and Laravel 12 API (8 endpoints) as 24/7 systemd services on Raspberry Pi 4B over Tailscale VPN.",
      "Built an offline-first Flutter MVVM app with fl_chart trends, SQLite cache, local alerts, and a 10× latency benchmark.",
    ],
    tags: ["Python", "LSTM", "Laravel 12", "Flutter", "PostgreSQL"],
    images: [
      {
        src: "/images/stw-dashboard.jpg",
        alt: "SmartTrafficWatch mobile dashboard showing current and +15 minute predicted status",
        label: "Dashboard",
        fit: "contain",
      },
      {
        src: "/images/stw-chart.jpg",
        alt: "SmartTrafficWatch actual vs predicted trend chart",
        label: "Chart",
        fit: "contain",
      },
      {
        src: "/images/stw-architecture.jpg",
        alt: "SmartTrafficWatch end-to-end system architecture diagram",
        label: "Architecture",
        fit: "contain",
      },
    ],
  },
  {
    id: "videobelajar",
    title: "VideoBelajar",
    category: "Web",
    period: "Oct – Dec 2026",
    role: "Harisenin.com Bootcamp Project",
    summary:
      "Responsive online course SPA built from Figma desktop and mobile designs with category tabs, live search, auth pages, and full CRUD powered by MockAPI, Axios interceptors, and Redux Toolkit.",
    metrics: "React 19 · Redux Toolkit · MockAPI CRUD · Vercel Live",
    details: [
      "Implemented responsive desktop (1440px) and mobile (360px) layouts with modular CSS3 and zero horizontal overflow.",
      "Centralized async state with Redux Toolkit (createAsyncThunk, createSlice) and an Axios instance with interceptors.",
      "Wrapped Redux hooks in a custom useCourses hook to eliminate prop drilling across Home and Course components.",
      "Configured SPA rewrite rules on Vercel for /login and /register routes with 0 lint and build errors.",
    ],
    tags: ["React 19", "Redux Toolkit", "Axios", "CSS3", "Vercel"],
    liveUrl: "https://website-videobelajar-redux.vercel.app/",
    repoUrl: "https://github.com/Sunyss5/website_videobelajar_redux",
    images: [
      {
        src: "/images/videobelajar-real.png",
        alt: "VideoBelajar home page with hero banner and course tabs",
        label: "Home",
        fit: "cover",
      },
      {
        src: "/images/videobelajar-catalog.png",
        alt: "VideoBelajar course catalog cards with CRUD actions",
        label: "Catalog",
        fit: "cover",
      },
    ],
  },
  {
    id: "todolist",
    title: "Employee To-Do List",
    category: "Web",
    period: "Oct – Nov 2026",
    role: "Harisenin.com Mission 4",
    summary:
      "Mobile-first task tracker built with semantic HTML5, responsive CSS3 Grid, and Vanilla JavaScript featuring priority badges, timezone-safe overdue detection, filter tabs, and localStorage.",
    metrics: "State-driven UI · 4 filter views · Zero frameworks",
    details: [
      "Dynamic grouping into To Do, Overdue, and Done from a single source-of-truth array.",
      "Used local YYYY-MM-DD formatting to prevent UTC timezone drift on overdue detection.",
      "Added live remaining-task counter, Enter-to-submit handling, and Clear All Done control.",
    ],
    tags: ["HTML5", "CSS3 Grid", "Vanilla JS", "localStorage"],
    repoUrl: "https://github.com/Sunyss5/todolist",
    images: [
      {
        src: "/images/todolist-real.png",
        alt: "Employee To-Do List web application screenshot",
        label: "App",
        fit: "contain",
      },
    ],
  },
  {
    id: "smart-pju-pengmas",
    title: "Smart PJU & Air Quality Monitor",
    category: "IoT & Hardware",
    period: "May – Dec 2024",
    role: "PENS Community Service · Air Quality Sensor Team",
    summary:
      "Multidisciplinary Keputih Smart City community service across 6 PENS departments deploying solar-powered Smart PJU and real-time environmental monitoring at two public sites. Focused on testing, calibrating, installing, and maintaining the 7-parameter air quality sensor.",
    metrics: "7 Air Parameters · 2 Keputih Sites · Live Web Dashboard",
    details: [
      "Tested and calibrated a multi-in-one gas and air quality sensor covering CO2, O2, O3, NO2, SO2, PM2.5, and PM10.",
      "Installed and maintained solar-powered Smart PJU poles at Simpang 5 Jl. Keputih and in front of the Keputih Village Office.",
      "Validated real-time environmental telemetry streaming to the public dashboard (desabinaan.pens.ac.id/dashboard).",
    ],
    tags: ["IoT", "Air Quality Sensors", "Calibration", "Smart PJU", "Solar Power"],
    liveUrl: "https://desabinaan.pens.ac.id/dashboard",
    images: [
      {
        src: "/images/pengmas-dashboard.jpg",
        alt: "Smart PJU live air quality dashboard showing CO2, O2, O3, NO2, SO2, PM2.5, and PM10 readings",
        label: "Dashboard",
        fit: "contain",
      },
      {
        src: "/images/pengmas-3d.jpg",
        alt: "3D design of solar-powered Smart PJU poles and mounted environmental sensors",
        label: "3D Design",
        fit: "contain",
      },
    ],
  },
];

export const OTHER_PROJECTS = [
  {
    year: "2023 – 2024",
    title: "Room Monitoring & Genset Fuel Alarm (IoT)",
    desc: "Room temperature/humidity monitor (DHT11/DHT22) and diesel genset fuel-level early warning alarm built in C/C++ and Arduino IDE.",
  },
  {
    year: "2024 – 2025",
    title: "FTTH Route Design & Vivaldi Microstrip Antenna",
    desc: "Fiber-to-the-home route planning in AutoCAD and a Vivaldi microstrip antenna for RF energy harvesting (D3 Final Project, Grade A-).",
  },
];

export const ABOUT_JOURNEY = [
  "I'm a final-semester Telecommunication Engineering student at Politeknik Elektronika Negeri Surabaya (PENS) who enjoys turning complex ideas into clean, working software. After graduating from D3 Cum Laude (3.67/4.00) and interning in broadcast network maintenance at TRANS TV, I decided to double down on full-stack web development through Harisenin.com Bootcamp.",
  "Right now I spend most of my time shipping React, Next.js, and Node.js projects while polishing SmartTrafficWatch—my final-year AI traffic forecasting system running 24/7 on a Raspberry Pi 4B. I'm open to junior Full-Stack Web Developer roles in East Java, across Java, or remote teams.",
];

export const EXPERIENCES = [
  {
    year: "Sep 2026 – Present",
    title: "Full-Stack Web Developer Trainee",
    org: "Harisenin.com (Batch 21) · Jakarta, Indonesia (Remote)",
    desc: "Mission 1–3 scores: 100, 98, 95. Completed React, Redux Toolkit, and REST API integration; currently strengthening Node.js, Express, and Next.js.",
  },
  {
    year: "Jul – Nov 2024",
    title: "Maintenance Staff (Intern)",
    org: "PT. Televisi Transformasi Indonesia (TRANS TV) · Surabaya, Indonesia",
    desc: "Assisted with broadcast network infrastructure installation, hardware reliability checks, and troubleshooting (20 credits, Grade A).",
  },
];

export const EDUCATIONS = [
  {
    year: "Aug 2025 – Jan 2027",
    title: "Applied Bachelor (D4) in Telecommunication Engineering",
    org: "Politeknik Elektronika Negeri Surabaya (PENS)",
    desc: "Final semester (Yudisium Jan 2027, Wisuda Apr 2027). Final Project: SmartTrafficWatch (LSTM + Laravel 12 + Flutter).",
  },
  {
    year: "Aug 2022 – Jul 2025",
    title: "Diploma III (A.Md.T.) in Telecommunication Engineering",
    org: "Politeknik Elektronika Negeri Surabaya (PENS)",
    desc: "GPA 3.67 / 4.00 (Cum Laude). Coursework: Programming, Network Programming, Data Communication, Computer Networks, Microcontroller.",
  },
  {
    year: "ICOSNIKOM 2026",
    title: "CCTV-Based Traffic Congestion Prediction System Using Deep Learning",
    org: "IEEE Format Conference Paper · 1st Author",
    desc: "M. Zainul Arifin, Norma Ningsih, Nanang Syahroni — end-to-end Keputih traffic forecasting pipeline with YOLO, LSTM, Laravel, and Flutter.",
  },
];

export const SKILL_GROUPS = [
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "TypeScript", "React 19", "Next.js", "Redux Toolkit", "Vite"],
  },
  {
    label: "Backend",
    items: ["Laravel 12", "PHP", "Node.js", "Express 5", "Sequelize ORM", "REST API", "Axios", "Postman"],
  },
  {
    label: "Mobile & ML",
    items: ["Flutter", "Dart (MVVM)", "Python", "TensorFlow / Keras", "Stacked LSTM", "Scikit-learn", "Pandas"],
  },
  {
    label: "Data & Infra",
    items: ["PostgreSQL", "MySQL", "SQLite", "Linux (Raspberry Pi)", "systemd", "Tailscale", "Git & GitHub", "Vercel"],
  },
];

export const CERTIFICATIONS = [
  {
    year: "Nov 2024 – 2027",
    title: "Core Network Planner",
    org: "BNSP via LSP PENS · No.Reg.TIK.186.00651.2024",
  },
  {
    year: "Mar 2025 – 2027",
    title: "PENS English Proficiency Test (PEPT)",
    org: "PLCC PENS · Score 477 (L 540 · S 410 · R 480)",
  },
  {
    year: "Nov 2023",
    title: "HCIA-Datacom V1.0 Course Certificate",
    org: "Huawei Talent Online",
  },
  {
    year: "Jul – Nov 2024",
    title: "Industrial Internship Certificate",
    org: "TRANS TV Surabaya · GF.202/TRANS.SBY/KP-TX/2025",
  },
];

export const COMMUNITY_ITEMS = [
  "Expert Staff, KOMINFO Department — HIMA TELKOM PENS (2024 – 2025): digital information channels & event documentation.",
  "Head of Media & Information — DIRGANTARA PENS (2023 – 2024): led social media and digital content creation.",
  "Air Quality Sensor Team — Smart PJU Community Service (Pengmas PENS), Keputih, Surabaya (May – Dec 2024): sensor testing, calibration, field installation, and maintenance.",
];
