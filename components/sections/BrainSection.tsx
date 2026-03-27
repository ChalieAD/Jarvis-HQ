"use client";

import { useState, useEffect } from "react";
import { getLatestAgentOutput, queueTask, type AgentOutput, type BrainSummary } from "@/lib/supabase";

// ── Icons ─────────────────────────────────────────────────────────────────────

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M9.5 2a2.5 2.5 0 0 1 5 0v.5A2.5 2.5 0 0 1 12 5a2.5 2.5 0 0 1-2.5-2.5V2z" />
    <path d="M5 8.5A3.5 3.5 0 0 1 8.5 5h7A3.5 3.5 0 0 1 19 8.5v.5a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 9v-.5z" />
    <path d="M5 13a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4" />
    <path d="M9 17v3M15 17v3" />
  </svg>
);

const ZapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const CandleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M9 4v2M9 18v2M15 2v4M15 16v6" />
    <rect x="6" y="6" width="6" height="12" rx="1" />
    <rect x="12" y="4" width="6" height="12" rx="1" />
  </svg>
);

// ── Execute button ────────────────────────────────────────────────────────────

type ExecState = "idle" | "loading" | "done" | "error";

const ExecuteButton = ({ action }: { action: string }) => {
  const [state, setState] = useState<ExecState>("idle");

  const handleClick = async () => {
    setState("loading");
    const { error } = await queueTask(action, "brain-agent");
    setState(error ? "error" : "done");
  };

  if (state === "done") return (
    <span className="text-[10px] font-mono text-green-400 shrink-0">queued</span>
  );
  if (state === "error") return (
    <span className="text-[10px] font-mono text-red-400 shrink-0">failed</span>
  );

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading"}
      className="shrink-0 text-[10px] font-semibold px-2.5 py-1 rounded-lg border border-violet-400/20 text-violet-400 bg-violet-400/5 hover:bg-violet-400/10 hover:border-violet-400/40 transition-all duration-150 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
    >
      {state === "loading" ? "..." : "Execute"}
    </button>
  );
};

// ── Loading skeleton ──────────────────────────────────────────────────────────

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-white/[0.05] ${className}`} />
);

const LoadingSkeleton = () => (
  <div className="space-y-5 max-w-5xl">
    <div className="rounded-2xl p-6 border border-white/[0.05] space-y-3">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-4/5" />
    </div>
    <div className="rounded-xl p-5 border border-white/[0.05] space-y-3">
      <Skeleton className="h-3 w-20" />
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex gap-3">
          <Skeleton className="h-6 w-6 rounded-full shrink-0" />
          <Skeleton className="h-6 flex-1" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className="rounded-xl p-5 border border-white/[0.05] space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <div className="rounded-xl p-5 border border-white/[0.05] space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  </div>
);

const NoData = () => (
  <div className="flex flex-col items-center justify-center h-64 text-center">
    <div className="text-4xl mb-4">🧠</div>
    <div className="text-white/50 font-semibold mb-1">No brief yet</div>
    <div className="text-white/25 text-sm">Brain agent runs daily at 9am UTC</div>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────

export default function BrainSection() {
  const [row, setRow] = useState<AgentOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getLatestAgentOutput("brain-agent")
      .then((data) => setRow(data))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton />;

  if (error) return (
    <div className="flex items-center justify-center h-64 text-red-400 text-sm">
      Failed to load: {error}
    </div>
  );

  if (!row) return <NoData />;

  const s = row.summary as unknown as BrainSummary;
  const runDate = new Date(row.run_date + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short",
  });

  return (
    <div className="space-y-5 max-w-5xl">

      {/* Last updated */}
      <div className="flex items-center justify-end gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 status-live" />
        <span className="text-[11px] text-white/25 font-mono">
          Last brief: {runDate} · 9am UTC
        </span>
      </div>

      {/* Day summary */}
      <div
        className="rounded-2xl p-6 border border-violet-400/10 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(167,139,250,0.05) 0%, rgba(0,0,0,0) 60%)" }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.04] pointer-events-none"
          style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)", transform: "translate(30%, -30%)" }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <BrainIcon />
            <span className="text-[9px] font-bold tracking-[0.2em] text-violet-400 uppercase bg-violet-400/10 border border-violet-400/20 px-2 py-0.5 rounded-full">
              Daily Brief
            </span>
          </div>
          <p className="text-base font-semibold text-white leading-relaxed">
            {s.summary}
          </p>
        </div>
      </div>

      {/* Top 3 actions */}
      <div className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <ZapIcon />
          <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
            Top Actions Today
          </span>
        </div>
        <ol className="space-y-3">
          {s.top_actions.map((action, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-violet-400/10 border border-violet-400/20 flex items-center justify-center text-[11px] font-bold text-violet-400 font-mono mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-white/80 leading-relaxed flex-1">{action}</span>
              <ExecuteButton action={action} />
            </li>
          ))}
        </ol>
      </div>

      {/* Tool updates + market opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Tool updates */}
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <WrenchIcon />
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
              Tool Updates
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">{s.tool_updates}</p>
        </div>

        {/* Market opportunities */}
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <CandleIcon />
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
              Market Opportunities
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">{s.market_opportunities}</p>
        </div>

      </div>
    </div>
  );
}
