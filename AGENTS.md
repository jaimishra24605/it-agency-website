# AGENTS.md — Persistent Project Instructions for AI Agents

## Project

**Name:** Digivora  
**Type:** Premium IT & Digital Solutions Agency Website  
**Stack:** React 19 + Vite 8 + TypeScript 7 + Tailwind CSS 4 + React Router 7 + Lucide React  
**Backend (Phase 15+):** Headless WordPress REST API  

---

## Critical Rules

1. **Never auto-commit or auto-push.** Always pause and report a suggested commit message.
2. **Never expose credentials** — no WordPress admin passwords, API keys, or secrets in source code.
3. **Never invent business content** — no fake client logos, reviews, awards, or statistics.
4. **Do not redesign approved components** without explicit instruction.
5. **Do not add unnecessary dependencies.** Zero-cost only where possible.
6. **Brand values live in `src/lib/brand.ts`** — do not hardcode them elsewhere.
7. **API calls live in `src/lib/api.ts`** — mock data lives in `src/data/`.
8. **Components must be reusable, typed, and focused.** Avoid `any`.
9. **Follow Figma design exactly** — do not invent new visual layouts.
10. **Respect reduced-motion** — use `prefers-reduced-motion` for all animations.

---

## Design Tokens (CSS custom properties in `src/index.css`)

| Token | Value |
|---|---|
| `--color-bg-primary` | `#080B15` |
| `--color-bg-secondary` | `#111728` |
| `--color-accent` | `#D8FA82` |
| `--color-accent-blue` | `#7296FF` |
| `--color-text` | `#F7F8FC` |
| `--color-muted` | `#ADB8CF` |
| `--color-border` | `#263148` |
| `--color-bg-light` | `#F1F3F8` |
| `--color-dark-text` | `#101727` |
| `--font-sans` | `'Inter', system-ui, sans-serif` |
| `--max-content` | `1280px` |

---

## Project Structure

```
src/
  assets/       Static assets (images, SVGs, fonts)
  components/   Reusable UI components
  layouts/      Page layout wrappers
  pages/        Page-level components (one per route)
  hooks/        Custom React hooks
  lib/          Utilities — brand.ts, api.ts
  types/        Shared TypeScript types (index.ts)
  data/         Typed mock data files (replace with API in Phase 16)
  styles/       Additional global styles if needed
  App.tsx       Root router
  main.tsx      Entry point
  index.css     Global styles and design tokens

wordpress/      WordPress CMS setup (Phase 15+)
public/         Static public assets
```

---

## Development Phases

| Phase | Scope |
|---|---|
| 01 | Project initialisation ✅ |
| 02 | Global design system ✅ |
| 03 | Header & desktop navigation |
| 04 | Mobile navigation |
| 05 | Hero section |
| 06 | Services section |
| 07 | Portfolio showcase |
| 08 | About & process sections |
| 09 | Pricing & trust sections |
| 10 | FAQ, CTA & footer |
| 11 | Services & dynamic detail pages |
| 12 | Portfolio & case study pages |
| 13 | About, pricing & blog pages |
| 14 | Contact, quotation & consultation |
| 15 | WordPress CMS development |
| 16 | WordPress REST API integration |
| 17 | Inquiry management & notifications |
| 18 | SEO, accessibility & performance |
| 19 | Testing & security audit |
| 20 | Hostinger deployment & handover |

---

## After Every Task — Report Format

1. Completed work
2. Changed files
3. Test results (lint / tsc / build)
4. Remaining issues
5. Suggested Git commit message
