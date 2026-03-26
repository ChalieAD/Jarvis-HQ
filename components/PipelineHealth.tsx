"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// ── Types ─────────────────────────────────────────────────────────────────────

type Status = "green" | "amber" | "red" | "unknown";

type AgentHealth = {
  name: string;
  label: string;
  timeLabel: string;
  hoursAgo: number | null;
  status: Status;
};

// ── Constants ─────────────────────────────────────────────────────────────────

const AGENTS = [
  { name: "ai-news-agent", label: "AI News" },
  { name: "candle-intel", label: "Candle Intel" },
];

const DOT_COLOR: Record<Status, string> = {
  green:   "bg-green-400",
  amber:   "bg-amber-400",
  red:     "bg-red-400",
  unknown: "bg-white/20",
};

const TEXT_COLOR: Record<Status, string> = {
  green:   "text-green-400",
  amber:   "text-amber-400",
  red:     "text-red-400",
  unknown: "text-white/25",
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function getStatus(hoursAgo: number | null): Status {
  if (hoursAgo === null) return "unknown";
  if (hoursAgo < 25) return "green";
  if (hoursAgo < 48) return "amber";
  return "red";
}

function toRelativeLabel(isoString: string): { hoursAgo: number; label: string } {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const h = diffMs / 3_600_000;
  if (h < 1) return { hoursAgo: h, label: `${Math.floor(diffMs / 60_000)}m ago` };
  if (h < 24) return { hoursAgo: h, label: `${Math.floor(h)}h ago` };
  return { hoursAgo: h, label: `${Math.floor(h / 24)}d ago` };
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function PipelineHealth({ collapsed }: { collapsed: boolean }) {
  const [health, setHealth] = useState<AgentHealth[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHealth() {
      const results = await Promise.all(
        AGENTS.map(async ({ name, label }) => {
          const { data } = await supabase
            .from("agent_outputs")
            .select("created_at")
            .eq("agent_name", name)
            .order("created_at", { ascending: false })
            .limit(1)
            .single();

          if (!data) {
            return { name, label, timeLabel: "never", hoursAgo: null, status: "unknown" as Status };
          }

          const { hoursAgo, label: timeLabel } = toRelativeLabel(data.created_at);
          return { name, label, timeLabel, hoursAgo, status: getStatus(hoursAgo) };
        })
      );
      setHealth(results);
      setLoading(false);
    }

    fetchHealth();
  }, []);

  // ── Collapsed: show two stacked status dots only
  if (collapsed) {
    return (
      <div className="px-0 py-4 border-t border-white/[0.04] flex flex-col items-center gap-2">
        {loading
          ? AGENTS.map((a) => (
              <span key={a.name} className="w-1.5 h-1.5 rounded-full bg-white/10 animate-pulse" />
            ))
          : health.map((a) => (
              <span
                key={a.name}
                title={`${a.label}: ${a.timeLabel}`}
                className={`w-1.5 h-1.5 rounded-full ${DOT_COLOR[a.status]}`}
              />
            ))}
      </div>
    );
  }

  // ── Expanded: full health panel
  return (
    <div className="px-4 py-4 border-t border-white/[0.04] space-y-2">
      <span className="text-[9px] font-semibold tracking-[0.2em] text-white/20 uppercase">
        Pipeline Health
      </span>

      {loading ? (
        <>
          <div className="animate-pulse h-3 w-36 bg-white/[0.05] rounded" />
          <div className="animate-pulse h-3 w-36 bg-white/[0.05] rounded" />
        </>
      ) : (
        health.map((agent) => (
          <div key={agent.name} className="flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_COLOR[agent.status]} ${
                agent.status === "green" ? "status-live" : ""
              }`}
            />
            <span className="text-[11px] text-white/50 flex-1 truncate">{agent.label}</span>
            <span className={`text-[10px] font-mono ${TEXT_COLOR[agent.status]}`}>
              {agent.timeLabel}
            </span>
          </div>
        ))
      )}

      <div className="text-[10px] text-white/15 font-mono pt-0.5">v2.4.1 · Jarvis HQ</div>
    </div>
  );
}
