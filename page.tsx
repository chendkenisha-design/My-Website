"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LiveIntegrationsLab } from "@/components/LiveIntegrationsLab";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsAnalytics } from "@/components/SkillsAnalytics";
import { ExperienceEducation } from "@/components/ExperienceEducation";
import { ContactSection } from "@/components/ContactSection";
import { ResumeModal } from "@/components/ResumeModal";
import { AssistantDrawer } from "@/components/AssistantDrawer";
import { CommandPalette } from "@/components/CommandPalette";
import { PORTFOLIO_DATA } from "@/data/resume";

export default function PortfolioPage() {
  const [activeLabTab, setActiveLabTab] = useState<"weather" | "music" | "gym">("weather");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [weatherFileCount, setWeatherFileCount] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white bg-grid-pattern text-black">
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-gray-200">
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onOpenAssistant={() => setAssistantOpen(true)}
          weatherFileCount={weatherFileCount}
        />

        <LiveIntegrationsLab
          activeTab={activeLabTab}
          onTabChange={setActiveLabTab}
          onFilesLoaded={setWeatherFileCount}
        />

        <ProjectsSection onSelectLabTab={setActiveLabTab} />

        <SkillsAnalytics />

        <ExperienceEducation />

        <ContactSection />
      </main>

      <footer className="border-t border-gray-200 py-8 mt-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black">
          <div>
            <span className="text-black font-semibold">{PORTFOLIO_DATA.name}</span> · AI &amp; Data Science · Full-Stack Portfolio
          </div>
          <div className="font-mono text-[11px] text-black">
            Built with Next.js 14 · FastAPI · Recharts · Press <span className="text-blue-600 font-semibold">Ctrl+K</span> for Quick Actions
          </div>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
        onSelectLabTab={setActiveLabTab}
      />
    </div>
  );
}
