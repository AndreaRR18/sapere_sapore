# Sapore è Sapere - Development with Vite

This project now uses Vite for local development and building.

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

This will start Vite on port 3000 and open `http://localhost:3000` in your browser.

### Production Build

Build the site for production:

```bash
npm run build
```

This creates a `dist/` directory with optimized files.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
Sapore è Sapere/
├── index.html           # Home page
├── chef.html            # Chef biography
├── menu.html            # Complete menu
├── vini.html            # Wine selection
├── contatti.html        # Contact & reservations
├── privacy.html         # Informativa privacy (GDPR)
├── 404.html             # Not-found page
├── 
├── src/
│   └── main.js          # Main JavaScript entry point (ES module)
├── 
├── css/
│   └── main.css         # The site's only stylesheet
├── 
├── assets/
│   ├── favicon.svg       # Site icon
│   └── images/           # All images organized by category
│       ├── restaurant/   # Restaurant interior photos
│       │   ├── restaurant_1.jpg
│       │   └── restaurant_2.jpg
│       ├── chef_taglione/ # Chef biography photos
│       │   ├── chef_taglione.jpg
│       │   ├── chef_taglione_2.jpg
│       │   ├── chef_taglione_3.jpg
│       │   ├── chef_taglione_4.jpg
│       │   └── chef_taglione_5.jpg
│       ├── dishes/        # Dish photos for menu/gallery
│       │   ├── dish_1.jpg
│       │   ├── dish_2.jpg
│       │   ├── dish_3.jpg
│       │   ├── dish_4.jpg
│       │   ├── dish_5.jpg
│       │   └── dish_6.jpg
│       ├── wines/         # Wine photos
│       │   ├── wine_1.jpg
│       │   ├── wine_2.jpg
│       │   └── ...
│       ├── certificates/ # Chef certifications
│       │   ├── best_young_chef.jpg
│       │   └── italian_accademy.png
│       └── logo/          # Brand logo
├── 
├── AGENTS.md              # Canonical guide for every AI agent (primary source)
├── CLAUDE.md              # Claude Code: imports AGENTS.md + Claude specifics
├── GEMINI.md              # Gemini CLI: pointer to AGENTS.md
├── .agents/               # Canonical skills (the only real copy)
│   └── skills/
│       ├── restaurant-info/
│       └── restaurant-vision/
├── .claude/               # Claude Code: skills/, one symlink per skill
├── 
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and scripts
├── README.md            # Project documentation
└── README-VITE.md        # This file
```

## 🌐 Available Pages

- `/index.html` - Home page with hero, cuisine highlights, story, tasting menu CTA
- `/chef.html` - Chef Marco Taglione biography and Marika Urbani pastry chef section
- `/menu.html` - Complete menu with antipasti, primi, secondi, dessert, prices
- `/vini.html` - Wine list, cellar (100+ labels), and tasting-pairing options
- `/contatti.html` - Contact information, hours, address, social links, reservations
- `/privacy.html` - Informativa privacy (GDPR)
- `/404.html` - Not-found page

## 🔧 Configuration

### Vite Configuration

The `vite.config.js` file is configured for:
- Multi-page application (7 entry points: index, chef, menu, vini, contatti, privacy, 404)
- Development server on port 3000
- Static assets in `/assets` directory
- Output to `/dist` directory

### Agent Configuration

The project is configured for any AI coding agent, not just one:

- **Canonical**: `AGENTS.md` — complete technical documentation, read by Mistral
  Vibe, Codex, Copilot, Cursor, Gemini CLI, Zed, Windsurf, Aider and others
- **Claude Code**: `CLAUDE.md` — imports `AGENTS.md` and adds Claude-specific notes
- **Gemini CLI**: `GEMINI.md` — points at `AGENTS.md`
- **Skills**: `.agents/skills/` — the cross-agent standard location and the only
  real copy. Claude Code only reads `.claude/skills/`, so that folder holds one
  symlink per skill (not a directory-level symlink, which Claude Code does not
  follow). There is nothing to keep in sync.

For complete website structure and development guidelines, see `AGENTS.md`.

### Base Path

The site uses `base: './'` which means all paths are relative. This works well for:
- Local development
- GitHub Pages
- Any static hosting

## 💡 Development Tips

### Adding JavaScript

If you need to add JavaScript functionality, you can:
1. Add it to `src/main.js` (imported by all pages)
2. Create separate JS files and import them in specific pages
3. Use Vite's ES module system

### Adding CSS

For additional CSS:
1. Add to `css/main.css` (recommended for shared styles)
2. Create separate CSS files and import them
3. Use CSS pre-processors (Sass, Less) by installing the appropriate Vite plugin

### Adding Pages

To add a new page:
1. Create a new `.html` file in the root directory
2. Add it to the `rollupOptions.input` in `vite.config.js`
3. Add navigation link to all other pages

## 📋 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 🔄 Going Back to Simple HTML

If you prefer to go back to the simple static HTML approach without Vite:

1. Remove the `<script type="module" src="/src/main.js"></script>` from all HTML files
2. Run `python3 -m http.server 8000` to serve locally
3. Delete `node_modules/`, `package.json`, `vite.config.js`, and `src/`

## 📝 Notes

- This setup uses Vite 8.x
- All HTML files are treated as entry points
- The site works perfectly as static HTML/CSS - Vite just adds development convenience
- No runtime JavaScript is required for the site to function