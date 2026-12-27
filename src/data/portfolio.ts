export type ProjectCategory = "All" | "Web / Full-Stack" | "AI & Mobile" | "Systems & IoT";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  role: string;
  location: string;
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  mockupType: "gallery" | "videobelajar" | "todolist" | "iot";
  gallery?: ProjectGalleryItem[];
}

export const SITE_CONFIG = {
  name: "M. Zainul Arifin",
  shortName: "mzarifin.",
  role: "Full-Stack Web Developer",
  tagline: "Building responsive web applications, resilient REST APIs, and intelligent end-to-end systems.",
  availability: "Open to Full-Stack Developer Roles · East Java / Remote",
  location: "Sidoarjo, East Java, Indonesia",
  email: "mzarifin711@gmail.com",
  phone: "(+62) 857-9127-7020",
  github: "https://github.com/Sunyss5",
  linkedin: "https://linkedin.com/in/mzarifin",
  cvPath: "/CV_ATS_M_Zainul_Arifin.pdf",
  portfolioUrl: "https://mzarifin.vercel.app",
};

export const HERO_STATS = [
  { value: "3.67", suffix: "/4.00", label: "D3 GPA · Cum Laude (PENS)" },
  { value: "96%", suffix: "", label: "MKJI 1997 LSTM Accuracy" },
  { value: "100 / 98 / 95", suffix: "", label: "Harisenin Mission 1–3" },
];

export const PROJECTS: Project[] = [
  {
    id: "smarttrafficwatch",
    title: "SmartTrafficWatch",
    subtitle: "Traffic Congestion Prediction System (AI + Backend + Edge + Mobile)",
    category: "AI & Mobile",
    period: "Jan 2026 – Dec 2026",
    role: "Full-Stack & AI Developer",
    location: "Surabaya, Indonesia",
    featured: true,
    summary:
      "End-to-end early warning system forecasting Keputih urban traffic volume 15 minutes ahead using a 4-feature Stacked LSTM model, Laravel 12 REST API, Raspberry Pi 4B Linux edge server, and offline-first Flutter mobile app.",
    problem:
      "Conventional CCTV monitoring is passive and reactive—road users only discover congestion after getting stuck in queues.",
    solution:
      "Built an automated pipeline transforming 4-class YOLO vehicle counts (motorcycle, car, truck, total) in PostgreSQL into 15-minute traffic forecasts via Stacked LSTM, served 24/7 over a Laravel 12 REST API on Raspberry Pi 4B to a cross-platform Flutter app.",
    highlights: [
      "Trained and tuned a 2-layer Stacked LSTM (64+64 units, Dropout 0.1, Nadam) across 320 KerasTuner trials (Manual, Grid, Random, Bayesian).",
      "Engineered dynamic MKJI 1997 classification thresholds (<60 Smooth, 60–90 Dense, >90 Congested vehicles per 5 minutes).",
      "Deployed PostgreSQL, Python inference engine, AR(1) simulator, and Laravel 12 API (8 JSON endpoints) as 24/7 systemd services on Raspberry Pi 4B.",
      "Built a Flutter MVVM + Repository app featuring fl_chart analytics, SQLite offline-first caching, local alerts, and a 10× latency benchmark.",
    ],
    metrics: [
      { label: "Model R² (4-Feature)", value: "0.9503" },
      { label: "MKJI Accuracy", value: "96%" },
      { label: "Forecast Horizon", value: "+15 min" },
      { label: "REST API Endpoints", value: "8 JSON" },
    ],
    tech: [
      "Python",
      "TensorFlow / Keras",
      "Laravel 12 (PHP)",
      "PostgreSQL",
      "Flutter (Dart)",
      "SQLite",
      "Raspberry Pi 4B",
      "Tailscale VPN",
    ],
    mockupType: "gallery",
    gallery: [
      {
        src: "/images/stw-architecture.jpg",
        alt: "SmartTrafficWatch end-to-end system architecture diagram",
        label: "Architecture",
      },
      {
        src: "/images/stw-dashboard.jpg",
        alt: "SmartTrafficWatch mobile dashboard comparing current vs 15-minute predicted traffic",
        label: "Dashboard UI",
      },
      {
        src: "/images/stw-chart.jpg",
        alt: "SmartTrafficWatch trend chart showing actual vs LSTM prediction and vehicle breakdown",
        label: "Trend Chart",
      },
    ],
  },
  {
    id: "videobelajar",
    title: "VideoBelajar",
    subtitle: "Responsive Online Learning Platform (React + Redux Toolkit + REST API)",
    category: "Web / Full-Stack",
    period: "Oct 2026 – Dec 2026",
    role: "Front-End Web Developer",
    location: "Sidoarjo, Indonesia",
    featured: true,
    summary:
      "Multi-iteration course catalog SPA built during Harisenin.com FSD Bootcamp from Figma desktop (1440px) & mobile (360px) designs—progressing from modular HTML/CSS to React 19, Axios interceptors, Redux Toolkit, and Vercel production.",
    problem:
      "Managing course catalog data across components caused prop drilling, inconsistent loading/error states, and brittle local-only state.",
    solution:
      "Centralized global state with Redux Toolkit (createAsyncThunk + createSlice), abstracted API calls through an Axios instance with interceptors and custom hooks, and deployed cleanly to Vercel with SPA routing.",
    highlights: [
      "Translated Figma designs into responsive Desktop & Mobile layouts with modular CSS3 and zero horizontal overflow.",
      "Implemented full CRUD operations (GET, POST, PUT, DELETE) connected to MockAPI with loading indicators and double-submit protection.",
      "Built a custom useCourses hook wrapping useSelector/useDispatch to eliminate prop drilling across Home and Course components.",
      "Added category tabs, real-time search filtering, profile dropdown menu, and Auth pages (/login, /register) with SPA rewrite rules.",
    ],
    metrics: [
      { label: "State Engine", value: "Redux Toolkit" },
      { label: "CRUD Integration", value: "MockAPI REST" },
      { label: "Lint & Build Errors", value: "0" },
      { label: "Hosting", value: "Vercel Live" },
    ],
    tech: [
      "React 19",
      "Vite 8",
      "React Router",
      "Redux Toolkit",
      "Axios",
      "Custom Hooks",
      "CSS3 (Modular)",
      "Vercel",
    ],
    liveUrl: "https://website-videobelajar-redux.vercel.app/",
    repoUrl: "https://github.com/Sunyss5/website_videobelajar_redux",
    mockupType: "videobelajar",
  },
  {
    id: "todolist",
    title: "Employee To-Do List",
    subtitle: "Mobile-First Task Management Web App (Vanilla JS + State-Driven UI)",
    category: "Web / Full-Stack",
    period: "Oct 2026 – Nov 2026",
    role: "Front-End Web Developer",
    location: "Sidoarjo, Indonesia",
    featured: true,
    summary:
      "Lightweight mobile-first task tracker built with semantic HTML5, responsive CSS3 Grid (Nordic Teal & Slate theme), and Vanilla JavaScript featuring automatic overdue detection and persistent localStorage.",
    problem:
      "Daily employee tasks often slip past deadlines without clear grouping, priority visual cues, or reliable client-side persistence.",
    solution:
      "Engineered a single-source-of-truth state array that dynamically categorizes tasks into To Do, Overdue, and Done using timezone-safe local ISO dates, priority badges, and instant localStorage synchronization.",
    highlights: [
      "Built responsive layout scaling from single-column mobile to 2-column CSS Grid (5fr / 7fr) on desktop.",
      "Avoided UTC date drift by constructing local YYYY-MM-DD strings for accurate Overdue badge detection.",
      "Implemented 4 interactive filter tabs (All, To Do, Done, Overdue), remaining-task counter, Enter-to-submit, and Clear All Done.",
    ],
    metrics: [
      { label: "Architecture", value: "State-Driven" },
      { label: "Persistence", value: "localStorage" },
      { label: "Filter Tabs", value: "4 Views" },
      { label: "Design System", value: "Mobile-First" },
    ],
    tech: ["HTML5", "CSS3 Grid", "Vanilla JavaScript", "DOM API", "localStorage"],
    repoUrl: "https://github.com/Sunyss5/todolist",
    mockupType: "todolist",
  },
  {
    id: "iot-embedded",
    title: "IoT & Network Engineering Suite",
    subtitle: "Embedded Monitoring, Early Warning & FTTH Network Design",
    category: "Systems & IoT",
    period: "2023 – 2025",
    role: "Embedded & Network Student Engineer",
    location: "Surabaya, Indonesia",
    featured: false,
    summary:
      "Collection of practical hardware and network engineering projects completed at PENS, spanning microcontroller sensor monitoring, fuel-level early warning alarms, FTTH route planning, and RF antenna design.",
    problem:
      "Operational facilities require affordable real-time environmental monitoring and reliable fiber/RF network blueprints.",
    solution:
      "Developed C/C++ microcontroller systems with DHT11/DHT22 and air-quality sensors alongside FTTH routing plans and a Vivaldi microstrip antenna for RF Energy Harvesting (D3 Final Project).",
    highlights: [
      "Room Monitoring System: Periodic temperature & humidity tracking using DHT11/DHT22 sensors.",
      "Genset Fuel Level Alarm & Air Quality Monitor: Real-time sensor threshold alerts to prevent equipment failures.",
      "FTTH Network Route Design & Vivaldi Microstrip Antenna (RFEH — D3 Final Project, Grade A-).",
    ],
    metrics: [
      { label: "D3 Final Project", value: "Grade A-" },
      { label: "Certification", value: "BNSP" },
      { label: "Domain", value: "IoT / RF / FTTH" },
    ],
    tech: ["C/C++", "Arduino IDE", "DHT11 / DHT22", "FTTH Design", "AutoCAD", "CST Studio"],
    mockupType: "iot",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend Web",
    description: "Responsive interfaces, Figma-to-code precision, and modern React state architecture.",
    items: [
      "HTML5 (Semantic)",
      "CSS3 / Tailwind CSS",
      "JavaScript (ES6+)",
      "TypeScript",
      "React 19",
      "Next.js (App Router)",
      "Redux Toolkit",
      "Vite & React Router",
      "Axios Interceptors",
    ],
  },
  {
    title: "Backend & APIs",
    description: "Structured RESTful APIs, authentication flows, and clean MVC/layered backends.",
    items: [
      "Laravel 12 (PHP)",
      "Node.js",
      "Express 5",
      "Sequelize ORM",
      "REST API Design",
      "Postman",
      "MockAPI",
    ],
  },
  {
    title: "Mobile & AI / ML",
    description: "Cross-platform mobile engineering and time-series deep learning pipelines.",
    items: [
      "Flutter (Dart)",
      "MVVM + Repository",
      "fl_chart & SQLite",
      "Python",
      "TensorFlow / Keras",
      "Stacked LSTM",
      "Scikit-learn / Pandas",
      "KerasTuner",
    ],
  },
  {
    title: "Database, Edge & Tools",
    description: "Relational storage, 24/7 Linux deployment, version control, and networking.",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQLite (Offline-First)",
      "Git & GitHub",
      "Vercel Deployment",
      "Linux (Raspberry Pi)",
      "systemd & Tailscale",
      "DBeaver / VS Code",
      "FTTH & Datacom",
    ],
  },
];

export const EXPERIENCES = [
  {
    period: "Sep 2026 – Present",
    title: "Full-Stack Web Developer Trainee (Batch 21)",
    org: "Harisenin.com — Get a Job Program",
    location: "Jakarta, Indonesia (Remote)",
    type: "Bootcamp",
    points: [
      "Achieved scores of 100, 98, and 95 on Missions 1–3 covering web fundamentals, API contracts, and responsive Figma-to-code UI.",
      "Built and deployed VideoBelajar (React 19, Redux Toolkit, Axios REST CRUD) to Vercel while currently strengthening Node.js, Express, and Next.js.",
    ],
  },
  {
    period: "Jul 2024 – Nov 2024",
    title: "Maintenance Staff (Intern)",
    org: "PT. Televisi Transformasi Indonesia (TRANS TV)",
    location: "Surabaya, Indonesia",
    type: "Internship",
    points: [
      "Assisted in installing, configuring, and maintaining broadcast network infrastructure and transmission hardware.",
      "Performed systematic network troubleshooting, reliability checks, and transmission quality monitoring (20 credits, Grade A).",
    ],
  },
  {
    period: "Jan 2024 – Jan 2025",
    title: "Expert Staff, KOMINFO Department",
    org: "HIMA TELKOM PENS",
    location: "Surabaya, Indonesia",
    type: "Organization",
    points: [
      "Managed digital information channels, social media publications, and event documentation for the student association.",
    ],
  },
];

export const EDUCATIONS = [
  {
    period: "Aug 2025 – Jan 2027 (Expected)",
    degree: "Applied Bachelor (D4) — Telecommunication Engineering",
    school: "Politeknik Elektronika Negeri Surabaya (PENS)",
    location: "Surabaya, Indonesia",
    detail: "Final semester (Yudisium Jan 2027, Wisuda Apr 2027). Final Project: SmartTrafficWatch (LSTM + Laravel 12 + Flutter).",
  },
  {
    period: "Aug 2022 – Jul 2025",
    degree: "Diploma III (A.Md.T.) — Telecommunication Engineering",
    school: "Politeknik Elektronika Negeri Surabaya (PENS)",
    location: "Surabaya, Indonesia",
    detail: "GPA 3.67 / 4.00 — Cum Laude. Coursework: Programming, Network Programming, Data Communication, Computer Networks, Microcontroller.",
  },
];

export const PUBLICATION = {
  venue: "ICOSNIKOM 2026 (IEEE Format)",
  title:
    "Design and Implementation of a CCTV-Based Traffic Congestion Prediction System Using Deep Learning in the Keputih Area",
  authors: "M. Zainul Arifin (1st Author), Norma Ningsih, Nanang Syahroni",
  summary:
    "End-to-end urban traffic forecasting pipeline combining YOLO vehicle detection, Stacked LSTM (+15 min horizon), Laravel REST API, and Flutter mobile visualization.",
};

export const CERTIFICATIONS = [
  {
    title: "Core Network Planner",
    issuer: "BNSP via LSP PENS",
    date: "Nov 2024 – Nov 2027",
    credential: "No.Reg.TIK.186.00651.2024",
    accent: "National Competency",
  },
  {
    title: "PENS English Proficiency Test (PEPT)",
    issuer: "PLCC PENS",
    date: "Mar 2025 – Mar 2027",
    credential: "Score: 477 (L 540 · S 410 · R 480)",
    accent: "English Proficiency",
  },
  {
    title: "HCIA-Datacom V1.0 Course Certificate",
    issuer: "Huawei Talent Online",
    date: "Nov 2023",
    credential: "Passed Course Assessment",
    accent: "Networking",
  },
  {
    title: "Industrial Internship Completion",
    issuer: "PT. Televisi Transformasi Indonesia (TRANS TV)",
    date: "Jul 2024 – Nov 2024",
    credential: "GF.202/TRANS.SBY/KP-TX/2025",
    accent: "Transmission & Infra",
  },
];
