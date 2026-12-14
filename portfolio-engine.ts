import { PORTFOLIO_DATA } from "@/data/resume";

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  genre: string;
  mood: "focus" | "energetic" | "chill" | "happy" | "melancholic";
  valence: number;
  energy: number;
  tempo: number;
  tempoNorm: number;
}

export const TRACK_CATALOG: TrackItem[] = [
  { id: "trk-1", title: "Midnight Neural Drift", artist: "Synthwave Lab", genre: "Electronic", mood: "focus", valence: 0.48, energy: 0.58, tempo: 112, tempoNorm: 0.52 },
  { id: "trk-2", title: "Solaris Horizon", artist: "Aurora Pulse", genre: "Indie Pop", mood: "happy", valence: 0.88, energy: 0.78, tempo: 124, tempoNorm: 0.70 },
  { id: "trk-3", title: "Velocity Sprint", artist: "Kinetic Sound", genre: "Electro Rock", mood: "energetic", valence: 0.74, energy: 0.95, tempo: 138, tempoNorm: 0.90 },
  { id: "trk-4", title: "Rain on Glass", artist: "Lofi Meridian", genre: "Lo-Fi Beats", mood: "chill", valence: 0.36, energy: 0.28, tempo: 82, tempoNorm: 0.25 },
  { id: "trk-5", title: "Quiet Observatory", artist: "Eleanor Vance", genre: "Ambient Piano", mood: "melancholic", valence: 0.20, energy: 0.22, tempo: 74, tempoNorm: 0.18 },
  { id: "trk-6", title: "Deep Query", artist: "Mono State", genre: "Minimal Techno", mood: "focus", valence: 0.45, energy: 0.68, tempo: 120, tempoNorm: 0.64 },
  { id: "trk-7", title: "Golden Hour Run", artist: "Coastline FM", genre: "Nu-Disco", mood: "happy", valence: 0.91, energy: 0.84, tempo: 118, tempoNorm: 0.62 },
  { id: "trk-8", title: "Neon Overdrive", artist: "ByteShift", genre: "Drum & Bass", mood: "energetic", valence: 0.68, energy: 0.96, tempo: 168, tempoNorm: 0.98 },
];

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function recommendTracksLocal(mood: string, valence: number, energy: number, tempoNorm: number) {
  const queryVec = [valence, energy, tempoNorm];
  return TRACK_CATALOG.map((track) => {
    const sim = cosineSimilarity(queryVec, [track.valence, track.energy, track.tempoNorm]);
    const moodBonus = track.mood === mood.toLowerCase() ? 0.08 : 0;
    const score = Math.min(0.99, sim * 0.92 + moodBonus);
    return {
      ...track,
      match_score: Number((score * 100).toFixed(1)),
    };
  })
    .sort((a, b) => b.match_score - a.match_score)
    .slice(0, 5);
}

export function answerAssistantLocal(question: string): { answer: string; citations: string[] } {
  const q = question.toLowerCase();

  if (q.includes("weather") || q.includes("inrisk") || q.includes("gcs") || q.includes("open-meteo") || q.includes("fastapi")) {
    const p = PORTFOLIO_DATA.projects[0];
    return {
      answer: `${PORTFOLIO_DATA.name} built ${p.title} using ${p.stack.join(", ")}. ${p.description} You can inspect stored bucket telemetry live in the Weather Explorer tab above.`,
      citations: ["Weather Explorer – InRisk Labs Case Study"],
    };
  }

  if (q.includes("music") || q.includes("recommend") || q.includes("ml") || q.includes("machine learning") || q.includes("scikit")) {
    const p = PORTFOLIO_DATA.projects[1];
    return {
      answer: `In her ${p.title}, Nisha paired the MERN stack with Machine Learning algorithms to recommend songs based on user mood and audio preferences, complete with authentication and track management. Her Data & AI skills include Python, Scikit-learn, Supervised Learning, Unsupervised Learning, and Data Analysis.`,
      citations: ["AI-Based Music Recommendation System", "Skills: Data & AI"],
    };
  }

  if (q.includes("gym") || q.includes("fitness") || q.includes("mern") || q.includes("mongodb")) {
    const p = PORTFOLIO_DATA.projects[2];
    return {
      answer: `Her ${p.title} is a full-stack MERN web app covering member management, membership plans, trainee registration, personalized workout plans, and progress tracking.`,
      citations: ["Gym Management & Fitness Membership System"],
    };
  }

  if (q.includes("intern") || q.includes("experience") || q.includes("power bi") || q.includes("sql") || q.includes("work")) {
    const exp = PORTFOLIO_DATA.experience[0];
    return {
      answer: `Nisha served as a ${exp.role} (${exp.period}), working on real-time applications, interactive Power BI dashboards, SQL database management, and AI-driven features across requirement analysis, implementation, testing, and optimization.`,
      citations: [`${exp.role} (${exp.period})`],
    };
  }

  if (q.includes("education") || q.includes("college") || q.includes("cgpa") || q.includes("degree") || q.includes("mietw") || q.includes("btech")) {
    const [ed1, ed2] = PORTFOLIO_DATA.education;
    return {
      answer: `Nisha is pursuing a ${ed1.degree} at ${ed1.institution} (${ed1.period}) with a CGPA of ${ed1.scoreValue}. Previously, she completed ${ed2.degree} at ${ed2.institution} with ${ed2.scoreValue}.`,
      citations: ["Education – MIETW & Sai Baba Junior College"],
    };
  }

  if (q.includes("cert") || q.includes("nptel") || q.includes("infosys") || q.includes("fixity") || q.includes("codealpha") || q.includes("prize") || q.includes("award")) {
    const certs = PORTFOLIO_DATA.certifications.map((c) => `${c.title} (${c.issuer})`).join("; ");
    const ach = PORTFOLIO_DATA.achievements.map((a) => a.title).join("; ");
    return {
      answer: `Achievements: ${ach}. Certifications: ${certs}.`,
      citations: ["Certifications & Achievements"],
    };
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("linkedin") || q.includes("hire")) {
    return {
      answer: `You can contact ${PORTFOLIO_DATA.name} at ${PORTFOLIO_DATA.email} or ${PORTFOLIO_DATA.phone}, connect on LinkedIn (${PORTFOLIO_DATA.linkedinDisplay}), or submit the Contact form below.`,
      citations: ["Direct Contact Channels"],
    };
  }

  return {
    answer: `${PORTFOLIO_DATA.name} is an AI & Data Science B.Tech undergraduate at MIETW (CGPA 8.48) with Software Development Intern experience in Power BI, SQL, full-stack web apps (Next.js, React, FastAPI, MERN), and ML projects including an AI Music Recommendation System, Gym Management System, and Weather Explorer.`,
    citations: ["Candidate Overview"],
  };
}

export function buildAtsResumeText(): string {
  const d = PORTFOLIO_DATA;
  const lines = [
    d.name.toUpperCase(),
    `${d.email} | ${d.phone} | ${d.linkedin} | ${d.github}`,
    "",
    "OBJECTIVE",
    d.objective,
    "",
    "SKILLS",
    ...d.skillGroups.map((g) => `- ${g.category}: ${g.items.join(", ")}`),
    "",
    "EDUCATION",
    ...d.education.map((e) => `- ${e.institution} | ${e.degree} (${e.period}) | ${e.scoreLabel}: ${e.scoreValue}`),
    "",
    "EXPERIENCE",
    ...d.experience.flatMap((exp) => [
      `${exp.role} (${exp.period})`,
      ...exp.highlights.map((h) => `  * ${h}`),
    ]),
    "",
    "CERTIFICATIONS",
    ...d.certifications.map((c) => `- ${c.title} – ${c.issuer}`),
    "",
    "PROJECTS",
    ...d.projects.flatMap((p) => [
      `${p.title} (${p.stack.join(", ")})`,
      `  * ${p.description}`,
    ]),
    "",
    "ACHIEVEMENTS",
    ...d.achievements.map((a) => `- ${a.title}`),
  ];
  return lines.join("\n");
}
