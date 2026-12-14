"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/resume";
import { Check, Copy, Github, Linkedin, Mail, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState("Full-Stack / AI Internship or Role");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ id: string; source: string } | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setReceipt(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, topic, message }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.detail || "Could not submit message.");
      }
      setReceipt({ id: json.id, source: json.source || "api" });
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12">
      <div className="rounded-3xl bg-white border border-gray-300 p-6 sm:p-8 lg:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                Full-Stack Contact Endpoint
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mt-1">
                Let&apos;s Build Something Impactful
              </h2>
              <p className="text-xs sm:text-sm text-black leading-relaxed mt-2">
                Messages submitted here hit <code className="font-mono text-blue-600">POST /api/contact</code>,
                persisting directly to the FastAPI SQLite store (or Next.js local store fallback).
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white border border-gray-300">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-gray-700 font-semibold">Email</div>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.email}`}
                      className="text-xs sm:text-sm font-medium text-blue-600 hover:underline truncate block"
                    >
                      {PORTFOLIO_DATA.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", PORTFOLIO_DATA.email)}
                  className="p-2 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-black"
                  title="Copy email"
                >
                  {copiedField === "email" ? (
                    <Check className="w-3.5 h-3.5 text-blue-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white border border-gray-300">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-gray-700 font-semibold">Phone</div>
                    <a
                      href={`tel:${PORTFOLIO_DATA.phone}`}
                      className="text-xs sm:text-sm font-medium text-blue-600 hover:underline block"
                    >
                      {PORTFOLIO_DATA.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", PORTFOLIO_DATA.phone)}
                  className="p-2 rounded-lg bg-white hover:bg-blue-50 border border-gray-300 text-black"
                  title="Copy phone"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-3.5 h-3.5 text-blue-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <a
                href={PORTFOLIO_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white hover:bg-blue-50 border border-gray-300 text-blue-600 hover:underline transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-gray-700 font-semibold">LinkedIn</div>
                    <div className="text-xs sm:text-sm font-medium text-blue-600 truncate">
                      {PORTFOLIO_DATA.linkedinDisplay}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-blue-600 font-semibold">Open &rarr;</span>
              </a>

              <a
                href={PORTFOLIO_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white hover:bg-blue-50 border border-gray-300 text-blue-600 hover:underline transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-gray-700 font-semibold">GitHub Repositories</div>
                    <div className="text-xs sm:text-sm font-medium text-blue-600 truncate">
                      {PORTFOLIO_DATA.githubDisplay}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-blue-600 font-semibold">Open &rarr;</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-black">Your Name *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 focus:border-blue-600 focus:outline-none text-sm text-black placeholder:text-gray-400"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-black">Email Address *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 focus:border-blue-600 focus:outline-none text-sm text-black placeholder:text-gray-400"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-black">Company / Organization</span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="InRisk Labs / Engineering Team"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 focus:border-blue-600 focus:outline-none text-sm text-black placeholder:text-gray-400"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-black">Inquiry Topic</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 focus:border-blue-600 focus:outline-none text-sm text-black"
                >
                  <option>Full-Stack / AI Internship or Role</option>
                  <option>Data Science &amp; Power BI Analytics</option>
                  <option>Project Collaboration</option>
                  <option>Technical Assessment Follow-up</option>
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-black">Message *</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, interview availability, or project feedback..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 focus:border-blue-600 focus:outline-none text-sm text-black placeholder:text-gray-400 resize-none"
              />
            </label>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {receipt && (
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-300 text-black text-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-blue-600" />
                  <span>Message recorded! Receipt ID: <strong className="font-mono">{receipt.id}</strong></span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white border border-blue-300 text-blue-700">
                  {receipt.source}
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Persisting Inquiry..." : "Send Inquiry"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
