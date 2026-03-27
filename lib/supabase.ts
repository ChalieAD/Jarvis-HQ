import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// ── Types ─────────────────────────────────────────────────────────────────────

export type AgentOutput = {
  id: string;
  agent_name: string;
  run_date: string;
  summary: Record<string, unknown>;
  created_at: string;
};

// AI News summary shape
export type AINewsSummary = {
  total_scored: number;
  items_in_report: number;
  avg_score: number;
  action_required: number;
  by_category: Record<string, number>;
  sources: Record<string, number>;
  top_items: Array<{
    title: string;
    score: number;
    category: string;
    url: string;
    action_required: boolean;
  }>;
};

// Brain Agent summary shape
export type BrainSummary = {
  summary: string;
  top_actions: string[];
  tool_updates: string;
  market_opportunities: string;
};

// Candle Intel summary shape
export type CandleIntelSummary = {
  total_products: number;
  total_stores: number;
  total_new_drops: number;
  market_avg_price: number;
  most_active_store: string;
  price_tiers: {
    budget_under_25: number;
    mid_25_to_50: number;
    premium_50_to_100: number;
    luxury_100_plus: number;
  };
  store_summaries: Record<
    string,
    { total_products: number; new_last_30d: number; avg_price: number | null }
  >;
};

// Task queue row shape
export type TaskQueueRow = {
  id: string;
  task: string;
  source: string;
  status: string;
  created_at: string;
  executed_at: string | null;
};

// ── Fetchers ──────────────────────────────────────────────────────────────────

export async function getLatestAgentOutput(
  agentName: string
): Promise<AgentOutput | null> {
  const { data, error } = await supabase
    .from("agent_outputs")
    .select("*")
    .eq("agent_name", agentName)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error(`[Supabase] Error fetching ${agentName}:`, error.message);
    return null;
  }
  return data;
}

export async function queueTask(
  task: string,
  source: string
): Promise<{ error: string | null }> {
  const { error } = await supabase
    .from("task_queue")
    .insert({ task, source, status: "pending" });

  if (error) {
    console.error("[Supabase] Error writing task:", error.message);
    return { error: error.message };
  }
  return { error: null };
}
