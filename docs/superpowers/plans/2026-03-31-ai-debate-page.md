# AI Debate Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an "AI Debate" page to Jarvis HQ where users type a question, three AIs answer in parallel, and Claude judges the responses.

**Architecture:** A Next.js API route handles all AI calls server-side (keys never exposed to browser). The frontend posts one question, receives four responses (Claude, GPT-4o, Gemini + judge), and renders them in the existing Jarvis HQ glass-card design system. Navigation wired via the existing Section type + state pattern.

**Tech Stack:** Next.js 15 App Router, `@anthropic-ai/sdk`, `openai`, `@google/generative-ai`, Tailwind CSS, TypeScript

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `app/api/debate/route.ts` | Server-side: parallel AI calls + judge call, returns JSON |
| Create | `components/sections/AIDebateSection.tsx` | Client UI: textarea, 3 model cards, judge verdict |
| Modify | `app/page.tsx` | Add `"ai-debate"` to Section type + sectionComponents |
| Modify | `components/Sidebar.tsx` | Add nav item + DebateIcon |
| Modify | `components/Header.tsx` | Add sectionMeta entry |

---

## Task 1: Install AI SDK dependencies

**Files:**
- Modify: `package.json` (via npm install)

- [ ] **Step 1: Install packages**

```bash
cd /c/Users/aryam/jarvis-hq
npm install @anthropic-ai/sdk openai @google/generative-ai
```

Expected output: `added N packages` with no errors.

- [ ] **Step 2: Verify package.json**

Confirm these three appear in `dependencies` in `package.json`:
- `@anthropic-ai/sdk`
- `openai`
- `@google/generative-ai`

- [ ] **Step 3: Commit**

```bash
cd /c/Users/aryam/jarvis-hq
git add package.json package-lock.json
git commit -m "feat: install ai sdk dependencies for debate page"
```

---

## Task 2: Add environment variables

**Files:**
- Modify: `.env.local` (local dev)
- Vercel dashboard (production)
- Supabase secrets (as requested)

- [ ] **Step 1: Add keys to `.env.local`**

Add these three lines to `/c/Users/aryam/jarvis-hq/.env.local`:

```
ANTHROPIC_API_KEY=<your-anthropic-api-key>
OPENAI_API_KEY=<your-openai-api-key>
GEMINI_API_KEY=<your-gemini-api-key>
```

> Note: These are server-only env vars (no `NEXT_PUBLIC_` prefix). They are never sent to the browser.

- [ ] **Step 2: Add to Vercel**

Go to **vercel.com → jarvis-hq → Settings → Environment Variables** and add:
- `ANTHROPIC_API_KEY` → your key → Environment: Production + Preview + Development
- `OPENAI_API_KEY` → your key → Environment: Production + Preview + Development
- `GEMINI_API_KEY` → your key → Environment: Production + Preview + Development

Or via CLI (each command will prompt for the value):
```bash
cd /c/Users/aryam/jarvis-hq
vercel env add ANTHROPIC_API_KEY
vercel env add OPENAI_API_KEY
vercel env add GEMINI_API_KEY
```

- [ ] **Step 3: Add to Supabase secrets**

```bash
cd /c/Users/aryam/jarvis-hq
supabase secrets set OPENAI_API_KEY="<your-openai-api-key>" GEMINI_API_KEY="<your-gemini-api-key>" --project-ref tvgxzailbdpivwreqmzo
```

---

## Task 3: Create the API route

**Files:**
- Create: `app/api/debate/route.ts`

- [ ] **Step 1: Create the file**

Create `/c/Users/aryam/jarvis-hq/app/api/debate/route.ts`:

```typescript
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const JUDGE_SYSTEM = `You are an impartial AI debate judge. You have received the same question answered by three different AI models: Claude, GPT-4o, and Gemini.

Your job:
1. Identify key points where the models AGREED
2. Highlight meaningful DISAGREEMENTS or different approaches
3. Synthesise the BEST final answer, drawing the strongest elements from all three

Be specific. Reference what each model contributed. Be concise and direct.

Respond in exactly this format — no extra text before or after:

AGREEMENTS
- [bullet point]
- [bullet point]

DISAGREEMENTS
- [bullet point]
- [bullet point]

SYNTHESIS
[Your best synthesised answer in clear prose]`;

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const question: string = body?.question ?? "";

  if (!question.trim()) {
    return NextResponse.json({ error: "Question is required" }, { status: 400 });
  }

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const genai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? "");

  // Call all three models in parallel
  const [claudeResult, gptResult, geminiResult] = await Promise.allSettled([
    anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [{ role: "user", content: question }],
    }),
    openai.chat.completions.create({
      model: "gpt-4o",
      max_tokens: 1024,
      messages: [{ role: "user", content: question }],
    }),
    genai
      .getGenerativeModel({ model: "gemini-1.5-flash" })
      .generateContent(question),
  ]);

  const claudeText =
    claudeResult.status === "fulfilled" &&
    claudeResult.value.content[0].type === "text"
      ? claudeResult.value.content[0].text
      : `[Claude error: ${claudeResult.status === "rejected" ? String(claudeResult.reason) : "unexpected response"}]`;

  const gptText =
    gptResult.status === "fulfilled"
      ? (gptResult.value.choices[0].message.content ?? "[GPT-4o returned empty]")
      : `[GPT-4o error: ${String(gptResult.reason)}]`;

  const geminiText =
    geminiResult.status === "fulfilled"
      ? geminiResult.value.response.text()
      : `[Gemini error: ${String(geminiResult.reason)}]`;

  // Judge call — sequential, needs all three answers
  const judgeResponse = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: JUDGE_SYSTEM,
    messages: [
      {
        role: "user",
        content: `Question: ${question}\n\nClaude's answer:\n${claudeText}\n\nGPT-4o's answer:\n${gptText}\n\nGemini's answer:\n${geminiText}`,
      },
    ],
  });

  const judgeText =
    judgeResponse.content[0].type === "text"
      ? judgeResponse.content[0].text
      : "";

  return NextResponse.json({ claude: claudeText, gpt4o: gptText, gemini: geminiText, judge: judgeText });
}
```

- [ ] **Step 2: Commit**

```bash
cd /c/Users/aryam/jarvis-hq
git add app/api/debate/route.ts
git commit -m "feat: add /api/debate route — parallel ai calls + claude judge"
```

---

## Task 4: Wire navigation into the three shared files

**Files:**
- Modify: `app/page.tsx` lines 12, 24–30
- Modify: `components/Sidebar.tsx` lines 92–142
- Modify: `components/Header.tsx` lines 5–31

- [ ] **Step 1: Update `app/page.tsx`**

Edit `app/page.tsx`:

**Old line 12:**
```typescript
export type Section = "brain" | "ai-news" | "candle-intel" | "resell-radar" | "upwork-jobs";
```

**New line 12:**
```typescript
export type Section = "brain" | "ai-news" | "candle-intel" | "resell-radar" | "upwork-jobs" | "ai-debate";
```

**Add import at line 10 (after UpworkJobsSection import):**
```typescript
import AIDebateSection from "@/components/sections/AIDebateSection";
```

**Old sectionComponents (lines 24–30):**
```typescript
  const sectionComponents: Record<Section, React.ReactNode> = {
    "brain": <BrainSection />,
    "ai-news": <AINewsSection />,
    "candle-intel": <CandleIntelSection />,
    "resell-radar": <ResellRadarSection />,
    "upwork-jobs": <UpworkJobsSection />,
  };
```

**New sectionComponents:**
```typescript
  const sectionComponents: Record<Section, React.ReactNode> = {
    "brain": <BrainSection />,
    "ai-news": <AINewsSection />,
    "candle-intel": <CandleIntelSection />,
    "resell-radar": <ResellRadarSection />,
    "upwork-jobs": <UpworkJobsSection />,
    "ai-debate": <AIDebateSection />,
  };
```

- [ ] **Step 2: Update `components/Header.tsx`**

Add the `"ai-debate"` entry to `sectionMeta` (after `"upwork-jobs"`):

```typescript
  "ai-debate": {
    title: "AI Debate",
    subtitle: "Ask a question — Claude, GPT-4o & Gemini answer, then Claude judges",
    color: "text-blue-400",
  },
```

- [ ] **Step 3: Update `components/Sidebar.tsx`**

Add the `DebateIcon` SVG component (after the existing `BriefcaseIcon` component, before line 64):

```typescript
const DebateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <path d="M8 10h8M8 14h5" />
  </svg>
);
```

Add the nav item to `navItems` array (after the `"upwork-jobs"` entry):

```typescript
  {
    id: "ai-debate",
    label: "AI Debate",
    shortLabel: "Debate",
    color: "text-blue-400",
    glowColor: "rgba(96,165,250,0.12)",
    dotColor: "bg-blue-400",
    icon: <DebateIcon />,
  },
```

- [ ] **Step 4: Commit**

```bash
cd /c/Users/aryam/jarvis-hq
git add app/page.tsx components/Header.tsx components/Sidebar.tsx
git commit -m "feat: wire ai-debate section into navigation"
```

---

## Task 5: Create the AIDebateSection component

**Files:**
- Create: `components/sections/AIDebateSection.tsx`

- [ ] **Step 1: Create the file**

Create `/c/Users/aryam/jarvis-hq/components/sections/AIDebateSection.tsx`:

```typescript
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
    const re = new RegExp(`${label}\\s*\\n([\\s\\S]*?)(?=\\n[A-Z]{3,}\\n|$)`, "i");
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
  <div className={`animate-pulse rounded bg-white/[0.05] ${className}`} />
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
      label: "gemini-1.5-flash",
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
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /c/Users/aryam/jarvis-hq
npx tsc --noEmit
```

Expected: no output (clean compile). Fix any type errors before continuing.

- [ ] **Step 3: Commit**

```bash
cd /c/Users/aryam/jarvis-hq
git add components/sections/AIDebateSection.tsx
git commit -m "feat: add AIDebateSection component with judge verdict"
```

---

## Task 6: Deploy to Vercel

**Files:**
- None (git push triggers auto-deploy)

- [ ] **Step 1: Confirm env vars are set in Vercel**

Before deploying, verify all three keys exist in the Vercel project:
```bash
cd /c/Users/aryam/jarvis-hq
vercel env ls
```

Confirm `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, and `GEMINI_API_KEY` all appear for Production.

- [ ] **Step 2: Push to main**

```bash
cd /c/Users/aryam/jarvis-hq
git push origin main
```

This triggers the Vercel auto-deploy for project `jarvis-hq` (project ID `prj_mEbmqPKOIaoIUs5ceepjytoBkGJ7`).

- [ ] **Step 3: Watch the deployment**

```bash
cd /c/Users/aryam/jarvis-hq
vercel --prod 2>&1 | tail -5
```

Or monitor at vercel.com/dashboard → jarvis-hq → Deployments.

Expected: deployment completes with status `● Ready`.

- [ ] **Step 4: Smoke test**

Open the deployed URL, navigate to "AI Debate" in the sidebar, type a test question (e.g. "What is the best programming language?"), click Start Debate.

Expected:
- Loading state shows on all three model cards + judge card simultaneously
- All three model responses appear
- Judge's Verdict shows AGREEMENTS, DISAGREEMENTS, and SYNTHESIS sections

---

## Self-Review

**Spec coverage:**
- ✅ User types a question — textarea + button in AIDebateSection
- ✅ Sent simultaneously to Claude, GPT-4o, Gemini — `Promise.allSettled` in route.ts
- ✅ Each model's response in its own card — ModelCard component × 3
- ✅ Claude judges + synthesises — sequential judge call after parallel calls
- ✅ Agreements and disagreements highlighted — parseJudge() + JudgeVerdict component
- ✅ ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY as env vars — Task 2
- ✅ Jarvis HQ design style — glass-card pattern, same dark theme, Tailwind
- ✅ Deploy to Vercel — Task 6

**Placeholder scan:** Clean — all steps have concrete code, commands, and expected outputs.

**Type consistency:** `DebateResult` defined in component, matches API route return shape exactly (`claude`, `gpt4o`, `gemini`, `judge`). `ParsedJudge` used only in `parseJudge()` and `JudgeVerdict`. No mismatches.
