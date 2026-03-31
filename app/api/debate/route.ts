import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export const maxDuration = 60; // Allow up to 60s for 4 sequential/parallel AI calls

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
      .getGenerativeModel({ model: "gemini-2.0-flash" })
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
      ? (() => {
          try {
            return geminiResult.value.response.text();
          } catch (e) {
            return `[Gemini error: ${String(e)}]`;
          }
        })()
      : `[Gemini error: ${String(geminiResult.reason)}]`;

  // Judge call — sequential, needs all three answers
  let judgeText = "";
  try {
    const judgeResponse = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      system: JUDGE_SYSTEM,
      messages: [
        {
          role: "user",
          content: `Question: ${question}\n\nClaude's answer:\n${claudeText}\n\nGPT-4o's answer:\n${gptText}\n\nGemini's answer:\n${geminiText}`,
        },
      ],
    });
    judgeText =
      judgeResponse.content[0].type === "text"
        ? judgeResponse.content[0].text
        : "[Judge returned no text]";
  } catch (e) {
    judgeText = `[Judge error: ${String(e)}]`;
  }

  return NextResponse.json({ claude: claudeText, gpt4o: gptText, gemini: geminiText, judge: judgeText });
}
