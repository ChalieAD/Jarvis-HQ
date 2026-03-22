"use client";

const ArrowUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
    <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
  </svg>
);
const ArrowDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
    <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
  </svg>
);
const ZapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const signals = [
  {
    pair: "BTC/USDT",
    direction: "LONG",
    timeframe: "4H",
    pattern: "Bullish Engulfing",
    entry: "$67,240",
    target: "$71,500",
    stop: "$65,800",
    rr: "3.1R",
    confidence: 87,
    status: "active",
    change: "+4.2%",
    up: true,
  },
  {
    pair: "ETH/USDT",
    direction: "LONG",
    timeframe: "1D",
    pattern: "Morning Star",
    entry: "$3,521",
    target: "$3,900",
    stop: "$3,350",
    rr: "2.2R",
    confidence: 79,
    status: "active",
    change: "+2.8%",
    up: true,
  },
  {
    pair: "SOL/USDT",
    direction: "SHORT",
    timeframe: "4H",
    pattern: "Shooting Star",
    entry: "$183.50",
    target: "$168.00",
    stop: "$190.00",
    rr: "2.4R",
    confidence: 73,
    status: "watch",
    change: "-1.3%",
    up: false,
  },
  {
    pair: "LINK/USDT",
    direction: "LONG",
    timeframe: "1H",
    pattern: "Hammer + Support",
    entry: "$14.80",
    target: "$17.20",
    stop: "$13.90",
    rr: "2.7R",
    confidence: 81,
    status: "active",
    change: "+5.1%",
    up: true,
  },
  {
    pair: "AVAX/USDT",
    direction: "SHORT",
    timeframe: "1D",
    pattern: "Bearish Harami",
    entry: "$38.20",
    target: "$33.00",
    stop: "$40.50",
    rr: "2.3R",
    confidence: 68,
    status: "watch",
    change: "-2.7%",
    up: false,
  },
  {
    pair: "MATIC/USDT",
    direction: "LONG",
    timeframe: "1H",
    pattern: "Three White Soldiers",
    entry: "$0.892",
    target: "$1.050",
    stop: "$0.840",
    rr: "3.0R",
    confidence: 84,
    status: "active",
    change: "+6.3%",
    up: true,
  },
];

const marketStats = [
  { label: "BTC Dominance", value: "52.3%", sub: "+0.8% 24h" },
  { label: "Total Market Cap", value: "$2.41T", sub: "+3.1% 24h" },
  { label: "Fear & Greed", value: "72", sub: "Greed" },
  { label: "Active Signals", value: "4", sub: "2 watching" },
];

const MiniCandle = ({ up, body }: { up: boolean; body: number }) => (
  <div className="flex flex-col items-center gap-0.5 w-3">
    <div className={`w-px h-1 ${up ? "bg-green-400" : "bg-red-400"}`} />
    <div
      className={`w-2 rounded-sm ${up ? "bg-green-400" : "bg-red-400"}`}
      style={{ height: `${body}px` }}
    />
    <div className={`w-px h-1 ${up ? "bg-green-400" : "bg-red-400"}`} />
  </div>
);

export default function CandleIntelSection() {
  const mockChart = [
    { up: true, body: 8 }, { up: false, body: 5 }, { up: true, body: 12 },
    { up: true, body: 7 }, { up: false, body: 4 }, { up: true, body: 15 },
    { up: true, body: 9 }, { up: false, body: 6 }, { up: true, body: 18 },
    { up: true, body: 11 }, { up: true, body: 14 }, { up: false, body: 3 },
    { up: true, body: 16 }, { up: true, body: 13 },
  ];

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Market overview */}
      <div className="grid grid-cols-4 gap-3">
        {marketStats.map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-4">
            <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-1.5">{s.label}</div>
            <div className="text-lg font-bold text-white">{s.value}</div>
            <div className="text-[10px] text-green-400 font-medium mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Mini chart + summary */}
      <div
        className="rounded-2xl p-5 border border-green-400/10 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(74,222,128,0.03) 0%, rgba(0,0,0,0) 60%)" }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ZapIcon />
              Market Pulse — BTC/USDT · 4H
            </h2>
            <p className="text-xs text-white/35 mt-1">
              AI pattern recognition scanning 47 pairs across 6 timeframes
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold font-mono text-white">$67,240</div>
            <div className="flex items-center gap-1 justify-end text-green-400 text-xs font-medium">
              <ArrowUpIcon />
              <span>+4.2% today</span>
            </div>
          </div>
        </div>

        {/* Candle chart mock */}
        <div className="flex items-end gap-1 h-16 mb-2 px-1">
          {mockChart.map((c, i) => (
            <MiniCandle key={i} up={c.up} body={c.body} />
          ))}
          {/* Current candle */}
          <div className="flex flex-col items-center gap-0.5 w-3 opacity-80 animate-pulse-slow">
            <div className="w-px h-2 bg-green-400" />
            <div className="w-2 rounded-sm bg-green-400 h-5" />
            <div className="w-px h-1 bg-green-400" />
          </div>
        </div>
        <div className="h-px bg-white/[0.04] mb-2" />
        <div className="flex items-center gap-4 text-[10px] text-white/25 font-mono">
          <span>RSI: 58.4</span>
          <span>MACD: Bullish Cross</span>
          <span>EMA20 &gt; EMA50</span>
          <span>Vol: 142K</span>
        </div>
      </div>

      {/* Signals grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white/70">Active Signals</h3>
          <span className="text-[10px] text-white/25 font-mono">Scanned 2 min ago</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {signals.map((sig) => (
            <div
              key={sig.pair}
              className="glass-card rounded-xl p-4 cursor-pointer group hover:border-white/[0.12] transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white font-mono">{sig.pair}</span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded tracking-widest ${
                      sig.direction === "LONG"
                        ? "text-green-400 bg-green-400/10 border border-green-400/20"
                        : "text-red-400 bg-red-400/10 border border-red-400/20"
                    }`}
                  >
                    {sig.direction}
                  </span>
                  <span className="text-[9px] text-white/25 bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.5 rounded font-mono">
                    {sig.timeframe}
                  </span>
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold font-mono ${sig.up ? "text-green-400" : "text-red-400"}`}>
                  {sig.up ? <ArrowUpIcon /> : <ArrowDownIcon />}
                  {sig.change}
                </div>
              </div>

              <div className="text-xs text-white/50 mb-3 font-medium">{sig.pattern}</div>

              <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                {[
                  { label: "Entry", value: sig.entry },
                  { label: "Target", value: sig.target },
                  { label: "Stop", value: sig.stop },
                ].map((p) => (
                  <div key={p.label} className="bg-white/[0.03] rounded-lg py-1.5">
                    <div className="text-[9px] text-white/25 uppercase tracking-wider mb-0.5">{p.label}</div>
                    <div className="text-[11px] font-mono font-semibold text-white">{p.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                {/* Confidence bar */}
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-[9px] text-white/25 font-medium uppercase tracking-wider">Conf.</span>
                  <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${sig.confidence}%`,
                        background: sig.confidence > 80 ? "#4ade80" : sig.confidence > 70 ? "#fbbf24" : "#f87171",
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-white/40">{sig.confidence}%</span>
                </div>
                <span
                  className={`text-[10px] font-bold font-mono ml-3 ${
                    sig.direction === "LONG" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {sig.rr}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
