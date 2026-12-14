"use client";

import React from "react";
import { Terminal, FileText, Bot, Command, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenResume: () => void;
  onOpenAssistant: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#live-lab", label: "Live Lab" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills & BI" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ onOpenResume, onOpenAssistant, onOpenCommandPalette }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#overview" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-black flex items-center gap-1.5">
              <span>Nisha Chendke</span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-gray-100 text-black border border-gray-300">
                AI &amp; FS
              </span>
            </div>
            <p className="text-[11px] text-black hidden sm:block">AI &amp; Data Science · Full-Stack</p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Open Command Palette (Ctrl+K)"
            className="hidden md:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-xs text-black transition-colors"
          >
            <Command className="w-3.5 h-3.5 text-black" />
            <span className="font-mono text-[11px] text-black">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-xs font-semibold text-black transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Ask AI</span>
            <Sparkles className="w-3 h-3 hidden sm:inline" />
          </button>
        </div>
      </div>
    </header>
  );
}
