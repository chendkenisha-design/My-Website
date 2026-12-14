"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CloudSun,
  Download,
  Dumbbell,
  FileJson,
  Music,
  Play,
  Plus,
  RefreshCw,
  Sliders,
  Sparkles,
  Thermometer,
} from "lucide-react";

export interface WeatherFileMeta {
  name: string;
  size: number;
  created_at: string;
  storage?: string;
}

interface WeatherDailyData {
  latitude: number;
  longitude: number;
  elevation?: number;
  timezone?: string;
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    apparent_temperature_max: number[];
    apparent_temperature_min: number[];
  };
}

interface TrackRecommendation {
  id: string;
  title: string;
  artist: string;
  genre: string;
  mood: string;
  valence: number;
  energy: number;
  tempo: number;
  match_score: number;
}

interface GymMember {
  id: string;
  name: string;
  plan: "Starter" | "Pro" | "Elite";
  goal: string;
  sessionsCompleted: number;
  adherence: number;
}

interface LiveIntegrationsLabProps {
  activeTab: "weather" | "music" | "gym";
  onTabChange: (tab: "weather" | "music" | "gym") => void;
  onFilesLoaded?: (count: number) => void;
}

const CITY_PRESETS = [
  { label: "Mumbai, IN", lat: 19.076, lon: 72.8777 },
  { label: "New York, US", lat: 40.7128, lon: -74.006 },
  { label: "London, UK", lat: 51.5074, lon: -0.1278 },
  { label: "Tokyo, JP", lat: 35.6762, lon: 139.6503 },
];

const MOOD_PRESETS: Record<string, { valence: number; energy: number; tempoNorm: number }> = {
  focus: { valence: 0.48, energy: 0.62, tempoNorm: 0.56 },
  energetic: { valence: 0.72, energy: 0.94, tempoNorm: 0.90 },
  chill: { valence: 0.36, energy: 0.28, tempoNorm: 0.25 },
  happy: { valence: 0.89, energy: 0.80, tempoNorm: 0.66 },
  melancholic: { valence: 0.22, energy: 0.24, tempoNorm: 0.20 },
};

const INITIAL_MEMBERS: GymMember[] = [
  { id: "GM-101", name: "Aarav Kulkarni", plan: "Elite", goal: "Hypertrophy & Core", sessionsCompleted: 18, adherence: 94 },
  { id: "GM-102", name: "Priya Deshmukh", plan: "Pro", goal: "Endurance & HIIT", sessionsCompleted: 15, adherence: 88 },
  { id: "GM-103", name: "Rohan Mehta", plan: "Starter", goal: "Mobility & Strength", sessionsCompleted: 11, adherence: 79 },
  { id: "GM-104", name: "Sneha Joshi", plan: "Elite", goal: "Athletic Conditioning", sessionsCompleted: 20, adherence: 96 },
];

export function LiveIntegrationsLab({ activeTab, onTabChange, onFilesLoaded }: LiveIntegrationsLabProps) {
  const [files, setFiles] = useState<WeatherFileMeta[]>([]);
  const [selectedFile, setSelectedFile] = useState<string>("");
  const [weatherSource, setWeatherSource] = useState<string>("connecting...");
  const [weatherContent, setWeatherContent] = useState<WeatherDailyData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [unit, setUnit] = useState<"C" | "F">("C");

  const [mood, setMood] = useState<string>("focus");
  const [valence, setValence] = useState<number>(0.48);
  const [energy, setEnergy] = useState<number>(0.62);
  const [tempoNorm, setTempoNorm] = useState<number>(0.56);
  const [recommendations, setRecommendations] = useState<TrackRecommendation[]>([]);
  const [musicSource, setMusicSource] = useState<string>("nextjs-ml-engine");
  const [musicLoading, setMusicLoading] = useState<boolean>(false);

  const [members, setMembers] = useState<GymMember[]>(INITIAL_MEMBERS);
  const [planFilter, setPlanFilter] = useState<"All" | "Starter" | "Pro" | "Elite">("All");
  const [newMemberName, setNewMemberName] = useState<string>("");
  const [newMemberPlan, setNewMemberPlan] = useState<"Starter" | "Pro" | "Elite">("Pro");
  const [newMemberGoal, setNewMemberGoal] = useState<string>("Strength & Conditioning");

  const fetchWeatherFiles = async () => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const res = await fetch("/api/weather-explorer");
      const json = await res.json();
      const loadedFiles: WeatherFileMeta[] = json.files || [];
      setFiles(loadedFiles);
      setWeatherSource(json.source || "workspace-data-bucket");
      onFilesLoaded?.(loadedFiles.length);
      if (loadedFiles.length > 0 && !selectedFile) {
        setSelectedFile(loadedFiles[0].name);
        await fetchWeatherContent(loadedFiles[0].name);
      }
    } catch {
      setWeatherError("Could not reach Weather Explorer bridge.");
    } finally {
      setWeatherLoading(false);
    }
  };

  const fetchWeatherContent = async (filename: string) => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const res = await fetch(`/api/weather-explorer?file=${encodeURIComponent(filename)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Failed to load file.");
      setWeatherContent(json.content);
      setWeatherSource(json.source || "workspace-data-bucket");
    } catch (err: unknown) {
      setWeatherError(err instanceof Error ? err.message : "Failed to load weather file.");
    } finally {
      setWeatherLoading(false);
    }
  };

  const fetchLiveCityPreset = async (lat: number, lon: number) => {
    setWeatherLoading(true);
    setWeatherError(null);
    const end = new Date();
    end.setDate(end.getDate() - 2);
    const start = new Date(end);
    start.setDate(start.getDate() - 10);
    const fmt = (d: Date) => d.toISOString().slice(0, 10);

    try {
      const res = await fetch("/api/weather-explorer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          latitude: lat,
          longitude: lon,
          start_date: fmt(start),
          end_date: fmt(end),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Live fetch failed.");
      setWeatherSource(json.source || "open-meteo-live");
      if (json.content) {
        setWeatherContent(json.content);
        setSelectedFile(json.file || "live_preset.json");
      } else if (json.file) {
        setSelectedFile(json.file);
        await fetchWeatherFiles();
        await fetchWeatherContent(json.file);
      }
    } catch (err: unknown) {
      setWeatherError(err instanceof Error ? err.message : "Live fetch failed.");
    } finally {
      setWeatherLoading(false);
    }
  };

  const runMusicModel = async (m: string, v: number, e: number, t: number) => {
    setMusicLoading(true);
    try {
      const res = await fetch("/api/recommend-music", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: m, valence: v, energy: e, tempo_norm: t }),
      });
      const json = await res.json();
      setRecommendations(json.recommendations || []);
      if (json.source) setMusicSource(json.source);
    } finally {
      setMusicLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherFiles();
    runMusicModel(mood, valence, energy, tempoNorm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toUnit = (c: number) => (unit === "C" ? Number(c.toFixed(1)) : Number(((c * 9) / 5 + 32).toFixed(1)));

  const chartData = useMemo(() => {
    if (!weatherContent?.daily?.time) return [];
    return weatherContent.daily.time.map((date, idx) => ({
      date: date.slice(5),
      max: toUnit(weatherContent.daily.temperature_2m_max[idx] ?? 0),
      min: toUnit(weatherContent.daily.temperature_2m_min[idx] ?? 0),
      apparentMax: toUnit(weatherContent.daily.apparent_temperature_max[idx] ?? 0),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weatherContent, unit]);

  const weatherMetrics = useMemo(() => {
    if (!chartData.length) return null;
    const maxVals = chartData.map((d) => d.max);
    const minVals = chartData.map((d) => d.min);
    return {
      peakMax: Math.max(...maxVals).toFixed(1),
      lowestMin: Math.min(...minVals).toFixed(1),
      avgMax: (maxVals.reduce((a, b) => a + b, 0) / maxVals.length).toFixed(1),
      days: chartData.length,
    };
  }, [chartData]);

  const handleExportCsv = () => {
    if (!weatherContent?.daily?.time) return;
    const rows = [
      ["date", "temp_max", "temp_min", "apparent_max", "apparent_min", "unit"].join(","),
      ...weatherContent.daily.time.map((t, i) =>
        [
          t,
          toUnit(weatherContent.daily.temperature_2m_max[i] ?? 0),
          toUnit(weatherContent.daily.temperature_2m_min[i] ?? 0),
          toUnit(weatherContent.daily.apparent_temperature_max[i] ?? 0),
          toUnit(weatherContent.daily.apparent_temperature_min[i] ?? 0),
          unit,
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedFile || "weather-export"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleMoodPreset = (nextMood: string) => {
    const preset = MOOD_PRESETS[nextMood] || MOOD_PRESETS.focus;
    setMood(nextMood);
    setValence(preset.valence);
    setEnergy(preset.energy);
    setTempoNorm(preset.tempoNorm);
    runMusicModel(nextMood, preset.valence, preset.energy, preset.tempoNorm);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    const next: GymMember = {
      id: `GM-${101 + members.length}`,
      name: newMemberName.trim(),
      plan: newMemberPlan,
      goal: newMemberGoal.trim() || "General Fitness",
      sessionsCompleted: 1,
      adherence: 100,
    };
    setMembers((prev) => [next, ...prev]);
    setNewMemberName("");
  };

  const filteredMembers = planFilter === "All" ? members : members.filter((m) => m.plan === planFilter);

  return (
    <section id="live-lab" className="py-12 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Interactive Engineering Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
            Live Integrations &amp; Extensions Lab
          </h2>
          <p className="text-xs sm:text-sm text-black mt-1 max-w-2xl">
            Test Nisha&apos;s actual workspace Weather Explorer data bridge, ML Music Mood Vector engine, and MERN Gym Membership workflow live.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-gray-100 border border-gray-300 self-start">
          <button
            type="button"
            onClick={() => onTabChange("weather")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "weather"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-black hover:text-blue-600"
            }`}
          >
            <CloudSun className="w-3.5 h-3.5" />
            <span>Weather Explorer</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("music")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "music"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-black hover:text-blue-600"
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>AI Music ML</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("gym")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "gym"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-black hover:text-blue-600"
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Gym MERN Flow</span>
          </button>
        </div>
      </div>

      {/* TAB 1: WEATHER EXPLORER */}
      {activeTab === "weather" && (
        <div className="rounded-3xl bg-white border border-gray-300 p-5 sm:p-6 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <CloudSun className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-black">
                  Weather Explorer – Workspace Bucket &amp; Open-Meteo Bridge
                </h3>
                <p className="text-[11px] text-gray-700 font-mono">
                  Source: <span className="text-blue-600 font-semibold">{weatherSource}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg bg-gray-100 border border-gray-300 p-0.5">
                {(["C", "F"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono ${
                      unit === u ? "bg-blue-600 text-white" : "text-black"
                    }`}
                  >
                    °{u}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={!chartData.length}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 disabled:opacity-40 border border-gray-300 text-xs font-medium text-black"
              >
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Export CSV</span>
              </button>

              <button
                type="button"
                onClick={fetchWeatherFiles}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-xs font-medium text-black"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-blue-600 ${weatherLoading ? "animate-spin" : ""}`} />
                <span>Sync Bucket</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-black flex items-center gap-1.5">
                  <FileJson className="w-3.5 h-3.5 text-blue-600" />
                  <span>Stored Workspace Bucket Objects ({files.length})</span>
                </span>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {files.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => {
                        setSelectedFile(f.name);
                        fetchWeatherContent(f.name);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        selectedFile === f.name
                          ? "bg-blue-50 border-blue-600 text-black"
                          : "bg-white border-gray-300 text-black hover:border-blue-600"
                      }`}
                    >
                      <div className="text-[11px] font-mono truncate text-black font-semibold">{f.name}</div>
                      <div className="flex items-center justify-between text-[10px] text-gray-700 mt-1">
                        <span>{(f.size / 1024).toFixed(2)} KB</span>
                        <span>{f.storage || "bucket"}</span>
                      </div>
                    </button>
                  ))}
                  {files.length === 0 && (
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-300 text-xs text-black">
                      No local bucket files found. Click a live city preset below.
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200 space-y-2">
                <span className="text-xs font-semibold text-black">Query Live City (Last 10 Days)</span>
                <div className="grid grid-cols-2 gap-2">
                  {CITY_PRESETS.map((city) => (
                    <button
                      key={city.label}
                      type="button"
                      onClick={() => fetchLiveCityPreset(city.lat, city.lon)}
                      className="px-2.5 py-2 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 hover:border-blue-600 text-xs font-medium text-black text-left transition-colors"
                    >
                      {city.label}
                    </button>
                  ))}
                </div>
              </div>

              {weatherError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-red-700 text-xs">
                  {weatherError}
                </div>
              )}
            </div>

            <div className="lg:col-span-8 space-y-4">
              {weatherMetrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-300">
                    <div className="text-[10px] text-gray-700 uppercase font-semibold">Peak Max</div>
                    <div className="text-lg font-bold text-black">
                      {weatherMetrics.peakMax}°{unit}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-300">
                    <div className="text-[10px] text-gray-700 uppercase font-semibold">Lowest Min</div>
                    <div className="text-lg font-bold text-blue-600">
                      {weatherMetrics.lowestMin}°{unit}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-300">
                    <div className="text-[10px] text-gray-700 uppercase font-semibold">Mean Max</div>
                    <div className="text-lg font-bold text-black">
                      {weatherMetrics.avgMax}°{unit}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-300">
                    <div className="text-[10px] text-gray-700 uppercase font-semibold">Window</div>
                    <div className="text-lg font-bold text-black">{weatherMetrics.days} Days</div>
                  </div>
                </div>
              )}

              <div className="h-72 rounded-2xl bg-white border border-gray-300 p-4">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="maxGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="minGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#111827" stopOpacity={0.18} />
                          <stop offset="95%" stopColor="#111827" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="date" stroke="#000000" fontSize={11} />
                      <YAxis stroke="#000000" fontSize={11} unit={`°${unit}`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FFFFFF",
                          borderColor: "#D1D5DB",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#000000",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="max"
                        name={`Max (°${unit})`}
                        stroke="#2563EB"
                        fill="url(#maxGrad)"
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="min"
                        name={`Min (°${unit})`}
                        stroke="#111827"
                        fill="url(#minGrad)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-black">
                    <Thermometer className="w-4 h-4 mr-2 text-blue-600" />
                    Select a stored bucket file or live city preset to inspect telemetry.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI MUSIC RECOMMENDER */}
      {activeTab === "music" && (
        <div className="rounded-3xl bg-white border border-gray-300 p-5 sm:p-6 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-black">
                  AI-Based Music Recommendation Engine (Cosine Feature Similarity)
                </h3>
                <p className="text-[11px] text-gray-700 font-mono">
                  Runtime: <span className="text-blue-600 font-semibold">{musicSource}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => runMusicModel(mood, valence, energy, tempoNorm)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{musicLoading ? "Scoring..." : "Run Inference"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-black">1. Select Target Mood</span>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(MOOD_PRESETS).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleMoodPreset(m)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-colors ${
                        mood === m
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-black border-gray-300 hover:bg-blue-50"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 p-4 rounded-2xl bg-gray-50 border border-gray-300">
                <div className="flex items-center gap-2 text-xs font-semibold text-black">
                  <Sliders className="w-3.5 h-3.5 text-blue-600" />
                  <span>2. Tune Audio Feature Vector [Valence, Energy, Tempo]</span>
                </div>

                <label className="block space-y-1">
                  <div className="flex justify-between text-xs text-black">
                    <span>Valence (Positivity)</span>
                    <span className="font-mono text-blue-600 font-semibold">{valence.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={valence}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setValence(v);
                      runMusicModel(mood, v, energy, tempoNorm);
                    }}
                    className="w-full accent-blue-600"
                  />
                </label>

                <label className="block space-y-1">
                  <div className="flex justify-between text-xs text-black">
                    <span>Energy (Intensity)</span>
                    <span className="font-mono text-blue-600 font-semibold">{energy.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={energy}
                    onChange={(e) => {
                      const en = Number(e.target.value);
                      setEnergy(en);
                      runMusicModel(mood, valence, en, tempoNorm);
                    }}
                    className="w-full accent-blue-600"
                  />
                </label>

                <label className="block space-y-1">
                  <div className="flex justify-between text-xs text-black">
                    <span>Normalized Tempo</span>
                    <span className="font-mono text-blue-600 font-semibold">{tempoNorm.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={tempoNorm}
                    onChange={(e) => {
                      const tn = Number(e.target.value);
                      setTempoNorm(tn);
                      runMusicModel(mood, valence, energy, tn);
                    }}
                    className="w-full accent-blue-600"
                  />
                </label>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-semibold text-black">Top Ranked Track Recommendations</span>
              <div className="space-y-2.5">
                {recommendations.map((trk, idx) => (
                  <div
                    key={trk.id}
                    className="p-3.5 rounded-xl bg-white border border-gray-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 font-mono text-xs font-bold flex items-center justify-center">
                        #{idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-black">{trk.title}</div>
                        <div className="text-xs text-gray-700">
                          {trk.artist} · {trk.genre} · {trk.tempo} BPM ·{" "}
                          <span className="capitalize text-blue-600 font-medium">{trk.mood}</span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:w-44 space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-gray-700">Similarity</span>
                        <span className="text-black font-semibold">{trk.match_score}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${trk.match_score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GYM MANAGEMENT MERN FLOW */}
      {activeTab === "gym" && (
        <div className="rounded-3xl bg-white border border-gray-300 p-5 sm:p-6 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-black">
                  Gym Management &amp; Fitness Membership Console (MERN Workflow)
                </h3>
                <p className="text-[11px] text-gray-700">
                  Interactive member onboarding, membership tier filtering, and trainee adherence analytics.
                </p>
              </div>
            </div>

            <div className="flex gap-1.5">
              {(["All", "Starter", "Pro", "Elite"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setPlanFilter(tier)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    planFilter === tier
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-black border-gray-300 hover:bg-blue-50"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleAddMember} className="lg:col-span-4 space-y-3 p-4 rounded-2xl bg-gray-50 border border-gray-300">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Register New Trainee
              </h4>
              <input
                type="text"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="Trainee Full Name"
                className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 text-xs text-black placeholder:text-gray-400"
              />
              <select
                value={newMemberPlan}
                onChange={(e) => setNewMemberPlan(e.target.value as "Starter" | "Pro" | "Elite")}
                className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 text-xs text-black"
              >
                <option value="Starter">Starter Plan</option>
                <option value="Pro">Pro Plan</option>
                <option value="Elite">Elite 1-on-1 Plan</option>
              </select>
              <input
                type="text"
                value={newMemberGoal}
                onChange={(e) => setNewMemberGoal(e.target.value)}
                placeholder="Workout Plan Goal"
                className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 text-xs text-black placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Member &amp; Assign Plan</span>
              </button>
            </form>

            <div className="lg:col-span-8 space-y-4">
              <div className="overflow-x-auto rounded-xl border border-gray-300 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-black uppercase text-[10px]">
                    <tr>
                      <th className="px-3 py-2.5">ID</th>
                      <th className="px-3 py-2.5">Member</th>
                      <th className="px-3 py-2.5">Tier</th>
                      <th className="px-3 py-2.5">Workout Plan</th>
                      <th className="px-3 py-2.5 text-right">Adherence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredMembers.map((m) => (
                      <tr key={m.id} className="hover:bg-blue-50/50">
                        <td className="px-3 py-2.5 font-mono text-gray-700">{m.id}</td>
                        <td className="px-3 py-2.5 font-semibold text-black">{m.name}</td>
                        <td className="px-3 py-2.5">
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-mono font-semibold">
                            {m.plan}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 text-black">{m.goal}</td>
                        <td className="px-3 py-2.5 text-right font-mono text-black font-semibold">{m.adherence}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="h-44 rounded-xl bg-white border border-gray-300 p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={filteredMembers}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="name" stroke="#000000" fontSize={11} />
                    <YAxis stroke="#000000" fontSize={11} domain={[0, 100]} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#D1D5DB",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#000000",
                      }}
                    />
                    <Bar dataKey="adherence" name="Workout Adherence (%)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
