"use client";

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const newsItems = [
  {
    id: 1,
    tag: "Breakthrough",
    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    title: "OpenAI o3 Achieves 99.8% on ARC-AGI Benchmark",
    summary:
      "The latest reasoning model surpasses all previous records, demonstrating near-human performance on abstract reasoning tasks. Researchers note emergent capabilities in multi-step logical deduction.",
    source: "MIT Technology Review",
    time: "14 min ago",
    heat: 98,
    category: "Models",
  },
  {
    id: 2,
    tag: "Policy",
    tagColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    title: "EU AI Act Phase II Enforcement Begins Targeting Foundation Models",
    summary:
      "Brussels begins auditing major AI labs under new transparency requirements. Companies with over €100M in AI revenue must submit detailed model cards and bias audits within 60 days.",
    source: "Reuters",
    time: "1 hr ago",
    heat: 87,
    category: "Regulation",
  },
  {
    id: 3,
    tag: "Research",
    tagColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    title: "Google DeepMind Releases Gemini Ultra 2 with 2M Context Window",
    summary:
      "The new multimodal model processes entire codebases, long-form video, and complex documents in a single pass. Benchmarks show 40% improvement over previous generation on coding tasks.",
    source: "DeepMind Blog",
    time: "2 hr ago",
    heat: 94,
    category: "Models",
  },
  {
    id: 4,
    tag: "Business",
    tagColor: "text-green-400 bg-green-400/10 border-green-400/20",
    title: "Anthropic Raises $4B Series E, Valuation Hits $40B",
    summary:
      "The Claude maker secures fresh funding from Amazon and other strategic partners. Capital earmarked for training next-generation frontier models and expanding enterprise offerings.",
    source: "Bloomberg",
    time: "3 hr ago",
    heat: 91,
    category: "Industry",
  },
  {
    id: 5,
    tag: "Security",
    tagColor: "text-red-400 bg-red-400/10 border-red-400/20",
    title: "New Prompt Injection Vector Found in Agentic AI Systems",
    summary:
      "Stanford researchers demonstrate a novel attack that hijacks AI agents processing untrusted documents. The vulnerability affects chains where LLMs autonomously execute tool calls without human-in-the-loop.",
    source: "Hacker News",
    time: "4 hr ago",
    heat: 79,
    category: "Security",
  },
  {
    id: 6,
    tag: "Release",
    tagColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    title: "Meta LLaMA 4 Scout: 17B MoE Model Beats GPT-4o on Most Benchmarks",
    summary:
      "Mixture of experts architecture enables efficient inference at a fraction of the cost. Open weights release under updated community license with commercial usage allowed up to 700M MAUs.",
    source: "Meta AI",
    time: "5 hr ago",
    heat: 85,
    category: "Open Source",
  },
];

const HeatBar = ({ value }: { value: number }) => (
  <div className="flex items-center gap-2">
    <div className="w-16 h-1 rounded-full bg-white/[0.06] overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{
          width: `${value}%`,
          background:
            value > 90
              ? "linear-gradient(90deg, #f87171, #ef4444)"
              : value > 75
              ? "linear-gradient(90deg, #fbbf24, #f59e0b)"
              : "linear-gradient(90deg, #22d3ee, #06b6d4)",
        }}
      />
    </div>
    <span className="text-[10px] font-mono text-white/30">{value}</span>
  </div>
);

export default function AINewsSection() {
  const featuredItem = newsItems[0];
  const restItems = newsItems.slice(1);

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Articles Today", value: "147", change: "+23", up: true },
          { label: "Top Source", value: "Reuters", change: "12 stories", up: true },
          { label: "Trending Topic", value: "AGI", change: "#1 today", up: true },
          { label: "Sentiment", value: "Bullish", change: "AI market", up: true },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-1.5">
              {stat.label}
            </div>
            <div className="text-lg font-bold text-white">{stat.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUpIcon />
              <span className="text-[10px] text-cyan-400 font-medium">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Featured story */}
      <div
        className="rounded-2xl p-5 border border-cyan-400/10 relative overflow-hidden cursor-pointer group transition-all duration-300 hover:border-cyan-400/20"
        style={{ background: "linear-gradient(135deg, rgba(34,211,238,0.04) 0%, rgba(0,0,0,0) 60%)" }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 pointer-events-none" style={{ background: "radial-gradient(circle, #22d3ee, transparent 70%)", transform: "translate(30%, -30%)" }} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[9px] font-bold tracking-[0.2em] text-cyan-400 uppercase bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded-full">
              Top Story
            </span>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${featuredItem.tagColor}`}>
              {featuredItem.tag}
            </span>
            <span className="text-[10px] text-white/25 ml-auto font-mono">{featuredItem.time}</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-200">
            {featuredItem.title}
          </h2>
          <p className="text-sm text-white/50 leading-relaxed mb-3">{featuredItem.summary}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-white/30 font-medium">{featuredItem.source}</span>
              <HeatBar value={featuredItem.heat} />
            </div>
            <button className="flex items-center gap-1.5 text-[11px] text-cyan-400 hover:text-cyan-300 font-medium transition-colors cursor-pointer" aria-label="Read full story">
              Read full story <ExternalLinkIcon />
            </button>
          </div>
        </div>
      </div>

      {/* News grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {restItems.map((item) => (
          <div
            key={item.id}
            className="glass-card rounded-xl p-4 cursor-pointer group hover:border-white/[0.12] transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${item.tagColor}`}>
                {item.tag}
              </span>
              <span className="text-[10px] text-white/20 font-mono">{item.time}</span>
            </div>
            <h3 className="text-sm font-semibold text-white mb-1.5 leading-snug group-hover:text-white/90 transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-white/35 leading-relaxed line-clamp-2 mb-3">
              {item.summary}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/25 font-medium">{item.source}</span>
              <HeatBar value={item.heat} />
            </div>
          </div>
        ))}
      </div>

      {/* Ticker */}
      <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] py-2.5 px-4 overflow-hidden">
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-bold tracking-[0.15em] text-cyan-400 uppercase shrink-0 border-r border-white/[0.08] pr-4">
            TRENDING
          </span>
          <div className="overflow-hidden flex-1">
            <div className="flex gap-6 ticker-track whitespace-nowrap text-[11px] text-white/30 font-medium">
              {["GPT-5 rumors intensify", "Nvidia H200 supply crunch", "AI art copyright ruling", "Claude 4 benchmarks leaked", "Meta FAIR restructures", "Stanford HAI report out", "AI safety summit recap", "GPT-5 rumors intensify", "Nvidia H200 supply crunch", "AI art copyright ruling", "Claude 4 benchmarks leaked", "Meta FAIR restructures", "Stanford HAI report out", "AI safety summit recap"].map((item, i) => (
                <span key={i} className="flex items-center gap-2">
                  {item}
                  <span className="text-white/15">·</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
