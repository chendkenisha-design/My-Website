"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/resume";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { BarChart3, Code2, Database, BrainCircuit, Users, Wrench } from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Languages & Libraries": <Code2 className="w-4 h-4 text-blue-600" />,
  "Tools & Visualizations": <Wrench className="w-4 h-4 text-blue-600" />,
  Databases: <Database className="w-4 h-4 text-blue-600" />,
  "Data & AI": <BrainCircuit className="w-4 h-4 text-blue-600" />,
  "Soft Skills": <Users className="w-4 h-4 text-blue-600" />,
};

export function SkillsAnalytics() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const visibleGroups =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.skillGroups
      : PORTFOLIO_DATA.skillGroups.filter((g) => g.category === selectedCategory);

  return (
    <section id="skills" className="py-12 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <span>Power BI-Inspired Competency Analytics</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
            Technical Stack &amp; Analytical Matrix
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["All", ...PORTFOLIO_DATA.skillGroups.map((g) => g.category)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-black border-gray-300 hover:bg-blue-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-white border border-gray-300 p-5 flex flex-col justify-between shadow-sm">
          <div>
            <h3 className="text-sm font-semibold text-black">Engineering Domain Profile</h3>
            <p className="text-xs text-gray-700 mt-1">
              Interactive radar distribution across Full-Stack, AI/ML, BI Dashboards, Databases, and DSA.
            </p>
          </div>

          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={PORTFOLIO_DATA.biRadarData}>
                <PolarGrid stroke="#CBD5E1" />
                <PolarAngleAxis dataKey="domain" tick={{ fill: "#000000", fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Capability Index"
                  dataKey="score"
                  stroke="#2563EB"
                  fill="#2563EB"
                  fillOpacity={0.22}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#D1D5DB",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#000000",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] text-black border-t border-gray-200 pt-3 flex items-center justify-between">
            <span>Tools: Power BI · Excel · Jupyter Notebook</span>
            <span className="font-mono text-blue-600 font-semibold">5 Skill Pillars</span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl bg-white border border-gray-300 p-5 flex flex-col justify-between hover:border-blue-600 transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                      {CATEGORY_ICONS[group.category]}
                    </div>
                    <h3 className="text-sm font-semibold text-black">{group.category}</h3>
                  </div>
                  <span className="text-xs font-mono text-blue-600 font-semibold">{group.proficiency}%</span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${group.proficiency}%` }}
                  />
                </div>

                <p className="text-xs text-black leading-relaxed">{group.summary}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-gray-200">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-gray-100 border border-gray-300 text-[11px] font-medium text-black"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
