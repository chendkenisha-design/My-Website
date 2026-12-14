# Nisha Nagendra Chendke – Interactive Full-Stack & AI Portfolio

An interactive, full-stack portfolio built in `portfolio/` that showcases **Nisha Nagendra Chendke**'s resume, internship experience, AI & Data Science skills, and live integrations—including direct integration with the workspace's **Weather Explorer** project.

## Architecture

- **`portfolio/frontend/`**: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Recharts + Lucide Icons
- **`portfolio/backend/`**: FastAPI + Pydantic + SQLite contact persistence + Weather Explorer bridge + ML Music Cosine Recommender + Recruiter AI Q&A Assistant
- **Resilient API Layer**: Next.js API Route Handlers (`/api/portfolio`, `/api/contact`, `/api/assistant`, `/api/recommend-music`, `/api/weather-explorer`) proxy to the FastAPI backend when running and seamlessly fall back to built-in server handlers (including reading `backend/data_bucket/*.json` directly) when running standalone.

## Key Integrations & Extensions

1. **Weather Explorer Workspace Integration** (`#live-lab`)
   - Reads stored JSON telemetry objects from `../../backend/data_bucket/` (or live Weather Explorer FastAPI at `http://localhost:8000`).
   - Supports °C / °F conversion, KPI summaries, Recharts multi-series temperature visualization, CSV export, and live city queries via Open-Meteo.
2. **AI-Based Music Recommendation Demo** (`#live-lab`)
   - Interactive mood selection (`focus`, `energetic`, `chill`, `happy`, `melancholic`) and `[Valence, Energy, Tempo]` sliders computing real-time cosine similarity scores.
3. **Gym Management & Fitness Membership Console** (`#live-lab`)
   - Interactive member registration, plan tier filtering (`Starter`, `Pro`, `Elite`), and workout adherence chart.
4. **Power BI-Inspired Competency Radar** (`#skills`)
   - Interactive domain radar visualization and filterable skill matrix across all 5 resume skill pillars.
5. **Extensions**:
   - **Recruiter AI Assistant Drawer** (`POST /api/assistant`) with grounded resume citations.
   - **Interactive ATS Resume Modal** with Print/Save PDF, Copy Plain ATS Text, and Download `.txt`.
   - **Command Palette (`Ctrl+K` / `Cmd+K`)** for keyboard-first navigation and quick actions.

## Running Locally

### 1. Portfolio Frontend (Next.js)
```bash
cd portfolio/frontend
npm install
npm run dev
```
Open `http://localhost:3000`.

### 2. Portfolio Backend (FastAPI, Optional)
```bash
cd portfolio/backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```
API docs available at `http://localhost:8001/docs`.
