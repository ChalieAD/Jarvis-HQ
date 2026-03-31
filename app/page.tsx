"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import AINewsSection from "@/components/sections/AINewsSection";
import BrainSection from "@/components/sections/BrainSection";
import CandleIntelSection from "@/components/sections/CandleIntelSection";
import ResellRadarSection from "@/components/sections/ResellRadarSection";
import UpworkJobsSection from "@/components/sections/UpworkJobsSection";
import AIDebateSection from "@/components/sections/AIDebateSection";

export type Section = "brain" | "ai-news" | "candle-intel" | "resell-radar" | "upwork-jobs" | "ai-debate";

export default function JarvisHQ() {
  const [activeSection, setActiveSection] = useState<Section>("brain");
  const [time, setTime] = useState(new Date());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const sectionComponents: Record<Section, React.ReactNode> = {
    "brain": <BrainSection />,
    "ai-news": <AINewsSection />,
    "candle-intel": <CandleIntelSection />,
    "resell-radar": <ResellRadarSection />,
    "upwork-jobs": <UpworkJobsSection />,
    "ai-debate": <AIDebateSection />,
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-black grid-bg">
      {/* Ambient glow effects */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-64 w-[600px] h-[400px] rounded-full opacity-[0.04]"
          style={{
            background: "radial-gradient(ellipse, #22d3ee 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full opacity-[0.03]"
          style={{
            background: "radial-gradient(ellipse, #a78bfa 0%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden relative z-10">
        <Header activeSection={activeSection} time={time} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="animate-fade-in" key={activeSection}>
            {sectionComponents[activeSection]}
          </div>
        </main>
      </div>
    </div>
  );
}
