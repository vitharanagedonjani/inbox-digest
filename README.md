# 📬 Inbox Digest — AI Email Summarizer

A beautiful, fast email triage tool powered by Claude AI. Built with **TanStack Router**, **React**, **TypeScript**, **Tailwind CSS**, and deployed free on **Vercel**.

![Stack](https://img.shields.io/badge/React-18-blue) ![Stack](https://img.shields.io/badge/TypeScript-5-blue) ![Stack](https://img.shields.io/badge/TanStack_Router-1.x-orange) ![Stack](https://img.shields.io/badge/TailwindCSS-3.4-cyan) ![Deploy](https://img.shields.io/badge/Vercel-Free-black)

## ✨ Features

- **Google Sign-in** — One-click OAuth, read-only Gmail access
- **AI Summaries** — Claude analyzes and summarizes every email
- **Smart Triage** — Auto-categorizes as Urgent, Action, Info, Social, Promo
- **Priority Ranking** — High-priority emails get flagged (P1, P2)
- **Beautiful UI** — Dark theme with warm cream accents, smooth animations
- **Responsive** — Works perfectly on desktop and mobile
- **Fast** — TanStack Query caching, parallel email fetching

## 🚀 Deploy to Vercel (Free)

### 1. Prerequisites

- A [Google Cloud](https://console.cloud.google.com) project
- An [Anthropic](https://console.anthropic.com) API key

### 2. Google OAuth Setup

1. Go to **Google Cloud Console** → APIs & Services → Credentials
2. Click **Create Credentials** → **OAuth 2.0 Client ID**
3. Application type: **Web application**
4. Add Authorized JavaScript origins:
   - `http://localhost:5173` (for local dev)
   - `https://your-app.vercel.app` (your Vercel domain)
5. Enable the **Gmail API** in your project (APIs & Services → Library)
6. Copy the **Client ID**

### 3. Deploy

```bash
# Clone and install
git clone <your-repo>
cd inbox-digest
npm install

# Create .env.local
cp .env.example .env.local
# Edit .env.local with your keys

# Local development
npm run dev

# Deploy to Vercel
npx vercel
```

### 4. Vercel Environment Variables

In your Vercel dashboard, add these environment variables:

| Variable | Value |
|---|---|
| `VITE_GOOGLE_CLIENT_ID` | `your-id.apps.googleusercontent.com` |
| `ANTHROPIC_API_KEY` | `sk-ant-...` |

> **Important:** After adding env vars, redeploy for them to take effect.

## 🏗 Architecture

```
inbox-digest/
├── api/
│   └── summarize.ts          # Vercel serverless function (Claude API)
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx      # Main email dashboard
│   │   ├── EmailCard.tsx      # Individual email card with summary
│   │   ├── FilterBar.tsx      # Category filter tabs
│   │   ├── LoginPage.tsx      # Google sign-in + setup guide
│   │   └── StatsBar.tsx       # Email statistics overview
│   ├── lib/
│   │   ├── ai.ts              # Claude summarization logic
│   │   ├── auth.tsx           # Google OAuth provider
│   │   ├── gmail.ts           # Gmail API utilities
│   │   └── types.ts           # TypeScript types
│   ├── routes/
│   │   ├── __root.tsx         # Root layout
│   │   └── index.tsx          # Home page route
│   ├── main.tsx               # App entry point
│   └── index.css              # Global styles + Tailwind
├── vercel.json                # Vercel routing config
└── package.json
```

### Key Design Decisions

- **Vercel Serverless API** — The Claude API key stays server-side in `/api/summarize.ts`, never exposed to the client
- **TanStack Router** — File-based routing with type safety
- **TanStack Query** — Smart caching for email fetches (3-min stale time)
- **Framer Motion** — Polished animations (staggered cards, filter transitions)
- **Sonner** — Toast notifications for summarization status

## 🎨 Design

- **Theme:** Dark ink with warm cream accents
- **Typography:** Instrument Serif (display) + DM Sans (body)
- **Effects:** Glass morphism, noise texture, gradient glows
- **Motion:** Staggered card entrances, spring-based filter tabs

## 📝 License

MIT
