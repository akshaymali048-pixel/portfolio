# Portfolio Showcase — Developer Portfolio for Generative AI Engineer

**Built by:** Akshay Mali  
**Role:** Generative AI Engineer  
**Project type:** Personal portfolio website (production-ready frontend)  
**Repository:** [github.com/akshaymali048-pixel/portfolio](https://github.com/akshaymali048-pixel/portfolio)

---

## Overview

A high-performance, dark-mode-first developer portfolio designed to showcase expertise in **LLMs, RAG pipelines, multi-agent systems, and MLOps**. The site uses a cinematic comic-book aesthetic (deep black + vibrant red accents) and includes interactive AI-themed widgets that demonstrate agentic workflow thinking — not just list skills on a static page.

This project was built end-to-end using modern frontend tooling and **AI-assisted development with Cursor**, turning a product requirements document (PRD) into a deployable portfolio in a structured, iterative workflow.

---

## Problem Statement

Traditional developer portfolios often fail to communicate **Generative AI engineering depth**. Recruiters and tech leads need to quickly see:

- Production experience with RAG, agents, and cloud AI stacks
- Evidence of systems thinking (orchestration, tool calling, retrieval)
- A portfolio that *feels* like the domain it represents

**Goal:** Build a portfolio that acts as both a **resume surface** and a **mini product demo** — readable, fast, accessible, and memorable.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **UI** | React 19 |
| **Styling** | Tailwind CSS v4 |
| **Fonts** | Geist Sans + Geist Mono (via `next/font`) |
| **Tooling** | ESLint, PostCSS |
| **Deployment** | Vercel-ready (`vercel.json`) |
| **Version Control** | Git + GitHub |
| **AI Development** | Cursor (AI pair-programming & agent-assisted implementation) |

### Why this stack?

- **Next.js App Router** — static generation, SEO metadata, fast loads, easy Vercel deploy
- **TypeScript** — type-safe content models for skills, experience, projects, and agent scripts
- **Tailwind CSS v4** — design tokens, sharp comic-book UI, responsive layout without heavy CSS files
- **React client components** — isolated interactivity (terminal animations, Agent Console) without over-hydrating the page

---

## Key Features Built

### 1. Hero Section + System Boot Terminal
- Bold hero with name, title, and CTAs
- Animated **system boot terminal** simulating agent initialization (`[init] RAG pipelines... OK`)
- Respects `prefers-reduced-motion` for accessibility

### 2. Technical Skill Matrix
- Six categorical skill grids aligned to real Gen AI stack:
  - Generative & Agentic AI
  - Frameworks & Libraries
  - Vector DBs & Retrieval
  - Cloud & Deployment
  - MLOps
  - Databases

### 3. Interactive Experience Timeline
- Vertical timeline for SDK Infotech, Globant, and JDIT roles
- Hover/focus expansion for bullet points
- Latest role open by default on desktop

### 4. Featured Projects Showcase
- Structured project cards with impact statements and tech stack badges
- Enterprise AI Workflow Agent, Voice Agent, Visual Chatbot

### 5. Agent Console (Interactive Demo)
- Frontend-simulated **agentic workflow terminal**
- Prompt chips (e.g. *Check RAG Experience*, *Review Cloud Skillset*)
- Line-by-line streaming of tool calls, vector DB queries, and agent responses
- Color-coded terminal output (User / Agent / Tool Call / Response)

### 6. Contact & Resume
- Direct contact block (email, phone, location)
- Work & project inquiry form (mailto workflow)
- Public resume download at `/resume.pdf`
- GitHub + LinkedIn integration

### 7. Global UX Polish
- Sticky navbar with mobile menu
- Skip-to-content link
- Open Graph + Twitter metadata
- Custom favicon and comic-book design system

---

## Architecture

```
src/
├── app/                    # Next.js App Router (layout, page, globals)
├── components/
│   ├── agent-console/      # Interactive Agent Console widget
│   ├── contact/            # Contact + inquiry form
│   ├── experience/         # Timeline component
│   ├── hero/               # Hero + boot terminal
│   ├── layout/             # Navbar, Footer, SocialLinks
│   ├── projects/           # Project cards
│   └── skills/             # Skill matrix grid
└── lib/                    # Content & config (skills, experience, projects, agent scripts)
```

**Design approach:**
- **Server components** for static sections (skills, projects, layout shell)
- **Client components** only where interaction is required (terminals, timeline hover, contact form, mobile nav)
- **Content separated from UI** — experience/projects/skills live in `src/lib/` for easy updates

---

## Built with Cursor (AI-Assisted Development)

This portfolio was developed using **Cursor** as an AI pair-programming environment — a meta-demonstration of how Gen AI engineers can accelerate product delivery while maintaining engineering rigor.

### How Cursor was used

| Phase | Cursor-assisted work |
|-------|----------------------|
| **Planning** | PRD review, scope breakdown, MVP vs polish recommendations |
| **Scaffolding** | Next.js + TypeScript + Tailwind project setup |
| **Implementation** | Hero, skill grid, timeline, projects, Agent Console, contact section |
| **Iteration** | UX fixes (deduplicated resume/contact CTAs, meaningful form copy) |
| **Quality** | Build verification, accessibility patterns, deployment guidance |

### What this demonstrates

- Ability to **translate requirements into working software** quickly
- Comfort using **AI tooling as a force multiplier**, not a replacement for engineering judgment
- Iterative refinement based on product feedback (layout, copy, accessibility)
- Shipping a cohesive frontend product from PRD → Git → deploy-ready repo

> *"I don't just build AI systems — I also use AI-native development workflows to ship production-quality software faster."*

---

## Engineering Highlights

- **Performance:** Static page generation, minimal client JS, optimized fonts
- **Accessibility:** Reduced-motion support, semantic HTML, keyboard-friendly timeline, skip link
- **Maintainability:** Centralized site config (`src/lib/site.ts`), reusable design tokens
- **SEO:** Metadata, Open Graph, structured page sections with anchor navigation
- **No backend required:** Agent Console and boot terminal are pure frontend simulations — fast, secure, zero API cost

---

## Sample Agent Console Flow

When a visitor clicks **"Check RAG Experience"**, the console simulates:

```
[User] "Check RAG Experience"
[Agent] Thought: Need to scan vector stores and retrieval pipelines...
[Tool Call] Vector_DB_Search(query="RAG pipelines semantic retrieval")
[Response] Found 3 matches — Enterprise AI Automation Agent, Voice Agent, Visual Chatbot
[Agent] Done. Akshay has 3+ years building production RAG systems...
```

This mirrors real agentic patterns: **reasoning → tool call → retrieval → synthesis**.

---

## Run Locally

```bash
git clone https://github.com/akshaymali048-pixel/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production build

```bash
npm run build
npm start
```

---

## Deploy

Deploy to **Vercel** by importing the GitHub repository. The site is configured for zero-config Next.js deployment.

**Live URL:** *(add your Vercel URL here after deploy)*  
**Resume:** `https://your-domain.vercel.app/resume.pdf`

---

## Presentation Talking Points

Use these when presenting this project in interviews, on LinkedIn, or in a portfolio review:

1. **Domain-aligned UX** — The portfolio itself demonstrates Gen AI concepts (agent console, RAG-themed boot sequence).
2. **Full-stack frontend ownership** — From design system to interactive widgets to deploy pipeline.
3. **AI-native workflow** — Built with Cursor using PRD-driven, iterative AI-assisted development.
4. **Production mindset** — Accessibility, SEO, mobile nav, deduplicated CTAs, public resume path.
5. **Extensible architecture** — Content lives in typed lib files; easy to add case studies or blog later.

---

## Future Enhancements

- [ ] Live contact form backend (Resend / Formspree)
- [ ] Project case-study detail pages
- [ ] Blog / AI engineering notes section
- [ ] Analytics (Plausible / GA4)
- [ ] Custom domain + OG preview image

---

## Author

**Akshay Mali**  
Generative AI Engineer | Multi-Agent Systems & RAG Pipelines  

- Email: maliakshay3517@gmail.com  
- Phone: +91-9209747007  
- Location: Pune, Maharashtra  
- GitHub: [github.com/akshaymali3517](https://github.com/akshaymali3517)  
- LinkedIn: [linkedin.com/in/akshaymali](https://www.linkedin.com/in/akshaymali/)

---

*Built with Next.js, TypeScript, Tailwind CSS, and Cursor.*
