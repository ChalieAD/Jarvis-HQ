"use client";

import { useState, useEffect } from "react";
import { getLatestAgentOutput, type AgentOutput, type CandleIntelSummary } from "@/lib/supabase";

// ── Icons ─────────────────────────────────────────────────────────────────────

const ZapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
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
      <Skeleton className="h-4 w-48" />
      <div className="grid grid-cols-5 gap-3 mt-4">
        {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
      </div>
    </div>
    <Skeleton className="h-40 rounded-xl" />
  </div>
);

const NoData = () => (
  <div className="flex flex-col items-center justify-center h-64 text-center">
    <div className="text-4xl mb-4">🕯️</div>
    <div className="text-white/50 font-semibold mb-1">No data yet</div>
    <div className="text-white/25 text-sm">Agent runs daily at 7am UTC</div>
  </div>
);

// ── Price tier bar ────────────────────────────────────────────────────────────

const TierBar = ({ label, count, total, color }: { label: string; count: number; total: number; color: string }) => {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px]">
        <span className="text-white/40">{label}</span>
        <span className="font-mono text-white/50">{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="text-[10px] text-white/25 font-mono">{count} products</div>
    </div>
  );
};

// ── Main component ────────────────────────────────────────────────────────────

export default function CandleIntelSection() {
  const [row, setRow] = useState<AgentOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getLatestAgentOutput("candle-intel")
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

  const s = row.summary as unknown as CandleIntelSummary;
  const stores = Object.entries(s.store_summaries ?? {});
  const tiers = s.price_tiers ?? {};
  const totalTiered = Object.values(tiers).reduce((a, b) => a + b, 0);
  const runDate = new Date(row.run_date + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short",
  });

  const kpiStats = [
    { label: "Products Tracked", value: String(s.total_products),           sub: `${s.total_stores} stores`,           color: "text-green-400" },
    { label: "New Drops (30d)",  value: String(s.total_new_drops),           sub: `Most active: ${s.most_active_store?.split(" ")[0] ?? "—"}`, color: "text-cyan-400" },
    { label: "Market Avg Price", value: `$${s.market_avg_price?.toFixed(2) ?? "—"}`, sub: "across all stores", color: "text-green-400" },
    { label: "Most Active",      value: s.most_active_store?.split(" ")[0] ?? "—", sub: "most new drops",  color: "text-amber-400" },
  ];

  return (
    <div className="space-y-5 max-w-5xl">

      {/* Last updated */}
      <div className="flex items-center justify-end gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 status-live" />
        <span className="text-[11px] text-white/25 font-mono">
          Last run: {runDate} · {s.total_products} products · {s.total_stores} competitors
        </span>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-3">
        {kpiStats.map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-1.5">
              {stat.label}
            </div>
            <div className="text-lg font-bold text-white">{stat.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUpIcon />
              <span className={`text-[10px] font-medium ${stat.color}`}>{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Store breakdown */}
      <div
        className="rounded-2xl p-5 border border-green-400/10 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(74,222,128,0.03) 0%, rgba(0,0,0,0) 60%)" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <ZapIcon />
          <h2 className="text-sm font-bold text-white">Competitor Breakdown</h2>
          <span className="ml-auto text-[10px] text-white/25 font-mono">Daily 7am UTC</span>
        </div>

        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(stores.length, 5)}, 1fr)` }}>
          {stores.map(([name, data]) => {
            const shortName = name.split(" ")[0]; // First word
            const newPct = data.total_products > 0 ? Math.round((data.new_last_30d / data.total_products) * 100) : 0;
            return (
              <div key={name} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 space-y-2">
                <div className="text-xs font-semibold text-white truncate" title={name}>{shortName}</div>
                <div className="space-y-1.5">
                  <div>
                    <div className="text-[9px] text-white/25 uppercase tracking-wider mb-0.5">Products</div>
                    <div className="text-sm font-bold font-mono text-white">{data.total_products}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-white/25 uppercase tracking-wider mb-0.5">Avg Price</div>
                    <div className="text-sm font-bold font-mono text-green-400">
                      {data.avg_price != null ? `$${data.avg_price.toFixed(0)}` : "—"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] text-white/25 uppercase tracking-wider mb-0.5">New Drops</div>
                    <div className="flex items-center gap-1">
                      <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full rounded-full bg-green-400" style={{ width: `${Math.min(newPct * 3, 100)}%` }} />
                      </div>
                      <span className="text-[10px] font-mono text-white/40">{data.new_last_30d}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Price tier distribution */}
      <div className="glass-card rounded-xl p-5">
        <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">
          Price Tier Distribution
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          <TierBar label="Budget  (< $25)"    count={tiers.budget_under_25 ?? 0}   total={totalTiered} color="#10b981" />
          <TierBar label="Mid  ($25 – $50)"   count={tiers.mid_25_to_50 ?? 0}      total={totalTiered} color="#3b82f6" />
          <TierBar label="Premium  ($50 – $100)" count={tiers.premium_50_to_100 ?? 0} total={totalTiered} color="#8b5cf6" />
          <TierBar label="Luxury  ($100+)"    count={tiers.luxury_100_plus ?? 0}   total={totalTiered} color="#f59e0b" />
        </div>
      </div>

      {/* Store table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white/70">Full Competitor Table</h3>
          <span className="text-[10px] text-white/25 font-mono">Shopify /products.json · {s.total_products} products</span>
        </div>
        <div className="rounded-xl border border-white/[0.05] overflow-hidden">
          <div className="grid grid-cols-[1fr,90px,90px,100px] gap-4 px-4 py-2.5 text-[10px] font-semibold text-white/25 uppercase tracking-widest bg-white/[0.02] border-b border-white/[0.04]">
            <span>Store</span>
            <span className="text-right">Products</span>
            <span className="text-right">Avg Price</span>
            <span className="text-right">New Drops</span>
          </div>
          {stores.map(([name, data], i) => (
            <div
              key={name}
              className={`grid grid-cols-[1fr,90px,90px,100px] gap-4 px-4 py-3 items-center hover:bg-white/[0.02] transition-all duration-150 ${
                i < stores.length - 1 ? "border-b border-white/[0.03]" : ""
              }`}
            >
              <div className="text-sm font-medium text-white">{name}</div>
              <div className="text-sm font-mono text-white/60 text-right">{data.total_products}</div>
              <div className="text-sm font-mono text-green-400 text-right font-semibold">
                {data.avg_price != null ? `$${data.avg_price.toFixed(2)}` : "—"}
              </div>
              <div className="text-right">
                <span className={`text-sm font-mono font-bold ${data.new_last_30d > 0 ? "text-cyan-400" : "text-white/25"}`}>
                  {data.new_last_30d > 0 ? `+${data.new_last_30d}` : "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
