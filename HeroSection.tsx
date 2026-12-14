"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/resume";
import {
  ArrowUpRight,
  Cpu,
  Database,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenAssistant: () => void;
  weatherFileCount: number;
}

export function HeroSection({ onOpenResume, onOpenAssistant, weatherFileCount }: HeroSectionProps) {
  return (
    <section id="overview" className="relative pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-black text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>B.Tech AI &amp; Data Science · MIETW (2023–2027) · CGPA 8.48</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-black leading-[1.08]">
              {PORTFOLIO_DATA.name}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-black">
              I build AI-driven platforms · {PORTFOLIO_DATA.role}
            </p>
          </div>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl">
            {PORTFOLIO_DATA.objective}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-blue-600 hover:underline font-medium transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              <span>{PORTFOLIO_DATA.email}</span>
            </a>
            <a
              href={`tel:${PORTFOLIO_DATA.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-blue-600 hover:underline font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>{PORTFOLIO_DATA.phone}</span>
            </a>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-blue-600 hover:underline font-medium transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-blue-600" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-blue-600" />
            </a>
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-blue-600 hover:underline font-medium transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-blue-600" />
              <span>{PORTFOLIO_DATA.githubHandle}</span>
              <ArrowUpRight className="w-3 h-3 text-blue-600" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#live-lab"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>View My Work</span>
            </a>
            <a
              href="#skills"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-blue-50 border border-blue-600 text-blue-600 font-semibold text-sm transition-colors"
            >
              <span>My Skills</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 text-black font-medium text-sm transition-colors"
            >
              <FileText className="w-4 h-4 text-blue-600" />
              <span>ATS Resume</span>
            </button>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 text-black font-medium text-sm transition-colors"
            >
              <span>Ask AI Guide</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-gray-300 p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                <span className="text-xs font-mono uppercase tracking-wider text-black font-semibold">
                  Portfolio Integration Runtime
                </span>
              </div>
              <span className="text-[11px] font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                ACTIVE
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white border border-gray-200">
                <div className="flex items-start gap-3">
                  <Database className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-black">Weather Explorer Data Bridge</p>
                    <p className="text-[11px] text-gray-700">
                      Connected to workspace bucket ({weatherFileCount} stored telemetry JSONs)
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
              </div>

              <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white border border-gray-200">
                <div className="flex items-start gap-3">
                  <Cpu className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-black">ML Mood Cosine Engine</p>
                    <p className="text-[11px] text-gray-700">
                      Real-time valence/energy/tempo vector matching via API
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
              </div>

              <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white border border-gray-200">
                <div className="flex items-start gap-3">
                  <Layers className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-black">Extensions Loaded</p>
                    <p className="text-[11px] text-gray-700">
                      Ctrl+K Command Launcher · ATS PDF Exporter · AI Q&amp;A Drawer
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-200">
              {PORTFOLIO_DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-xl bg-gray-50 border border-gray-200"
                >
                  <div className="text-xl font-bold text-black tracking-tight">{stat.value}</div>
                  <div className="text-[11px] font-semibold text-black">{stat.label}</div>
                  <div className="text-[10px] text-gray-700 truncate">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
