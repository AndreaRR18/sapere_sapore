# Sapore è Sapere — Agent Configuration Reference

> Primary technical reference for the Sapore è Sapere restaurant website.
> This file is the source of truth for structure, design system, and workflow.

## 🎯 Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # → dist/
npm run preview      # http://localhost:4173

# No-dependency alternative
python3 -m http.server 8000
```

## 🏗️ Project Structure

```
.
├── HTML pages (6 files — 5 in the nav, plus a 404)
│   ├── index.html           # Home
│   ├── chef.html            # Chef Marco Taglione + Marika Urbani
│   ├── menu.html            # Full menu
│   ├── vini.html            # Wine list
│   ├── contatti.html        # Contact, hours, location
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
├── Agent configuration
│   ├── CLAUDE.md            # This file — primary reference
│   ├── AGENT.md             # Thin pointer to this file
│   ├── .claude/skills/      # Claude skills (canonical content)
│   └── .vibe/skills/        # Vibe skills — a MIRROR of .claude/skills
│
└── Project files
    ├── package.json         # Vite 5.x
    ├── vite.config.js       # Multi-page build config
    ├── README.md
    ├── README-VITE.md
    ├── .gitignore
    ├── .nojekyll
    └── .github/workflows/deploy.yml   # GitHub Pages deploy
```

### Unused-but-intended assets

Three images are shipped in the repo but referenced by no page. They are **not
dead** — `restaurant-vision/references/website-plan.md` lists them as planned
work, so do not delete them:

| Asset | Planned use |
|-------|-------------|
| `logo/logo.jpg` | Replace the "S" monogram in nav + footer |
| `restaurant/restaurant_2.jpg` | "La storia" teaser section |
| `certificates/italian_accademy.png` | Second chef credential on the chef page |

### ⚠️ `.vibe/skills/` mirrors `.claude/skills/` — keep them in sync

`.vibe/skills/` contains **both** `restaurant-info` and `restaurant-vision`, as
byte-identical copies of their `.claude/skills/` counterparts. When you change a
reference file under `.claude/skills/`, copy the same change to `.vibe/skills/`
or the two agents will disagree:

```bash
cp .claude/skills/restaurant-info/references/menu.md \
   .vibe/skills/restaurant-info/references/menu.md
```

## 📚 Skills

### `.claude/skills/restaurant-info/` — canonical restaurant data
- `references/business-info.md` — story, contacts, address, opening hours
- `references/menu.md` — full menu with prices, allergen/HACCP notes
- `references/chef-and-wine.md` — chef bio, Marika Urbani, wine list

Use for **all factual content**: dish names, prices, hours, contacts.

### `.claude/skills/restaurant-vision/` — brand and voice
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

**Fonts**: Cormorant Garamond (`--serif`), Jost (`--sans`), loaded from Google Fonts.

**Breakpoints** (all `max-width`): `900px` (desktop ↔ mobile nav), `860px`,
`700px`, `560px`, `480px`. Plus `prefers-reduced-motion` and `print` rules.

**Components**: hexagonal logo mark, CSS-only mobile nav (checkbox toggle),
cards with brass hover, `.menu-group` / `.menu-item` dotted-leader menu rows,
persistent WhatsApp reservation bar.

## 🔄 Content Update Workflow

1. **Update canonical data first** in `.claude/skills/*/references/`
2. **Mirror to `.vibe/skills/`** (see sync note above)
3. **Propagate** to the HTML pages
4. **Check cross-page references** — dish names appear in `index.html` copy and
   image `alt` text, not just `menu.html`
5. **Test**: `npm run dev`, then `npm run build`

## 🎯 Hierarchy of Truth

1. **CLAUDE.md** (this file) — technical architecture
2. **`.claude/skills/restaurant-info/`** — factual data
3. **`.claude/skills/restaurant-vision/`** — brand guidelines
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
>   `deploy.yml` or it will not be published.

- **Repository**: https://github.com/AndreaRR18/sapere_sapore
- **Published site**: https://andrearr18.github.io/sapere_sapore/

## 🔗 Related Documentation

- [Restaurant Data](.claude/skills/restaurant-info/SKILL.md)
- [Brand Vision](.claude/skills/restaurant-vision/SKILL.md)
- [Vite Instructions](README-VITE.md)
- [Project Overview](README.md)

---

**Project**: Sapore è Sapere Restaurant Website
**Version**: 1.0.0
**Last Updated**: 4 August 2026
