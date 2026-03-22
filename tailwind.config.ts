import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        jarvis: {
          black: "#000000",
          void: "#030303",
          surface: "#0a0a0a",
          card: "#0d0d0d",
          border: "rgba(255,255,255,0.06)",
          "border-hover": "rgba(255,255,255,0.12)",
          muted: "#3d3d3d",
          text: "#f0f0f0",
          "text-muted": "#737373",
          "text-dim": "#404040",
        },
        accent: {
          cyan: "#22d3ee",
          "cyan-dim": "rgba(34,211,238,0.15)",
          green: "#4ade80",
          "green-dim": "rgba(74,222,128,0.15)",
          red: "#f87171",
          "red-dim": "rgba(248,113,113,0.15)",
          violet: "#a78bfa",
          "violet-dim": "rgba(167,139,250,0.15)",
          amber: "#fbbf24",
          "amber-dim": "rgba(251,191,36,0.15)",
          blue: "#60a5fa",
          "blue-dim": "rgba(96,165,250,0.15)",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-in": "slideIn 0.3s ease-out",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(34,211,238,0.15), 0 0 60px rgba(34,211,238,0.05)",
        "glow-green": "0 0 20px rgba(74,222,128,0.15), 0 0 60px rgba(74,222,128,0.05)",
        "glow-violet": "0 0 20px rgba(167,139,250,0.15), 0 0 60px rgba(167,139,250,0.05)",
        "glow-amber": "0 0 20px rgba(251,191,36,0.15), 0 0 60px rgba(251,191,36,0.05)",
        "card": "0 1px 0 rgba(255,255,255,0.04) inset, 0 -1px 0 rgba(0,0,0,0.3) inset",
      },
    },
  },
  plugins: [],
};

export default config;
