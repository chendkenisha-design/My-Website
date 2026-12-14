export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  organization: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: "weather-explorer" | "ai-music-recommender" | "gym-management";
  title: string;
  subtitle: string;
  category: string;
  stack: string[];
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  labTab: "weather" | "music" | "gym";
  livePath: string;
  repoUrl: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  badge: string;
}

export interface AchievementItem {
  title: string;
  detail: string;
  rank: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
  proficiency: number;
  summary: string;
}

export const PORTFOLIO_DATA = {
  name: "Nisha Nagendra Chendke",
  shortName: "Nisha Chendke",
  role: "AI & Data Science Undergraduate · Full-Stack Engineer",
  tagline:
    "Bridging machine learning, interactive BI analytics, and production full-stack web architectures.",
  email: "chendkenisha@gmail.com",
  phone: "+91-7709815711",
  linkedin: "https://www.linkedin.com/in/nisha-chendke-6674b5343",
  linkedinDisplay: "linkedin.com/in/nisha-chendke-6674b5343",
  github: "https://github.com/chendkenisha-design",
  githubDisplay: "github.com/chendkenisha-design",
  githubHandle: "chendkenisha-design",
  objective:
    "Motivated Artificial Intelligence and Data Science undergraduate with a strong interest in emerging technologies and real-time applications. Passionate about applying theoretical knowledge to practical implementations. Eager to learn continuously, solve real-world problems, and contribute to innovative projects.",
  stats: [
    { label: "B.Tech CGPA (MIETW)", value: "8.48", sub: "AI & Data Science" },
    { label: "1st Prize Wins", value: "2x", sub: "Debugging & App Dev" },
    { label: "Certifications", value: "4", sub: "NPTEL · Infosys · Fixity · CodeAlpha" },
    { label: "HSC Science", value: "85.83%", sub: "Sai Baba Junior College" },
  ],
  education: [
    {
      institution: "Megha Institute of Engineering and Technology for Women (MIETW)",
      degree: "Bachelor of Technology in Artificial Intelligence and Data Science",
      period: "Sep 2023 – May 2027",
      scoreLabel: "CGPA",
      scoreValue: "8.48",
      highlights: [
        "Core focus on Machine Learning, Data Analysis, Data Structures & Algorithms, and Database Systems.",
        "Represented college & earned First Prize in both App Development and Debugging competitions.",
      ],
    },
    {
      institution: "Sai Baba Junior College (MSME)",
      degree: "Higher Secondary (Science)",
      period: "Jun 2021 – Feb 2022",
      scoreLabel: "Percentage",
      scoreValue: "85.83%",
      highlights: [
        "Strong quantitative and analytical foundation in Mathematics, Physics, and Computer Science.",
      ],
    },
  ] as EducationItem[],
  experience: [
    {
      role: "Software Development Intern",
      period: "May 2026 – Jun 2026",
      organization: "Full-Stack & Analytics Engineering",
      location: "Industry Internship",
      highlights: [
        "Worked on real-time applications including dashboard development, database management, and AI-driven features.",
        "Developed interactive dashboards and reports using Power BI, analysed data to generate actionable insights, and managed databases using SQL for efficient storage and retrieval.",
        "Contributed to the complete project lifecycle—requirement analysis, implementation, testing, and optimization—while gaining hands-on experience in full-stack development and AI-based applications.",
      ],
      stack: ["Power BI", "SQL", "Python", "Full-Stack Web", "AI-Driven Features"],
    },
  ] as ExperienceItem[],
  skillGroups: [
    {
      category: "Languages & Libraries",
      items: ["Python", "JavaScript", "HTML", "CSS", "Scikit-learn"],
      proficiency: 92,
      summary: "Production scripting, ML modeling with Scikit-learn, and modern web interfaces.",
    },
    {
      category: "Tools & Visualizations",
      items: ["Power BI", "Excel", "Jupyter Notebook", "Dashboard"],
      proficiency: 90,
      summary: "Executive KPI dashboards, exploratory notebooks, and actionable reporting.",
    },
    {
      category: "Databases",
      items: ["MySQL", "MongoDB"],
      proficiency: 86,
      summary: "Relational SQL querying & optimization alongside flexible MERN document schemas.",
    },
    {
      category: "Data & AI",
      items: [
        "Data Structures & Algorithms",
        "Data Analysis",
        "Machine Learning",
        "Supervised Learning",
        "Unsupervised Learning",
      ],
      proficiency: 88,
      summary: "End-to-end feature engineering, classification/clustering pipelines, and algorithmic problem solving.",
    },
    {
      category: "Soft Skills",
      items: [
        "Problem Solving",
        "Critical Thinking",
        "Data-Driven Decision Making",
        "Communication",
        "Team Collaboration",
      ],
      proficiency: 94,
      summary: "Cross-functional requirement translation, debugging leadership, and agile collaboration.",
    },
  ] as SkillGroup[],
  biRadarData: [
    { domain: "Full-Stack Web", score: 90, fullMark: 100 },
    { domain: "AI & ML", score: 88, fullMark: 100 },
    { domain: "BI & Analytics", score: 92, fullMark: 100 },
    { domain: "SQL & NoSQL", score: 86, fullMark: 100 },
    { domain: "DSA & Debugging", score: 91, fullMark: 100 },
    { domain: "System Lifecycle", score: 87, fullMark: 100 },
  ],
  projects: [
    {
      id: "weather-explorer",
      title: "Weather Explorer – Historical Data Ingestion & Risk Analytics",
      subtitle: "Workspace Live Integration · InRisk Labs Case Study",
      category: "Full-Stack & Cloud Data",
      stack: ["FastAPI", "Next.js 14", "TypeScript", "Tailwind CSS", "Recharts", "GCS / Open-Meteo"],
      description:
        "Full-stack historical weather ingestion and visualization platform. Fetches daily weather metrics from Open-Meteo with Pydantic validation, persists raw JSON to Google Cloud Storage (with automatic local bucket fallback), and renders interactive multi-series charts and CSV exports.",
      highlights: [
        "FastAPI ingestion pipeline (`POST /store-weather-data`, `GET /list-weather-files`, `GET /weather-file-content/{file}`)",
        "Strict coordinate & 31-day window validation with standardized cloud object naming",
        "Interactive Recharts visualization with °C/°F unit conversion and tabular pagination",
      ],
      metrics: [
        { label: "API Endpoints", value: "3 REST" },
        { label: "Max Window", value: "31 Days" },
        { label: "Storage", value: "GCS / Bucket" },
      ],
      labTab: "weather",
      livePath: "http://localhost:3002",
      repoUrl: "https://github.com/chendkenisha-design",
    },
    {
      id: "ai-music-recommender",
      title: "AI-Based Music Recommendation System",
      subtitle: "MERN Stack & Machine Learning",
      category: "AI & Machine Learning",
      stack: ["MongoDB", "Express.js", "React", "Node.js", "Machine Learning", "Python"],
      description:
        "Built an AI-powered music recommendation system that suggests songs based on user moods and listening preferences using machine learning algorithms. Developed a responsive web application with user authentication and efficient music data management.",
      highlights: [
        "Mood-driven ML similarity scoring across audio features (valence, energy, tempo)",
        "Secure user authentication & personalized preference persistence",
        "Responsive web UI coupled with structured MongoDB music catalog management",
      ],
      metrics: [
        { label: "Architecture", value: "MERN + ML" },
        { label: "Matching", value: "Mood Vector" },
        { label: "Auth", value: "User Profiles" },
      ],
      labTab: "music",
      livePath: "http://localhost:3000/projects/music-recommender",
      repoUrl: "https://github.com/chendkenisha-design",
    },
    {
      id: "gym-management",
      title: "Gym Management & Fitness Membership System",
      subtitle: "Full-Stack MERN Platform",
      category: "Full-Stack Engineering",
      stack: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
      description:
        "Developed a full-stack web application using the MERN stack featuring member management, membership plans, trainee registration, personalized workout plans, and progress tracking with a responsive UI and secure database operations.",
      highlights: [
        "Complete member & trainee lifecycle management with flexible membership tiers",
        "Personalized workout plan assignment and longitudinal progress tracking",
        "Responsive multi-view dashboard backed by secure MongoDB CRUD operations",
      ],
      metrics: [
        { label: "Stack", value: "MERN" },
        { label: "Modules", value: "5 Core" },
        { label: "Data", value: "MongoDB" },
      ],
      labTab: "gym",
      livePath: "http://localhost:3000/projects/gym-management",
      repoUrl: "https://github.com/chendkenisha-design",
    },
  ] as ProjectItem[],
  certifications: [
    {
      title: "NPTEL Course Completion: Python with Data Science",
      issuer: "NPTEL",
      category: "Data Science",
      badge: "Verified Coursework",
    },
    {
      title: "Technical Internship Certificate",
      issuer: "Fixity Technologies",
      category: "Engineering",
      badge: "Internship",
    },
    {
      title: "Infosys Springboard 7.0 – Selection Certificate",
      issuer: "Infosys",
      category: "Industry Cohort",
      badge: "Selected",
    },
    {
      title: "Frontend Development Certificate",
      issuer: "CodeAlpha",
      category: "Web Frontend",
      badge: "Frontend",
    },
  ] as CertificationItem[],
  achievements: [
    {
      title: "First Prize – Debugging Competition",
      detail: "Ranked 1st for fast fault localization, edge-case analysis, and clean algorithmic fixes under time pressure.",
      rank: "1st Place",
    },
    {
      title: "First Prize – App Development Competition",
      detail: "Ranked 1st for end-to-end application architecture, responsive UI craft, and practical problem solving.",
      rank: "1st Place",
    },
  ] as AchievementItem[],
};
