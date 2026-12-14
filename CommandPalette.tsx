"use client";

import React, { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/resume";
import { Bot, CloudSun, Copy, Dumbbell, FileText, Music, Search, X } from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenAssistant: () => void;
  onSelectLabTab: (tab: "weather" | "music" | "gym") => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenResume,
  onOpenAssistant,
  onSelectLabTab,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const actions = [
    {
      id: "lab-weather",
      label: "Open Weather Explorer Live Integration",
      category: "Live Lab",
      icon: <CloudSun className="w-4 h-4 text-blue-600" />,
      run: () => {
        onSelectLabTab("weather");
        document.getElementById("live-lab")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "lab-music",
      label: "Launch AI Music Recommender (ML Demo)",
      category: "Live Lab",
      icon: <Music className="w-4 h-4 text-blue-600" />,
      run: () => {
        onSelectLabTab("music");
        document.getElementById("live-lab")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "lab-gym",
      label: "Open Gym Management MERN Preview",
      category: "Live Lab",
      icon: <Dumbbell className="w-4 h-4 text-blue-600" />,
      run: () => {
        onSelectLabTab("gym");
        document.getElementById("live-lab")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "open-assistant",
      label: "Ask Recruiter AI Assistant",
      category: "Extension",
      icon: <Bot className="w-4 h-4 text-blue-600" />,
      run: () => {
        onClose();
        onOpenAssistant();
      },
    },
    {
      id: "open-resume",
      label: "Open Interactive ATS Resume / Print PDF",
      category: "Extension",
      icon: <FileText className="w-4 h-4 text-blue-600" />,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: "copy-email",
      label: `Copy Email (${PORTFOLIO_DATA.email})`,
      category: "Quick Copy",
      icon: <Copy className="w-4 h-4 text-blue-600" />,
      run: async () => {
        await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
        setStatus("Email copied to clipboard!");
        setTimeout(() => {
          setStatus(null);
          onClose();
        }, 700);
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/45 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl bg-white border border-gray-300 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
          <Search className="w-4 h-4 text-blue-600" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to an integration..."
            className="flex-1 bg-transparent text-sm text-black placeholder:text-gray-400 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="text-black hover:text-blue-600">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.run}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-blue-50 text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span className="text-xs sm:text-sm font-medium text-black">{item.label}</span>
              </div>
              <span className="text-[10px] font-mono uppercase text-blue-700 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                {item.category}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="p-4 text-center text-xs text-gray-700">No matching commands.</div>
          )}
        </div>

        {status && (
          <div className="px-4 py-2 bg-blue-50 border-t border-blue-200 text-xs text-blue-700 font-mono">
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
