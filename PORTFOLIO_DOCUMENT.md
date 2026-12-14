# Nisha Nagendra Chendke — Full-Stack & AI Portfolio Document

**Role Focus:** Artificial Intelligence & Data Science Undergraduate · Full-Stack & ML Engineer  
**Email:** `chendkenisha@gmail.com`  
**Phone:** `+91-7709815711`  
**LinkedIn:** [linkedin.com/in/nisha-chendke-6674b5343](https://www.linkedin.com/in/nisha-chendke-6674b5343)  
**GitHub:** [chendkenisha-design](https://github.com/chendkenisha-design)  
**Live Local URL:** `http://localhost:3000` (when `portfolio/frontend` server is running)

---

## 1. Career Objective

> Motivated Artificial Intelligence and Data Science undergraduate with a strong interest in emerging technologies and real-time applications. Passionate about applying theoretical knowledge to practical implementations. Eager to learn continuously, solve real-world problems, and contribute to innovative projects.

---

## 2. Education

| Institution | Program | Duration | Score |
| :--- | :--- | :--- | :--- |
| **Megha Institute of Engineering and Technology for Women (MIETW)** | Bachelor of Technology in Artificial Intelligence and Data Science | Sep 2023 – May 2027 | **CGPA: 8.48** |
| **Sai Baba Junior College (MSME)** | Higher Secondary (Science) | Jun 2021 – Feb 2022 | **Percentage: 85.83%** |

---

## 3. Experience

### Software Development Intern *(May 2026 – Jun 2026)*
- Worked on real-time applications including dashboard development, database management, and AI-driven features.
- Developed interactive dashboards and reports using **Power BI**, analysed data to generate actionable insights, and managed databases using **SQL** for efficient storage and retrieval.
- Contributed to the complete project lifecycle—requirement analysis, implementation, testing, and optimization—while gaining hands-on experience in full-stack development and AI-based applications.

---

## 4. Technical Skills

| Category | Skills |
| :--- | :--- |
| **Languages & Libraries** | Python, JavaScript, HTML, CSS, Scikit-learn |
| **Tools & Visualizations** | Excel, Power BI, Jupyter Notebook, Dashboard |
| **Databases** | MySQL, MongoDB |
| **Data & AI** | Data Structures & Algorithms, Data Analysis, Machine Learning, Supervised Learning, Unsupervised Learning |
| **Soft Skills** | Problem Solving, Critical Thinking, Data-Driven Decision Making, Communication, Team Collaboration |

---

## 5. Featured Projects & Live Integrations

### 1. Weather Explorer – Historical Data Ingestion & Risk Analytics *(Workspace Integration)*
- **Repository:** [chendkenisha-design](https://github.com/chendkenisha-design)
- **Stack:** FastAPI, Next.js 14, TypeScript, Tailwind CSS, Recharts, Google Cloud Storage / Open-Meteo
- **Summary:** Full-stack historical weather ingestion and visualization platform built as an InRisk Labs case study. Validates coordinates (`-90` to `90` lat, `-180` to `180` lon) and date ranges (up to 31 days), stores raw Open-Meteo JSON files to cloud/local bucket storage (`backend/data_bucket/`), and renders interactive multi-series charts and exportable tables.
- **Portfolio Integration:** Connected live via `GET /api/weather-explorer` and `POST /api/weather-explorer`, reading workspace telemetry files (`backend/data_bucket/*.json`) or proxying to the Weather Explorer FastAPI backend (`http://localhost:8000`), with °C/°F unit switching, KPI summaries, CSV export, and live city queries.

### 2. AI-Based Music Recommendation System
- **Repository:** [chendkenisha-design](https://github.com/chendkenisha-design)
- **Stack:** MERN Stack (MongoDB, Express.js, React, Node.js), Machine Learning, Python, Scikit-learn
- **Summary:** AI-powered music recommendation system that suggests songs based on user moods and listening preferences using machine learning algorithms, paired with user authentication and structured music data management.
- **Portfolio Integration:** Interactive ML Mood Vector Demo (`POST /api/recommend-music`) allowing real-time mood preset selection (`focus`, `energetic`, `chill`, `happy`, `melancholic`) and `[Valence, Energy, Tempo]` feature sliders with live cosine similarity ranking.

### 3. Gym Management & Fitness Membership System
- **Repository:** [chendkenisha-design](https://github.com/chendkenisha-design)
- **Stack:** MongoDB, Express.js, React, Node.js, REST API
- **Summary:** Full-stack MERN web application featuring member management, membership plans, trainee registration, personalized workout plans, and progress tracking with a responsive UI and secure database operations.
- **Portfolio Integration:** Interactive MERN workflow console featuring trainee registration, membership tier filtering (`Starter`, `Pro`, `Elite`), and workout adherence chart visualization.

---

## 6. Certifications & Achievements

### Certifications
- **NPTEL Course Completion:** Python with Data Science *(NPTEL)*
- **Technical Internship Certificate** *(Fixity Technologies)*
- **Infosys Springboard 7.0 – Selection Certificate** *(Infosys)*
- **Frontend Development Certificate** *(CodeAlpha)*

### Achievements
- **First Prize – Debugging Competition**
- **First Prize – App Development Competition**

---

## 7. Portfolio Architecture & Extensions

```mermaid
flowchart LR
    User([Visitor / Recruiter Browser]) --> NextUI[Next.js 14 Portfolio UI]
    NextUI --> ApiRoutes[Next.js API Route Handlers]
    ApiRoutes -->|Proxy when running| FastAPI[Portfolio FastAPI Backend :8001]
    ApiRoutes -->|Fallback / Direct Read| Bucket[(Workspace data_bucket/*.json)]
    ApiRoutes -->|Live Weather Proxy| WeatherAPI[Weather Explorer FastAPI :8000]
    FastAPI --> SQLite[(portfolio_data.db)]
```

### Built-in Extensions
1. **Live Integrations & Extensions Lab** (`portfolio/frontend/components/LiveIntegrationsLab.tsx`) — Interactive sandbox for Weather Explorer, AI Music ML Recommender, and Gym Management MERN Flow.
2. **Power BI-Inspired Competency Matrix** (`portfolio/frontend/components/SkillsAnalytics.tsx`) — Interactive domain radar and filterable skill groups.
3. **Recruiter AI Assistant Drawer** (`portfolio/frontend/components/AssistantDrawer.tsx`) — Grounded Q&A over resume, projects, and experience via `POST /api/assistant`.
4. **Interactive ATS Resume Modal** (`portfolio/frontend/components/ResumeModal.tsx`) — Print/Save PDF, Copy ATS Plain Text, and Download `.txt`.
5. **Developer Command Palette (`Ctrl+K` / `Cmd+K`)** (`portfolio/frontend/components/CommandPalette.tsx`) — Keyboard launcher for jumping between demos, extensions, and quick contact copy.
6. **Full-Stack Contact Endpoint** (`portfolio/frontend/components/ContactSection.tsx`) — Validated inquiry submission via `POST /api/contact` with FastAPI SQLite (`portfolio/backend/routes/portfolio.py`) and Next.js local JSON fallback (`portfolio/frontend/app/api/contact/route.ts`).

### API Endpoints

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/portfolio` | `GET` | Returns structured portfolio & resume JSON |
| `/api/weather-explorer` | `GET` / `POST` | Lists/reads `backend/data_bucket/*.json` or fetches Open-Meteo data |
| `/api/recommend-music` | `POST` | Computes cosine similarity across `[valence, energy, tempo_norm]` |
| `/api/assistant` | `POST` | Answers recruiter questions with grounded resume citations |
| `/api/contact` | `GET` / `POST` | Validates and stores contact inquiries with receipt IDs |

---

## 8. Verification Snapshot

- **TypeScript (`npm run typecheck`):** Passed (`0` errors)
- **ESLint (`npm run lint`):** Passed (`No ESLint warnings or errors`)
- **Production Build (`npm run build`):** Passed (Next.js 14.2.5 static & API routes compiled cleanly)
- **Browser E2E Check (`http://localhost:3000`):** Verified Hero, Weather Explorer workspace bucket ingestion + Recharts rendering, AI Music ML scoring, Gym MERN console, Recruiter AI Assistant drawer, ATS Resume modal, and Contact API submission with `0` console errors and `0` failed HTTP requests.
