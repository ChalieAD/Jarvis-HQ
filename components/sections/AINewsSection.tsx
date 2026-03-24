"use client";

import { useState, useEffect } from "react";
import { getLatestAgentOutput, type AgentOutput, type AINewsSummary } from "@/lib/supabase";

// ── Icons ─────────────────────────────────────────────────────────────────────

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
);

// ── Category metadata ─────────────────────────────────────────────────────────

const CATEGORY_META: Record<string, { label: string; tagColor: string }> = {
  NEW_TOOL:     { label: "New Tool",    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20" },
  TUTORIAL:     { label: "Tutorial",    tagColor: "text-violet-400 bg-violet-400/10 border-violet-400/20" },
  BUSINESS_OPP: { label: "Business",   tagColor: "text-green-400 bg-green-400/10 border-green-400/20" },
  JUST_NEWS:    { label: "News",        tagColor: "text-white/40 bg-white/[0.04] border-white/[0.08]" },
};

// ── Score badge ───────────────────────────────────────────────────────────────

const ScoreBadge = ({ score }: { score: number }) => {
  const color =
    score >= 9 ? "text-orange-400 bg-orange-400/10 border-orange-400/20" :
    score >= 7 ? "text-cyan-400 bg-cyan-400/10 border-cyan-400/20" :
                 "text-white/40 bg-white/[0.04] border-white/[0.08]";
  return (
    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border ${color}`}>
      {score}/10
    </span>
  );
};

const HeatBar = ({ value }: { value: number }) => (
  <div className="flex items-center gap-2">
    <div className="w-16 h-1 rounded-full bg-white/[0.06] overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{
          width: `${(value / 10) * 100}%`,
          background:
            value >= 9 ? "linear-gradient(90deg, #f87171, #ef4444)" :
            value >= 7 ? "linear-gradient(90deg, #22d3ee, #06b6d4)" :
                         "linear-gradient(90deg, #6b7280, #4b5563)",
        }}
      />
    </div>
    <span className="text-[10px] font-mono text-white/30">{value}</span>
  </div>
);

// ── Loading skeleton ──────────────────────────────────────────────────────────

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-white/[0.05] ${className}`} />
);

const LoadingSkeleton = () => (
  <div className="space-y-5 max-w-5xl">
    <div className="grid grid-cols-4 gap-3">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="glass-card rounded-xl p-4 space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-6 w-12" />
          <Skeleton className="h-3 w-16" />
        </div>
      ))}
    </div>
    <div className="rounded-2xl p-5 border border-white/[0.05] space-y-3">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-16 w-full" />
    </div>
    <div className="grid grid-cols-2 gap-3">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="glass-card rounded-xl p-4 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
    </div>
  </div>
);

// ── No data state ─────────────────────────────────────────────────────────────

const NoData = () => (
  <div className="flex flex-col items-center justify-center h-64 text-center">
    <div className="text-4xl mb-4">📭</div>
    <div className="text-white/50 font-semibold mb-1">No data yet</div>
    <div className="text-white/25 text-sm">Agent runs daily at 6am UTC</div>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────

export default function AINewsSection() {
  const [row, setRow] = useState<AgentOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getLatestAgentOutput("ai-news-agent")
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

  const s = row.summary as unknown as AINewsSummary;
  const items = s.top_items ?? [];
  const featured = items[0];
  const rest = items.slice(1);
  const runDate = new Date(row.run_date + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short",
  });
  const topSource = Object.entries(s.sources ?? {}).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const topCategory = Object.entries(s.by_category ?? {}).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const topCategoryLabel = CATEGORY_META[topCategory]?.label ?? topCategory;

  return (
    <div className="space-y-5 max-w-5xl">

      {/* Last updated */}
      <div className="flex items-center justify-end gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 status-live" />
        <span className="text-[11px] text-white/25 font-mono">
          Last run: {runDate} · {s.items_in_report} items · avg score {s.avg_score}/10
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Items Scored",    value: String(s.total_scored),        sub: `${s.items_in_report} in report`, up: true },
          { label: "Avg Score",       value: `${s.avg_score}/10`,           sub: "by LLaMA 3.3 70B",              up: true },
          { label: "Top Source",      value: topSource.replace(" r/artificial", ""), sub: `${s.sources?.[topSource] ?? 0} items`, up: true },
          { label: "Action Required", value: String(s.action_required),     sub: "items flagged today",            up: s.action_required > 0 },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-1.5">
              {stat.label}
            </div>
            <div className="text-lg font-bold text-white">{stat.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUpIcon />
              <span className="text-[10px] text-cyan-400 font-medium">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Featured item */}
      {featured && (() => {
        const meta = CATEGORY_META[featured.category] ?? CATEGORY_META.JUST_NEWS;
        return (
          <a
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl p-5 border border-cyan-400/10 relative overflow-hidden group transition-all duration-300 hover:border-cyan-400/20 cursor-pointer"
            style={{ background: "linear-gradient(135deg, rgba(34,211,238,0.04) 0%, rgba(0,0,0,0) 60%)" }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 pointer-events-none" style={{ background: "radial-gradient(circle, #22d3ee, transparent 70%)", transform: "translate(30%, -30%)" }} />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[9px] font-bold tracking-[0.2em] text-cyan-400 uppercase bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded-full">
                  Top Story
                </span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${meta.tagColor}`}>
                  {meta.label}
                </span>
                {featured.action_required && (
                  <span className="text-[9px] font-bold text-orange-400 bg-orange-400/10 border border-orange-400/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Action
                  </span>
                )}
                <ScoreBadge score={featured.score} />
              </div>
              <h2 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200 leading-snug">
                {featured.title}
              </h2>
              <div className="flex items-center justify-between mt-3">
                <HeatBar value={featured.score} />
                <span className="flex items-center gap-1.5 text-[11px] text-cyan-400 font-medium">
                  Read full story <ExternalLinkIcon />
                </span>
              </div>
            </div>
          </a>
        );
      })()}

      {/* News grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {rest.map((item, i) => {
            const meta = CATEGORY_META[item.category] ?? CATEGORY_META.JUST_NEWS;
            return (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-4 group hover:border-white/[0.12] transition-all duration-200 block"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${meta.tagColor}`}>
                      {meta.label}
                    </span>
                    {item.action_required && (
                      <span className="text-[9px] font-bold text-orange-400 uppercase tracking-wider">⚡ ACT</span>
                    )}
                  </div>
                  <ScoreBadge score={item.score} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-3 leading-snug group-hover:text-white/90 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between">
                  <HeatBar value={item.score} />
                  <span className="text-[11px] text-cyan-400 flex items-center gap-1">
                    Read <ExternalLinkIcon />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}

      {/* Category breakdown ticker */}
      <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] py-2.5 px-4">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-[9px] font-bold tracking-[0.15em] text-cyan-400 uppercase border-r border-white/[0.08] pr-4 shrink-0">
            BREAKDOWN
          </span>
          {Object.entries(s.by_category ?? {}).map(([cat, count]) => {
            const meta = CATEGORY_META[cat] ?? CATEGORY_META.JUST_NEWS;
            return (
              <span key={cat} className={`text-[11px] font-medium flex items-center gap-1.5 ${meta.tagColor.split(" ")[0]}`}>
                {meta.label}
                <span className="font-mono text-white/30">{count}</span>
              </span>
            );
          })}
          <span className="ml-auto text-[10px] text-white/20 font-mono">
            {Object.entries(s.sources ?? {}).map(([src, n]) => `${src.replace(" r/artificial", "")}: ${n}`).join(" · ")}
          </span>
        </div>
      </div>
    </div>
  );
}
