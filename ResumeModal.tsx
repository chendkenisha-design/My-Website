"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/resume";
import { buildAtsResumeText } from "@/lib/portfolio-engine";
import { Check, Copy, Download, Printer, X } from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopyAts = async () => {
    try {
      await navigator.clipboard.writeText(buildAtsResumeText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard ignored
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildAtsResumeText()], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Nisha_Nagendra_Chendke_ATS_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[90vh] bg-white border border-gray-300 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 bg-gray-50">
          <div>
            <h3 className="text-sm font-bold text-black">Interactive ATS Resume &amp; PDF Exporter</h3>
            <p className="text-[11px] text-gray-700">Print as PDF or copy ATS-optimized plain text</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAts}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-xs font-medium text-black"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-blue-600" /> : <Copy className="w-3.5 h-3.5 text-blue-600" />}
              <span>{copied ? "Copied ATS Text" : "Copy ATS Text"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-xs font-medium text-black"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Download .TXT</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-200 text-black"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 bg-white text-slate-900" id="ats-printable-resume">
          <header className="border-b-2 border-slate-900 pb-4 mb-5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              {PORTFOLIO_DATA.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 mt-1 flex flex-wrap gap-x-4 gap-y-1">
              <span>{PORTFOLIO_DATA.email}</span>
              <span>{PORTFOLIO_DATA.phone}</span>
              <span>{PORTFOLIO_DATA.linkedinDisplay}</span>
              <span>{PORTFOLIO_DATA.githubDisplay}</span>
            </p>
          </header>

          <section className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Objective
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{PORTFOLIO_DATA.objective}</p>
          </section>

          <section className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Skills
            </h2>
            <div className="space-y-1 text-xs sm:text-sm text-slate-800">
              {PORTFOLIO_DATA.skillGroups.map((g) => (
                <div key={g.category}>
                  <strong className="font-semibold">{g.category}:</strong> {g.items.join(", ")}
                </div>
              ))}
            </div>
          </section>

          <section className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              {PORTFOLIO_DATA.education.map((e) => (
                <div key={e.institution} className="flex flex-wrap justify-between gap-2">
                  <div>
                    <div className="font-bold text-slate-900">{e.institution}</div>
                    <div className="text-slate-700">{e.degree}</div>
                  </div>
                  <div className="text-right text-slate-700">
                    <div>{e.period}</div>
                    <div className="font-semibold">
                      {e.scoreLabel}: {e.scoreValue}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Experience
            </h2>
            {PORTFOLIO_DATA.experience.map((exp) => (
              <div key={exp.role} className="text-xs sm:text-sm">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{exp.role}</span>
                  <span>{exp.period}</span>
                </div>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-700">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Projects
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm">
              {PORTFOLIO_DATA.projects.map((p) => (
                <div key={p.id}>
                  <div className="font-bold text-slate-900">
                    {p.title} <span className="font-normal text-slate-600">({p.stack.join(", ")})</span>
                  </div>
                  <p className="text-slate-700">{p.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Certifications
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                {PORTFOLIO_DATA.certifications.map((c) => (
                  <li key={c.title}>
                    {c.title} – {c.issuer}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Achievements
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                {PORTFOLIO_DATA.achievements.map((a) => (
                  <li key={a.title}>{a.title}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
