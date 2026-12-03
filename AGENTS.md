# Sapore è Sapere — Agent Guide

> Canonical, tool-neutral briefing for every AI coding agent working in this
> repository — Mistral Vibe, Claude Code, Codex, Copilot, Cursor, Gemini CLI and
> the rest.
>
> **This file is the source of truth.** Tool-specific entry points
> ([CLAUDE.md](CLAUDE.md), [GEMINI.md](GEMINI.md)) only add what is specific to
> that one tool; they never repeat project knowledge.

## 🎯 Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # → dist/
npm run preview      # http://localhost:4173

# No-dependency alternative
python3 -m http.server 8000
```

There is **no test suite**. Verification is: `npm run build` succeeds, and the
edited page renders correctly in `npm run dev`.

## 🧭 Agent Tooling Map

The whole point of this layout: **one copy of every fact, one path per tool.**

| Tool | Instructions it reads | Skills it reads |
|------|----------------------|-----------------|
| **Mistral Vibe** | `AGENTS.md` | `.agents/skills/` |
| **Claude Code** | `AGENTS.md` (≥ 2.1.277) and `CLAUDE.md`, which imports it | `.claude/skills/` → `.agents/skills/` |
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/` |
| **GitHub Copilot** | `AGENTS.md` | — |
| **Gemini CLI** | `GEMINI.md` → `AGENTS.md` | `.agents/skills/` |
| **Cursor** | `AGENTS.md` | — |
| **Zed, Windsurf, Aider, Jules, Devin** | `AGENTS.md` | — |

This repository ships `AGENTS.md` and nothing else for the tools above: no
`.cursor/rules/`, no `.github/copilot-instructions.md`, no `.windsurfrules`.
Each of those tools reads `AGENTS.md`, and a second copy would only be a file
that drifts.

### One copy of the skills, two paths

`.agents/skills/` is the cross-agent standard location and holds the **only real
copy**. Vibe, Codex and Gemini CLI read it directly. Claude Code only looks in
`.claude/skills/`, so that directory exists as a real folder holding **one
symlink per skill**:

```text
.agents/skills/                  ← the real directory; edit here only
├── restaurant-info/
└── restaurant-vision/

.claude/skills/                  ← real directory, symlinks only
├── restaurant-info   -> ../../.agents/skills/restaurant-info
└── restaurant-vision -> ../../.agents/skills/restaurant-vision
```

Two rules keep this working:

1. **Edit only `.agents/skills/`.** Never replace a link with a real copy — that
   is what used to make the two tool copies drift apart.
2. **Keep `.claude/skills/` a real directory.** Claude Code's docs support a
   single skill entry being a symlink, not the whole `.claude/skills` directory
   (symlinking the directory itself is a known failure — see issue #38051).

Vibe needs no `.vibe/skills/` at all: `.agents/skills/` is already one of its
documented search paths.

**Windows:** a checkout without symlink support (`git config core.symlinks`)
materializes the links as text files and the skills will not load. Either enable
symlinks before cloning, or replace `.claude/skills/<name>` with real copies and
accept the duplication.

## 🏗️ Project Structure

```
.
├── HTML pages (7 files — 5 in the nav, plus privacy and a 404)
│   ├── index.html           # Home
│   ├── chef.html            # Chef Marco Taglione + Marika Urbani
│   ├── menu.html            # Full menu
│   ├── vini.html            # Wine list
│   ├── contatti.html        # Contact, hours, location
│   ├── privacy.html         # Informativa privacy (GDPR) — linked in every footer
│   └── 404.html             # Not-found page (a Vite build entry point)
│
├── Source
│   ├── src/main.js          # JS entry (ES module) — progressive enhancement only
│   ├── css/
│   │   └── main.css         # The one and only stylesheet
│   └── assets/
│       ├── favicon.svg
│       └── images/
│           ├── restaurant/    (2)
│           ├── chef_taglione/ (5)
│           ├── dishes/        (6)
│           ├── wines/         (16)
│           ├── certificates/  (2)
│           └── logo/          (1)
│
├── Agent configuration — tool-neutral first
│   ├── AGENTS.md            # This file — canonical for every agent
│   ├── CLAUDE.md            # Claude Code: imports AGENTS.md + Claude specifics
│   ├── GEMINI.md            # Gemini CLI: thin pointer to AGENTS.md
│   ├── .agents/skills/      # Canonical skills — the only real copy
│   └── .claude/skills/      # Claude Code path: one symlink per skill
│
└── Project files
    ├── package.json         # Vite 8.x
    ├── vite.config.js       # Multi-page build config
    ├── README.md
    ├── README-VITE.md
    ├── .gitignore
    ├── .nojekyll
    └── .github/workflows/deploy.yml   # GitHub Pages deploy
```

### Unused-but-intended assets

Three images are shipped in the repo but referenced by no page. They are **not
dead** — [website-plan.md](.agents/skills/restaurant-vision/references/website-plan.md)
lists them as planned work, so do not delete them:

| Asset | Planned use |
|-------|-------------|
| `logo/logo.jpg` | Replace the "S" monogram in nav + footer |
| `restaurant/restaurant_2.jpg` | "La storia" teaser section |
| `certificates/italian_accademy.png` | Second chef credential on the chef page |

## 📚 Skills

Both skills live in `.agents/skills/` and are discovered by every tool through
the paths described above.

### `restaurant-info/` — canonical restaurant data
- `references/business-info.md` — story, contacts, address, opening hours
- `references/menu.md` — full menu with prices, allergen/HACCP notes
- `references/chef-and-wine.md` — chef bio, Marika Urbani, wine list

Use for **all factual content**: dish names, prices, hours, contacts.

### `restaurant-vision/` — brand and voice
- `references/identity.md` — brand pillars, visual identity
- `references/vision.md` — website purpose, goals, audiences
- `references/tone-of-voice.md` — writing style, vocabulary
- `references/website-plan.md` — implementation roadmap

Use for **messaging, voice, and tone** decisions.

## 📄 Pages

| Page | Purpose | Main sections |
|------|---------|---------------|
| `index.html` | Home | Hero, "La nostra cucina", "La nostra storia", Menù Degustazione CTA, "Dalla cucina" gallery |
| `chef.html` | Chef | Marco Taglione bio, 9-stop career timeline, Marika Urbani, certifications |
| `menu.html` | Menu | Degustazione "Sapere" (5 courses, € 50), wine pairings, antipasti / primi / secondi / dessert / cioccolato, HACCP + allergen notes |
| `vini.html` | Wine | "La carta dei vini", "La cantina" (oltre 100 etichette), "Degustazione vini" (3 calici € 20 · 5 calici € 35) |
| `contatti.html` | Contact | "Dove trovarci", "Recapiti", "Orari di apertura" — **no embedded map** |
| `privacy.html` | Privacy notice | Informativa GDPR (art. 13): il sito non raccoglie dati (no form, no cookie, no analytics, no storage, asset self-hosted), prenotazione via link `wa.me` che apre WhatsApp, hosting GitHub Pages, diritti dell'interessato |
| `404.html` | Not found | Minimal page with nav back into the site |

> `vini.html` is organised by narrative sections, **not** by wine region.
> There are no per-region (Piemonte / Toscana / Bianchi) blocks.

## 🎨 Design System

Defined as CSS custom properties at the top of `css/main.css`:

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `#2b3037` | Deep slate — page background |
| `--bg-soft` | `#343a43` | Logo slate — cards / surfaces |
| `--bg-deep` | `#23272d` | Footer / darkest band |
| `--text` | `#ece8de` | Ivory, from the logo wordmark |
| `--muted` | `#a8aeb8` | Cool secondary text |
| `--muted-soft` | `#8b919b` | Tertiary / captions |
| `--brass` | `#c2a368` | Brass accent |
| `--brass-soft` | `#d8bd8b` | Lighter brass |
| `--maxw` | `1240px` | Container max width |

**Fonts**: Cormorant Garamond (`--serif`), Jost (`--sans`) — **self-hosted WOFF2** in `assets/fonts/` via `@font-face` in `css/main.css`. No requests to third-party servers (privacy).

**Breakpoints** (all `max-width`): `900px` (desktop ↔ mobile nav), `860px`,
`700px`, `560px`, `480px`. Plus `prefers-reduced-motion` and `print` rules.

**Components**: hexagonal logo mark, CSS-only mobile nav (checkbox toggle),
cards with brass hover, `.menu-group` / `.menu-item` dotted-leader menu rows,
persistent WhatsApp reservation bar.

**Privacy promises the code must keep** — `privacy.html` states them publicly,
so a change that breaks one must update that page too:
- no request to third-party servers (fonts, scripts, images all self-hosted; no
  embeds);
- no cookies, no `localStorage` / `sessionStorage`;
- every page fully usable with JavaScript disabled: the reservation bar's
  entrance is CSS-only, and scroll reveals are tagged by JS, so nothing is
  hidden when it does not run.

## 🔄 Content Update Workflow

1. **Update canonical data first** in `.agents/skills/*/references/`
2. **Propagate** to the HTML pages (no mirroring step — the symlinks handle that)
3. **Check cross-page references** — dish names appear in `index.html` copy and
   image `alt` text, not just `menu.html`
4. **Test**: `npm run dev`, then `npm run build`

## 🎯 Hierarchy of Truth

1. **AGENTS.md** (this file) — technical architecture
2. **`.agents/skills/restaurant-info/`** — factual data
3. **`.agents/skills/restaurant-vision/`** — brand guidelines
4. **HTML files** — implementation

## 🚀 Deployment

GitHub Pages via `.github/workflows/deploy.yml` on push to `main`.

> **⚠️ The deploy does NOT run `npm run build`.** The workflow copies the raw
> sources (`*.html`, `css/`, `src/`, `assets/`) into `_site/` and publishes
> those. What ships is the source, unbundled and unminified — `dist/` is never
> deployed.
>
> Consequences worth knowing:
> - Vite is a **local dev convenience only**; `npm run build` is a check that
>   things still compile, not a release step.
> - Edits to `css/main.css` and `src/main.js` go live exactly as written, so
>   they must run natively in the browser (no bare module imports, no TS).
> - Any new top-level file or directory must be added to the `cp` line in
>   `deploy.yml` or it will not be published. Agent config is dot-file
>   configuration and is deliberately not published.

- **Repository**: https://github.com/AndreaRR18/sapere_sapore
- **Published site**: https://andrearr18.github.io/sapere_sapore/

## 🔗 Related Documentation

- [Restaurant Data](.agents/skills/restaurant-info/SKILL.md)
- [Brand Vision](.agents/skills/restaurant-vision/SKILL.md)
- [Claude Code specifics](CLAUDE.md)
- [Vite Instructions](README-VITE.md)
- [Project Overview](README.md)

---

**Project**: Sapore è Sapere Restaurant Website
**Version**: 1.0.0
**Last Updated**: 3 December 2026
