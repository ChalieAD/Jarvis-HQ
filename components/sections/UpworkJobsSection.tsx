"use client";

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const jobs = [
  {
    title: "Senior Full-Stack Engineer — AI SaaS Product",
    client: "Stealth Startup",
    clientRating: 4.9,
    reviews: 34,
    budget: "$8,000–$12,000",
    type: "Fixed Price",
    posted: "2 hr ago",
    proposals: "5–10",
    duration: "3 months",
    match: 96,
    verified: true,
    tags: ["Next.js", "TypeScript", "OpenAI API", "Postgres"],
    description:
      "Building a multi-tenant AI assistant platform. Need experience with streaming LLM responses, function calling, and complex database schemas. Must have shipped products with 10k+ users.",
    spent: "$84K+",
  },
  {
    title: "AI Automation Developer — n8n + Make + Zapier",
    client: "Growth Agency",
    clientRating: 4.8,
    reviews: 67,
    budget: "$45–$75/hr",
    type: "Hourly",
    posted: "4 hr ago",
    proposals: "1–5",
    duration: "Ongoing",
    match: 91,
    verified: true,
    tags: ["n8n", "Make", "OpenAI", "Webhooks", "REST APIs"],
    description:
      "Automate client onboarding, lead enrichment, and reporting workflows. Bonus if you have experience with AI agent chains and tool use. Long-term relationship for the right person.",
    spent: "$210K+",
  },
  {
    title: "Machine Learning Engineer — Recommender System",
    client: "E-commerce Platform",
    clientRating: 4.7,
    reviews: 19,
    budget: "$60–$90/hr",
    type: "Hourly",
    posted: "5 hr ago",
    proposals: "10–15",
    duration: "6 months",
    match: 84,
    verified: false,
    tags: ["Python", "PyTorch", "Collaborative Filtering", "AWS"],
    description:
      "Design and implement product recommendation system for 500K+ catalog. Experience with embedding models, similarity search, and A/B testing required. Elasticsearch familiarity a plus.",
    spent: "$45K+",
  },
  {
    title: "React Native Developer — Fintech Mobile App",
    client: "VC-backed Startup",
    clientRating: 5.0,
    reviews: 8,
    budget: "$10,000",
    type: "Fixed Price",
    posted: "6 hr ago",
    proposals: "5–10",
    duration: "2 months",
    match: 78,
    verified: true,
    tags: ["React Native", "Expo", "Stripe", "TypeScript"],
    description:
      "MVP for peer-to-peer payment app with crypto off-ramp. Clean UI critical — we have Figma designs ready. Must have at least 2 published apps with 4+ star ratings.",
    spent: "$22K+",
  },
  {
    title: "Prompt Engineer + RAG System Architect",
    client: "Legal Tech Company",
    clientRating: 4.6,
    reviews: 12,
    budget: "$5,000–$8,000",
    type: "Fixed Price",
    posted: "8 hr ago",
    proposals: "1–5",
    duration: "1 month",
    match: 88,
    verified: true,
    tags: ["LangChain", "RAG", "Pinecone", "GPT-4", "Python"],
    description:
      "Build contract analysis system using RAG over 50K+ legal documents. Accuracy is critical — implement eval pipeline. Experience with citation/grounding required.",
    spent: "$63K+",
  },
];

const jobStats = [
  { label: "New Today", value: "31", sub: "+8 high value" },
  { label: "Avg. Budget", value: "$7,200", sub: "Fixed price" },
  { label: "Match Score", value: "88%", sub: "Avg fit" },
  { label: "Top Skill", value: "AI/ML", sub: "Highest demand" },
];

const MatchBadge = ({ value }: { value: number }) => (
  <div
    className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border ${
      value > 90
        ? "text-green-400 bg-green-400/10 border-green-400/20"
        : value > 80
        ? "text-amber-400 bg-amber-400/10 border-amber-400/20"
        : "text-white/40 bg-white/[0.04] border-white/[0.08]"
    }`}
  >
    {value}% match
  </div>
);

export default function UpworkJobsSection() {
  return (
    <div className="space-y-5 max-w-5xl">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {jobStats.map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-4">
            <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-1.5">{s.label}</div>
            <div className="text-lg font-bold text-white">{s.value}</div>
            <div className="text-[10px] text-amber-400 font-medium mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Top match feature card */}
      {jobs[0] && (
        <div
          className="rounded-2xl p-5 border border-amber-400/15 relative overflow-hidden cursor-pointer group"
          style={{ background: "linear-gradient(135deg, rgba(251,191,36,0.04) 0%, rgba(0,0,0,0) 60%)" }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.05] pointer-events-none" style={{ background: "radial-gradient(circle, #fbbf24, transparent 70%)", transform: "translate(30%, -30%)" }} />
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 mr-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-amber-400 uppercase bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                    Top Match
                  </span>
                  <MatchBadge value={jobs[0].match} />
                  {jobs[0].verified && (
                    <span className="flex items-center gap-1 text-[9px] text-blue-400 font-medium">
                      <ShieldIcon /> Verified
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-white mb-1 group-hover:text-amber-400 transition-colors duration-200">
                  {jobs[0].title}
                </h2>
                <p className="text-xs text-white/40 leading-relaxed">{jobs[0].description}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xl font-bold font-mono text-amber-400">{jobs[0].budget}</div>
                <div className="text-[10px] text-white/25 mt-0.5">{jobs[0].type}</div>
                <div className="text-[10px] text-white/25 mt-3">Client spent</div>
                <div className="text-sm font-semibold text-white/50 font-mono">{jobs[0].spent}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/[0.05]">
              <div className="flex items-center gap-1.5 text-[11px] text-white/30">
                <StarIcon />
                <span className="font-semibold text-white/50">{jobs[0].clientRating}</span>
                <span>({jobs[0].reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-white/30">
                <ClockIcon />
                <span>{jobs[0].posted}</span>
              </div>
              <div className="text-[11px] text-white/30">{jobs[0].proposals} proposals</div>
              <div className="flex items-center gap-1.5 flex-wrap mt-1 ml-auto">
                {jobs[0].tags.map((tag) => (
                  <span key={tag} className="text-[10px] bg-white/[0.04] border border-white/[0.06] text-white/40 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Jobs list */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white/70">All Opportunities</h3>
          <span className="text-[10px] text-white/25 font-mono">AI-ranked by fit score</span>
        </div>
        <div className="space-y-2">
          {jobs.slice(1).map((job) => (
            <div
              key={job.title}
              className="glass-card rounded-xl p-4 cursor-pointer group hover:border-white/[0.12] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <MatchBadge value={job.match} />
                    {job.verified && (
                      <span className="flex items-center gap-1 text-[9px] text-blue-400 font-medium">
                        <ShieldIcon /> Verified
                      </span>
                    )}
                    <span className="text-[10px] text-white/20 font-mono ml-auto">{job.posted}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-amber-400 transition-colors duration-200 leading-snug">
                    {job.title}
                  </h4>
                  <p className="text-xs text-white/35 line-clamp-1 mb-2">{job.description}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] text-white/25">
                      <StarIcon />
                      <span>{job.clientRating}</span>
                      <span>({job.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-white/25">
                      <ClockIcon />
                      <span>{job.duration}</span>
                    </div>
                    <span className="text-[10px] text-white/20">{job.proposals} proposals</span>
                    <div className="flex items-center gap-1 flex-wrap ml-2">
                      {job.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[9px] bg-white/[0.03] border border-white/[0.05] text-white/30 px-1.5 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                      {job.tags.length > 3 && (
                        <span className="text-[9px] text-white/20">+{job.tags.length - 3}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-bold font-mono text-amber-400">{job.budget}</div>
                  <div className="text-[9px] text-white/25 mt-0.5">{job.type}</div>
                  <div className="text-[10px] text-white/25 mt-2 font-mono">{job.spent}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
