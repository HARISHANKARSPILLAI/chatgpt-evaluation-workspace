# ChatGPT Evaluation Workspace Prototype

A production-quality Next.js prototype demonstrating a future ChatGPT feature: **Evaluation Workspace** — helping users critically evaluate AI-generated outputs before acting on them.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## Project Structure

```
eval-workspace/
├── app/
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Entry point
├── components/
│   ├── EvaluationWorkspace.tsx  # Root state orchestrator
│   ├── TopBar.tsx               # Header bar
│   ├── ChatArea.tsx             # Main chat + resume display
│   ├── EvalPanel.tsx            # Sliding eval panel
│   ├── data.ts                  # All mock data
│   └── tabs/
│       ├── TabReasoning.tsx     # Tab 1: Why the model responded this way
│       ├── TabAssumptions.tsx   # Tab 2: Assumptions made
│       ├── TabMissing.tsx       # Tab 3: Missing context
│       ├── TabAlternatives.tsx  # Tab 4: Alternative versions
│       └── TabUncertainty.tsx   # Tab 5: Uncertainty signals
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## User Flow

1. **Chat screen** — User prompt + ChatGPT response with resume summary
2. **Insight card** — "Evaluation Workspace" card with CTA to open panel
3. **Panel opens** — Smooth slide-in; 5 tabs to explore reasoning, assumptions, missing context, alternatives, and uncertainty
4. **Revise** — "Revise Using Insights" applies highlighted changes to the resume
5. **Checklist** — User reviews a before-you-use checklist, then accepts

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo at vercel.com and import the project
```

## Technology

- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **Framer Motion** — panel slide, tab transitions, highlight animations
- **Tailwind CSS** — utility styling
- **Lucide React** — icons
- No backend required — all state is client-side

## Design Principles

- Never shows trust scores, confidence percentages, or correctness claims
- Encourages human judgment — panel supports thinking, doesn't replace it
- Clean, minimal aesthetic inspired by OpenAI's product design language
- All uncertainty is communicated qualitatively (Strong Foundation / Context Dependent / Needs Verification)
