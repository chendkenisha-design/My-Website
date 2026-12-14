"use client";

import React from "react";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/resume";
import { ArrowUpRight, ExternalLink, FolderGit2, Github, Layers, Sparkles } from "lucide-react";

interface ProjectsSectionProps {
  onSelectLabTab: (tab: ProjectItem["labTab"]) => void;
}

export function ProjectsSection({ onSelectLabTab }: ProjectsSectionProps) {
  const handleLaunch = (tab: ProjectItem["labTab"]) => {
    onSelectLabTab(tab);
    const el = document.getElementById("live-lab");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-2">
            <FolderGit2 className="w-4 h-4 text-blue-600" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
            Full-Stack &amp; AI Projects
          </h2>
        </div>
        <p className="text-xs text-black max-w-md">
          Every project below has an interactive live integration or simulation inside the Live Integrations Lab.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.projects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl bg-white border border-gray-300 p-6 flex flex-col justify-between hover:border-blue-600 transition-all group shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-gray-100 text-black border border-gray-300">
                  {project.category}
                </span>
                <Layers className="w-4 h-4 text-gray-500 group-hover:text-blue-600 transition-colors" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-black leading-snug">{project.title}</h3>
                <p className="text-xs text-gray-700 mt-1 font-medium">{project.subtitle}</p>
              </div>

              <p className="text-xs sm:text-sm text-black leading-relaxed">{project.description}</p>

              <ul className="space-y-2 pt-1">
                {project.highlights.map((h) => (
                  <li key={h} className="text-xs text-black flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {project.metrics.map((m) => (
                  <div key={m.label} className="p-2 rounded-lg bg-gray-50 border border-gray-200 text-center">
                    <div className="text-xs font-bold text-black">{m.value}</div>
                    <div className="text-[10px] text-gray-700">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-gray-100 border border-gray-300 text-[11px] font-mono text-black"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={project.livePath}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white shadow-sm transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Live Project (New Tab)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => handleLaunch(project.labTab)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 border border-gray-300 text-xs font-semibold text-black transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>Preview in Live Lab</span>
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 border border-gray-300 hover:border-blue-600 text-xs font-semibold text-blue-600 hover:underline transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-blue-600" />
                  <span>GitHub Repository ({PORTFOLIO_DATA.githubHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
