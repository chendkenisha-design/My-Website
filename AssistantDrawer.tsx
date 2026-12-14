"use client";

import React, { useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  citations?: string[];
}

interface AssistantDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_QUESTIONS = [
  "Summarize Nisha's Software Development Internship",
  "Tell me about the Weather Explorer integration",
  "What AI & ML projects has she built?",
  "What is her education & CGPA?",
];

export function AssistantDrawer({ open, onClose }: AssistantDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm Nisha's Portfolio AI Guide. Ask me anything about her B.Tech AI & Data Science background, Software Development Internship, Power BI & SQL work, or full-stack ML projects.",
      citations: ["Grounded in Resume & Workspace"],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const sendQuestion = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const json = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: json.answer || "Could not retrieve answer.",
          citations: json.citations || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Connection error while querying portfolio assistant." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white border-l border-gray-300 h-full flex flex-col shadow-2xl">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-black flex items-center gap-1.5">
                <span>Recruiter AI Assistant</span>
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              </h3>
              <p className="text-[11px] text-gray-700">POST /api/assistant · Instant Q&amp;A</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white font-medium"
                    : "bg-gray-100 border border-gray-300 text-black"
                }`}
              >
                {msg.text}
              </div>
              {msg.citations && msg.citations.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {msg.citations.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-[10px] font-mono text-blue-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="text-xs font-mono text-blue-600 animate-pulse">Analyzing resume &amp; projects...</div>
          )}
        </div>

        <div className="p-3 border-t border-gray-200 space-y-3 bg-white">
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-[11px] text-blue-600 font-medium text-left transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects, or CGPA..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 focus:border-blue-600 focus:outline-none text-xs text-black placeholder:text-gray-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
