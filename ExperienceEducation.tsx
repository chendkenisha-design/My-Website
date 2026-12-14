"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/resume";
import { Award, Briefcase, GraduationCap, ShieldCheck, Trophy } from "lucide-react";

export function ExperienceEducation() {
  return (
    <section id="experience" className="py-12 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Experience */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span>Industry Experience</span>
            </div>
            <h2 className="text-2xl font-bold text-black tracking-tight">Work Experience</h2>
          </div>

          {PORTFOLIO_DATA.experience.map((exp) => (
            <div
              key={exp.role}
              className="rounded-2xl bg-white border border-gray-300 p-6 space-y-4 relative overflow-hidden shadow-sm"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-black">{exp.role}</h3>
                  <p className="text-xs text-gray-700 font-medium mt-0.5">{exp.organization}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-mono text-blue-700 font-semibold">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2.5">
                {exp.highlights.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-black leading-relaxed flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-gray-100 border border-gray-300 text-[11px] font-mono text-black"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Achievements */}
          <div className="space-y-3 pt-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
              <Trophy className="w-4 h-4 text-blue-600" />
              <span>Honors &amp; Competitions</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PORTFOLIO_DATA.achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="rounded-2xl bg-white border border-gray-300 p-4 space-y-2 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <Award className="w-5 h-5 text-blue-600" />
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {ach.rank}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-black">{ach.title}</h4>
                  <p className="text-xs text-black leading-relaxed">{ach.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Academic Background</span>
              </div>
              <h2 className="text-2xl font-bold text-black tracking-tight">Education</h2>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-2xl bg-white border border-gray-300 p-5 space-y-3 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-black">{edu.institution}</h3>
                      <p className="text-xs sm:text-sm text-gray-800 font-medium mt-0.5">{edu.degree}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-xs font-mono font-semibold text-blue-700">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                      <div className="text-[11px] font-mono text-gray-700 mt-1">{edu.period}</div>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {edu.highlights.map((h) => (
                      <li key={h} className="text-xs text-black flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Verified Credentials</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl bg-white border border-gray-300 p-4 flex flex-col justify-between gap-2 hover:border-blue-600 transition-colors shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-blue-600 font-semibold">
                      {cert.issuer}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-gray-100 text-[10px] text-black border border-gray-300">
                      {cert.badge}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-black leading-snug">{cert.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
