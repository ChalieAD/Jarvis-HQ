# Jarvis HQ

> My personal AI command centre: a retro, pixel-art isometric office where each robot is one of my AI agents. Click a robot to see what it's been working on.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=flat-square&logo=typescript)
![Supabase](https://img.shields.io/badge/Data-Supabase-3ECF8E?style=flat-square&logo=supabase)
![Vercel](https://img.shields.io/badge/Hosted-Vercel-black?style=flat-square&logo=vercel)

**Status:** experimental side project.

## What's in it

- **Isometric office world:** clickable agent hotspots, pulsing markers, popovers, a minimap, panning and zoom, and a custom pixel-art cursor.
- **Seven robot agents**, each tied to a real pipeline: a daily **Brain Agent** briefing ([brain-agent](https://github.com/ChalieAD/Brain-agent)), **AI News** ([ai-news-agent](https://github.com/ChalieAD/ai-news-agent)), **Candle Intel** ([candle-intel](https://github.com/ChalieAD/candle-intel)) and more.
- **AI Debate page:** Claude, OpenAI and Gemini argue a topic, and Claude judges the winner.
- Agent outputs live in Supabase (`agent_outputs`) and are pulled into the UI.

## Why I built it

My agents were all running separately, and I wanted one place to see them, in a form that was fun to open every day. It's also where I learned Next.js, Framer Motion and front-end layout.

## Run it

```bash
npm install
# .env.local: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY
npm run dev
```

Built with Claude Code.
