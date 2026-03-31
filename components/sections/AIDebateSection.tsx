"use client";

import { useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface DebateResult {
  claude: string;
  gpt4o: string;
  gemini: string;
  judge: string;
}

interface ParsedJudge {
  agreements: string[];
  disagreements: string[];
  synthesis: string;
}

// ── Judge output parser ───────────────────────────────────────────────────────

function parseJudge(text: string): ParsedJudge {
  const section = (label: string) => {
    const re = new RegExp(String.raw`${label}\s*\n([\s\S]*?)(?=\n[A-Z]{3,}\n|$)`, "i");
    const m = text.match(re);
    return m ? m[1].trim() : "";
  };

  const toPoints = (block: string) =>
    block
      .split("\n")
      .map((l) => l.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);

  return {
    agreements: toPoints(section("AGREEMENTS")),
    disagreements: toPoints(section("DISAGREEMENTS")),
    synthesis: section("SYNTHESIS") || text,
  };
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-white/[0.05] ${className ?? ""}`} />
);

const ModelSkeleton = () => (
  <div className="space-y-2.5">
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-5/6" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-4/5" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-3/4" />
  </div>
);

// ── Model card ────────────────────────────────────────────────────────────────

interface ModelCardProps {
  name: string;
  label: string;
  color: string;
  borderColor: string;
  glowColor: string;
  text: string;
  isLoading: boolean;
}

const ModelCard = ({ name, label, color, borderColor, glowColor, text, isLoading }: ModelCardProps) => (
  <div
    className="flex-1 min-w-0 rounded-2xl p-5 flex flex-col gap-3"
    style={{
      background: "rgba(255,255,255,0.02)",
      border: `1px solid ${borderColor}`,
      boxShadow: isLoading ? `0 0 20px ${glowColor}` : undefined,
    }}
  >
    {/* Model header */}
    <div className="flex items-center gap-2 shrink-0">
      <div
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: color, boxShadow: `0 0 6px ${color}` }}
      />
      <span className="text-[11px] font-semibold tracking-widest uppercase" style={{ color }}>
        {name}
      </span>
      <span className="text-[10px] text-white/20 font-mono">{label}</span>
    </div>

    {/* Response */}
    <div className="text-sm text-white/70 leading-relaxed font-light min-h-[80px]">
      {isLoading ? (
        <ModelSkeleton />
      ) : text ? (
        <p className="whitespace-pre-wrap">{text}</p>
      ) : (
        <p className="text-white/20 italic">Waiting...</p>
      )}
    </div>
  </div>
);

// ── Judge verdict ─────────────────────────────────────────────────────────────

const JudgeVerdict = ({ judge, isLoading }: { judge: string; isLoading: boolean }) => {
  if (isLoading) {
    return (
      <div
        className="rounded-2xl p-6 space-y-4"
        style={{
          background: "rgba(251,191,36,0.03)",
          border: "1px solid rgba(251,191,36,0.15)",
          boxShadow: "0 0 30px rgba(251,191,36,0.05)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] font-semibold tracking-widest uppercase text-amber-400">
            Judge&apos;s Verdict
          </span>
          <span className="text-[10px] text-white/20 font-mono">Claude</span>
        </div>
        <div className="space-y-2.5">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </div>
    );
  }

  if (!judge) return null;

  const { agreements, disagreements, synthesis } = parseJudge(judge);

  // If parser found nothing, show raw judge output
  const showRaw = agreements.length === 0 && disagreements.length === 0 && !synthesis;

  return (
    <div
      className="rounded-2xl p-6 space-y-5"
      style={{
        background: "rgba(251,191,36,0.03)",
        border: "1px solid rgba(251,191,36,0.15)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" style={{ boxShadow: "0 0 6px #fbbf24" }} />
        <span className="text-[11px] font-semibold tracking-widest uppercase text-amber-400">
          Judge&apos;s Verdict
        </span>
        <span className="text-[10px] text-white/20 font-mono">Claude · synthesis</span>
      </div>

      {showRaw ? (
        <p className="text-sm text-white/70 leading-relaxed whitespace-pre-wrap">{judge}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Agreements */}
            {agreements.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-green-400/70">
                  ✓ Where they agreed
                </p>
                <ul className="space-y-1.5">
                  {agreements.map((a, i) => (
                    <li key={i} className="flex gap-2 text-sm text-white/60 leading-relaxed">
                      <span className="text-green-400/50 shrink-0 mt-0.5">·</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Disagreements */}
            {disagreements.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-red-400/70">
                  ≠ Where they differed
                </p>
                <ul className="space-y-1.5">
                  {disagreements.map((d, i) => (
                    <li key={i} className="flex gap-2 text-sm text-white/60 leading-relaxed">
                      <span className="text-red-400/50 shrink-0 mt-0.5">·</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Synthesis */}
          {synthesis && (
            <div className="space-y-2.5 pt-2 border-t border-white/[0.05]">
              <p className="text-[10px] font-semibold tracking-widest uppercase text-amber-400/70">
                ★ Best answer
              </p>
              <p className="text-sm text-white/75 leading-relaxed whitespace-pre-wrap">{synthesis}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// ── Main component ────────────────────────────────────────────────────────────

export default function AIDebateSection() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<DebateResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDebate = async () => {
    if (!question.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? `HTTP ${res.status}`);
      }
      const data: DebateResult = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleDebate();
    }
  };

  const models = [
    {
      name: "Claude",
      label: "claude-sonnet-4-6",
      color: "#a78bfa",
      borderColor: "rgba(167,139,250,0.15)",
      glowColor: "rgba(167,139,250,0.08)",
      text: result?.claude ?? "",
    },
    {
      name: "GPT-4o",
      label: "gpt-4o",
      color: "#4ade80",
      borderColor: "rgba(74,222,128,0.15)",
      glowColor: "rgba(74,222,128,0.08)",
      text: result?.gpt4o ?? "",
    },
    {
      name: "Gemini",
      label: "gemini-2.0-flash",
      color: "#60a5fa",
      borderColor: "rgba(96,165,250,0.15)",
      glowColor: "rgba(96,165,250,0.08)",
      text: result?.gemini ?? "",
    },
  ];

  return (
    <div className="max-w-6xl space-y-6 animate-fade-in">

      {/* Question input */}
      <div
        className="rounded-2xl p-5 space-y-4"
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold tracking-widest uppercase text-white/30">
            Debate question
          </span>
          <span className="text-[10px] font-mono text-white/15">⌘↵ to run</span>
        </div>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question and watch three AIs debate it..."
          rows={3}
          className="w-full bg-transparent text-sm text-white/80 placeholder-white/20 resize-none outline-none leading-relaxed font-light"
        />
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-white/20 font-mono">
            {question.length > 0 ? `${question.length} chars` : "Claude · GPT-4o · Gemini"}
          </p>
          <button
            onClick={handleDebate}
            disabled={!question.trim() || isLoading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-blue-400 border border-blue-400/20 bg-blue-400/5 hover:bg-blue-400/10 hover:border-blue-400/40 transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-blue-400/30 border-t-blue-400 animate-spin" />
                Debating…
              </>
            ) : (
              <>
                Start Debate
                <span className="text-blue-400/50">→</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl px-4 py-3 text-sm text-red-400 border border-red-400/20 bg-red-400/5">
          {error}
        </div>
      )}

      {/* Model response cards */}
      {(isLoading || result) && (
        <>
          <div className="flex gap-4">
            {models.map((m) => (
              <ModelCard
                key={m.name}
                name={m.name}
                label={m.label}
                color={m.color}
                borderColor={m.borderColor}
                glowColor={m.glowColor}
                text={m.text}
                isLoading={isLoading}
              />
            ))}
          </div>

          {/* Judge verdict */}
          <JudgeVerdict judge={result?.judge ?? ""} isLoading={isLoading} />
        </>
      )}

      {/* Empty state */}
      {!isLoading && !result && !error && (
        <div className="flex flex-col items-center justify-center py-20 space-y-3 text-center">
          <div className="text-4xl opacity-20">⚖</div>
          <p className="text-sm text-white/25 font-light">
            Type a question above and hit Start Debate
          </p>
          <p className="text-[11px] text-white/15 font-mono">
            Claude · GPT-4o · Gemini answer simultaneously — then Claude judges
          </p>
        </div>
      )}
    </div>
  );
}
