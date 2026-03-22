"use client";

const PackageIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const FireIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

const products = [
  {
    name: "Nike Air Jordan 4 Retro 'Military Black'",
    category: "Sneakers",
    retail: "$210",
    resell: "$385",
    profit: "+$175",
    margin: "83%",
    platform: "StockX",
    demand: 98,
    release: "Today · 10AM EST",
    hot: true,
    platforms: ["StockX", "GOAT", "eBay"],
    image: "👟",
  },
  {
    name: "Apple Vision Pro — 512GB",
    category: "Tech",
    retail: "$3,499",
    resell: "$4,200",
    profit: "+$701",
    margin: "20%",
    platform: "eBay",
    demand: 76,
    release: "In stock now",
    hot: false,
    platforms: ["eBay", "Facebook"],
    image: "🥽",
  },
  {
    name: "Supreme FW24 Box Logo Hoodie",
    category: "Streetwear",
    retail: "$168",
    resell: "$520",
    profit: "+$352",
    margin: "210%",
    platform: "Grailed",
    demand: 95,
    release: "Thu 22 Mar",
    hot: true,
    platforms: ["Grailed", "StockX", "eBay"],
    image: "🧥",
  },
  {
    name: "PlayStation 5 Pro Bundle",
    category: "Gaming",
    retail: "$699",
    resell: "$850",
    profit: "+$151",
    margin: "22%",
    platform: "eBay",
    demand: 71,
    release: "Limited restock",
    hot: false,
    platforms: ["eBay", "Facebook"],
    image: "🎮",
  },
  {
    name: "Yeezy 350 V2 'Onyx'",
    category: "Sneakers",
    retail: "$230",
    resell: "$410",
    profit: "+$180",
    margin: "78%",
    platform: "StockX",
    demand: 89,
    release: "Fri 23 Mar",
    hot: true,
    platforms: ["StockX", "GOAT"],
    image: "👟",
  },
  {
    name: "LEGO 10316 Rivendell (Retired)",
    category: "Collectibles",
    retail: "$499",
    resell: "$780",
    profit: "+$281",
    margin: "56%",
    platform: "eBay",
    demand: 82,
    release: "Limited supply",
    hot: false,
    platforms: ["eBay", "BrickLink"],
    image: "🧱",
  },
];

const radarStats = [
  { label: "Opportunities", value: "23", sub: "+7 since yesterday" },
  { label: "Avg. Margin", value: "94%", sub: "Top category" },
  { label: "Best Platform", value: "StockX", sub: "14 deals" },
  { label: "Today's Releases", value: "6", sub: "3 hot drops" },
];

const DemandBar = ({ value }: { value: number }) => (
  <div className="flex items-center gap-2">
    <div className="w-20 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
      <div
        className="h-full rounded-full"
        style={{
          width: `${value}%`,
          background:
            value > 90
              ? "linear-gradient(90deg, #c084fc, #a78bfa)"
              : value > 75
              ? "linear-gradient(90deg, #a78bfa, #818cf8)"
              : "linear-gradient(90deg, #6d28d9, #7c3aed)",
        }}
      />
    </div>
    <span className="text-[10px] font-mono text-white/30">{value}</span>
  </div>
);

export default function ResellRadarSection() {
  const hotItems = products.filter((p) => p.hot);
  const allItems = products;

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {radarStats.map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-4">
            <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-1.5">{s.label}</div>
            <div className="text-lg font-bold text-white">{s.value}</div>
            <div className="text-[10px] text-violet-400 font-medium mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Hot drops banner */}
      <div
        className="rounded-2xl p-5 border border-violet-400/15 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(167,139,250,0.05) 0%, rgba(0,0,0,0) 60%)" }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.06] pointer-events-none" style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)", transform: "translate(30%, -30%)" }} />
        <div className="flex items-center gap-2 mb-4">
          <FireIcon />
          <h2 className="text-sm font-bold text-violet-400 uppercase tracking-widest">Hot Drops Today</h2>
          <span className="text-[10px] font-mono text-white/25 ml-auto">Refresh in 4:32</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {hotItems.map((p) => (
            <div key={p.name} className="bg-violet-400/[0.04] border border-violet-400/10 rounded-xl p-3 cursor-pointer hover:bg-violet-400/[0.07] hover:border-violet-400/20 transition-all duration-200">
              <div className="text-2xl mb-2">{p.image}</div>
              <div className="text-xs font-semibold text-white mb-1 leading-snug line-clamp-2">{p.name}</div>
              <div className="flex items-center justify-between mt-2">
                <div>
                  <div className="text-[9px] text-white/25 uppercase tracking-wider">Profit</div>
                  <div className="text-sm font-bold text-violet-400 font-mono">{p.profit}</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] text-white/25 uppercase tracking-wider">Margin</div>
                  <div className="text-sm font-bold text-green-400 font-mono">{p.margin}</div>
                </div>
              </div>
              <div className="text-[9px] text-white/25 mt-2 border-t border-white/[0.04] pt-2">{p.release}</div>
            </div>
          ))}
        </div>
      </div>

      {/* All products table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white/70">All Opportunities</h3>
          <span className="text-[10px] text-white/25 font-mono">Updated 3 min ago</span>
        </div>
        <div className="rounded-xl border border-white/[0.05] overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1fr,80px,80px,80px,90px,100px] gap-4 px-4 py-2.5 text-[10px] font-semibold text-white/25 uppercase tracking-widest bg-white/[0.02] border-b border-white/[0.04]">
            <span>Product</span>
            <span className="text-right">Retail</span>
            <span className="text-right">Resell</span>
            <span className="text-right">Profit</span>
            <span>Demand</span>
            <span>Platform</span>
          </div>
          {allItems.map((p, i) => (
            <div
              key={p.name}
              className={`grid grid-cols-[1fr,80px,80px,80px,90px,100px] gap-4 px-4 py-3 items-center cursor-pointer hover:bg-white/[0.02] transition-all duration-150 ${
                i < allItems.length - 1 ? "border-b border-white/[0.03]" : ""
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-base shrink-0">{p.image}</span>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-white truncate">{p.name}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[9px] text-white/25 font-medium">{p.category}</span>
                    {p.hot && (
                      <span className="flex items-center gap-0.5 text-[9px] text-orange-400 font-bold">
                        <FireIcon /> HOT
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-xs font-mono text-white/50 text-right">{p.retail}</div>
              <div className="text-xs font-mono text-white text-right font-semibold">{p.resell}</div>
              <div className="text-xs font-mono text-green-400 text-right font-bold">{p.profit}</div>
              <DemandBar value={p.demand} />
              <div>
                <span className="text-[10px] font-medium text-violet-400 bg-violet-400/10 border border-violet-400/15 px-2 py-0.5 rounded-full">
                  {p.platform}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
