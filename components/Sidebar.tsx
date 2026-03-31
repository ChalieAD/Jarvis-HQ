"use client";

import { Section } from "@/app/page";
import clsx from "clsx";
import PipelineHealth from "@/components/PipelineHealth";

interface NavItem {
  id: Section;
  label: string;
  shortLabel: string;
  color: string;
  glowColor: string;
  dotColor: string;
  icon: React.ReactNode;
  badge?: string;
}

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M9.5 2a2.5 2.5 0 0 1 5 0v.5A2.5 2.5 0 0 1 12 5a2.5 2.5 0 0 1-2.5-2.5V2z" />
    <path d="M5 8.5A3.5 3.5 0 0 1 8.5 5h7A3.5 3.5 0 0 1 19 8.5v.5a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 9v-.5z" />
    <path d="M5 13a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4" />
    <path d="M9 17v3M15 17v3" />
  </svg>
);

const BotIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="3" y="8" width="18" height="12" rx="2" />
    <path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
    <circle cx="9" cy="14" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="15" cy="14" r="1.5" fill="currentColor" stroke="none" />
    <path d="M9 18h6" />
    <path d="M12 4v2" />
  </svg>
);

const CandleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M9 4v2M9 18v2M15 2v4M15 16v6" />
    <rect x="6" y="6" width="6" height="12" rx="1" />
    <rect x="12" y="4" width="6" height="12" rx="1" />
  </svg>
);

const RadarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 12L18.5 5.5" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <line x1="12" y1="12" x2="12" y2="12.01" strokeWidth={3} />
    <path d="M2 12h20" />
  </svg>
);

const DebateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <path d="M8 10h8M8 14h5" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const JarvisLogoIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
    <circle cx="16" cy="16" r="14" stroke="url(#logoGrad)" strokeWidth="1.5" />
    <circle cx="16" cy="16" r="8" stroke="url(#logoGrad)" strokeWidth="1" opacity="0.5" />
    <circle cx="16" cy="16" r="3" fill="url(#logoGrad)" />
    <path d="M16 6v4M16 22v4M6 16h4M22 16h4" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="16" r="1" fill="white" />
    <defs>
      <linearGradient id="logoGrad" x1="2" y1="2" x2="30" y2="30">
        <stop offset="0%" stopColor="#22d3ee" />
        <stop offset="100%" stopColor="#818cf8" />
      </linearGradient>
    </defs>
  </svg>
);

const navItems: NavItem[] = [
  {
    id: "brain",
    label: "Brain Brief",
    shortLabel: "Brain",
    color: "text-violet-400",
    glowColor: "rgba(167,139,250,0.12)",
    dotColor: "bg-violet-400",
    icon: <BrainIcon />,
  },
  {
    id: "ai-news",
    label: "AI News",
    shortLabel: "News",
    color: "text-cyan-400",
    glowColor: "rgba(34,211,238,0.12)",
    dotColor: "bg-cyan-400",
    icon: <BotIcon />,
    badge: "12",
  },
  {
    id: "candle-intel",
    label: "Candle Intel",
    shortLabel: "Candles",
    color: "text-green-400",
    glowColor: "rgba(74,222,128,0.12)",
    dotColor: "bg-green-400",
    icon: <CandleIcon />,
    badge: "3",
  },
  {
    id: "resell-radar",
    label: "ResellRadar",
    shortLabel: "Resell",
    color: "text-violet-400",
    glowColor: "rgba(167,139,250,0.12)",
    dotColor: "bg-violet-400",
    icon: <RadarIcon />,
    badge: "7",
  },
  {
    id: "upwork-jobs",
    label: "Upwork Jobs",
    shortLabel: "Jobs",
    color: "text-amber-400",
    glowColor: "rgba(251,191,36,0.12)",
    dotColor: "bg-amber-400",
    icon: <BriefcaseIcon />,
    badge: "5",
  },
  {
    id: "ai-debate",
    label: "AI Debate",
    shortLabel: "Debate",
    color: "text-blue-400",
    glowColor: "rgba(96,165,250,0.12)",
    dotColor: "bg-blue-400",
    icon: <DebateIcon />,
  },
];

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  activeSection,
  onSectionChange,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  return (
    <aside
      className={clsx(
        "relative flex flex-col h-full transition-all duration-300 ease-in-out shrink-0",
        "border-r border-white/[0.05] z-20",
        collapsed ? "w-16" : "w-60"
      )}
      style={{ background: "rgba(5,5,5,0.95)" }}
    >
      {/* Top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent)",
        }}
      />

      {/* Logo / Brand */}
      <div
        className={clsx(
          "flex items-center gap-3 px-4 py-5 border-b border-white/[0.04]",
          collapsed && "justify-center px-0"
        )}
      >
        <div className="shrink-0">
          <JarvisLogoIcon />
        </div>
        {!collapsed && (
          <div>
            <div className="text-sm font-bold tracking-widest text-white uppercase">
              Jarvis
            </div>
            <div className="text-[10px] font-medium tracking-[0.2em] text-white/30 uppercase">
              Mission Control
            </div>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 space-y-1 px-2">
        {!collapsed && (
          <div className="px-2 pb-2">
            <span className="text-[9px] font-semibold tracking-[0.2em] text-white/20 uppercase">
              Agents
            </span>
          </div>
        )}
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              aria-label={item.label}
              className={clsx(
                "w-full flex items-center gap-3 rounded-lg transition-all duration-200 cursor-pointer group relative",
                collapsed ? "justify-center p-3" : "px-3 py-2.5",
                isActive
                  ? `${item.color} bg-white/[0.06]`
                  : "text-white/40 hover:text-white/80 hover:bg-white/[0.03]"
              )}
              style={
                isActive
                  ? { boxShadow: `inset 0 0 0 1px ${item.glowColor}, 0 0 20px ${item.glowColor}` }
                  : undefined
              }
            >
              {/* Active indicator bar */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
                  style={{
                    background: `var(--tw-${item.color.replace("text-", "")})`,
                    boxShadow: `0 0 8px currentColor`,
                  }}
                />
              )}

              <span className={clsx("shrink-0", isActive ? item.color : "")}>{item.icon}</span>

              {!collapsed && (
                <>
                  <span className="flex-1 text-sm font-medium text-left leading-none">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={clsx(
                        "text-[10px] font-bold px-1.5 py-0.5 rounded-md min-w-[20px] text-center",
                        isActive
                          ? `${item.color} bg-current/10`
                          : "text-white/30 bg-white/[0.05]"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}

              {/* Tooltip for collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#111] border border-white/10 rounded-lg text-xs font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-xl">
                  {item.label}
                  <div className="absolute right-full top-1/2 -translate-y-1/2 w-1.5 h-2 overflow-hidden">
                    <div className="w-2 h-2 bg-[#111] border-l border-t border-white/10 rotate-[-45deg] translate-x-1" />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Pipeline Health Footer */}
      <PipelineHealth collapsed={collapsed} />

      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/20 transition-all duration-200 cursor-pointer z-30 shadow-lg"
      >
        {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
      </button>
    </aside>
  );
}
