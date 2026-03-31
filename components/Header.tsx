"use client";

import { Section } from "@/app/page";

const sectionMeta: Record<Section, { title: string; subtitle: string; color: string }> = {
  "brain": {
    title: "Brain Brief",
    subtitle: "Daily action brief synthesised from all agents — 9am UTC",
    color: "text-violet-400",
  },
  "ai-news": {
    title: "AI News",
    subtitle: "Latest intelligence from AI research & industry",
    color: "text-cyan-400",
  },
  "candle-intel": {
    title: "Candle Intel",
    subtitle: "Competitor intelligence — 5 stores, 490+ products, daily 7am UTC",
    color: "text-green-400",
  },
  "resell-radar": {
    title: "ResellRadar",
    subtitle: "Hot resell opportunities & profit margins",
    color: "text-violet-400",
  },
  "upwork-jobs": {
    title: "Upwork Jobs",
    subtitle: "High-value freelance opportunities curated by AI",
    color: "text-amber-400",
  },
  "ai-debate": {
    title: "AI Debate",
    subtitle: "Ask a question — Claude, GPT-4o & Gemini answer, then Claude judges",
    color: "text-blue-400",
  },
};

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

const TerminalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

interface HeaderProps {
  activeSection: Section;
  time: Date;
}

export default function Header({ activeSection, time }: HeaderProps) {
  const meta = sectionMeta[activeSection];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <header
      className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-white/[0.04] relative"
      style={{ background: "rgba(3,3,3,0.8)", backdropFilter: "blur(20px)" }}
    >
      {/* Bottom border glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-50"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06) 20%, rgba(255,255,255,0.06) 80%, transparent)",
        }}
      />

      {/* Left: Section title */}
      <div className="flex items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className={`text-lg font-bold tracking-tight ${meta.color}`}>
              {meta.title}
            </h1>
            <span className="flex items-center gap-1 text-[10px] font-mono font-medium text-white/30 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full">
              <span className="w-1 h-1 rounded-full bg-green-400 inline-block status-live" />
              LIVE
            </span>
          </div>
          <p className="text-xs text-white/30 font-medium mt-0.5">{meta.subtitle}</p>
        </div>
      </div>

      {/* Right: Controls + Clock */}
      <div className="flex items-center gap-3">
        {/* System status pills */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.05]">
            <TerminalIcon />
            <span className="text-[11px] font-mono text-white/40">sys.nominal</span>
          </div>
        </div>

        <button
          aria-label="Refresh data"
          className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/[0.12] hover:bg-white/[0.06] transition-all duration-200 cursor-pointer"
        >
          <RefreshIcon />
        </button>

        <button
          aria-label="Notifications"
          className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/[0.12] hover:bg-white/[0.06] transition-all duration-200 cursor-pointer relative"
        >
          <BellIcon />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-cyan-400" />
        </button>

        {/* Clock */}
        <div className="text-right border-l border-white/[0.06] pl-3">
          <div className="font-mono text-sm font-semibold text-white/70 tracking-wider">
            {formatTime(time)}
          </div>
          <div className="font-mono text-[10px] text-white/25 tracking-wider">
            {formatDate(time)}
          </div>
        </div>
      </div>
    </header>
  );
}
