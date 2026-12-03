# Sapore è Sapere

> **Dove il sapore incontra il sapere**

Sito web statico del ristorante **Sapore è Sapere** — Frosinone (FR), Italia.
Cucina creativa di pesce, piatti originali e abbinamenti inediti nati dalle esperienze stellate dello chef Marco Taglione e della pasticcera Marika Urbani.

## 🎯 Identità

- **Nome**: Sapore è Sapere
- **Indirizzo**: Via Marcello Mastroianni snc, 03100 Frosinone (FR) ⭐
- **Telefono**: +39 0775 1561428
- **Email**: Sapore.sapere@libero.it
- **Instagram**: @ristorantesaporeesapere
- **Apertura**: 23 Maggio 2019
- **Cucina**: Creativa di pesce, proposte vegetariane, abbinamenti inediti
- **Carta vini**: Oltre 100 etichette selezionate

## 🛠 Stack

**Static Site with Vite for Development**

- **Framework**: Nessuno (Static HTML/CSS)
- **Build Tool**: [Vite](https://vitejs.dev/) 8.x (solo per sviluppo locale)
- **Language**: HTML5 + CSS3 puro
- **Fonts**: Cormorant Garamond (serif) + Jost (sans-serif), auto-ospitati in `assets/fonts/` (WOFF2)
- **Responsive**: Sì, mobile-first con breakpoints
- **Performance**: JavaScript minimo e facoltativo (progressive enhancement: il sito funziona anche senza); zero richieste a server di terzi
- **Accessibilità**: ARIA, focus styles, reduced motion support

## 📁 Struttura

```
.
├── index.html          # Home - Benvenuti, cucina, storia
├── chef.html           # Lo Chef - Bio Marco Taglione, Marika Urbani
├── menu.html           # Menù - Antipasti, Primi, Secondi, Dolci, prezzi
├── vini.html           # Vini - Cantina con oltre 100 etichette
├── contatti.html       # Contatti - Orari, indirizzo, prenotazioni
├── privacy.html        # Informativa privacy (GDPR) — link nel footer di ogni pagina
├── 404.html            # Pagina non trovata
├── 
├── src/
│   └── main.js          # Entry point JavaScript (ES module)
├── 
├── css/
│   └── main.css         # Unico foglio di stile del sito
├── 
├── assets/
│   ├── favicon.svg       # Icona del sito
│   ├── fonts/            # Font WOFF2 self-hosted (Cormorant Garamond, Jost)
│   └── images/           # Tutte le immagini organizzate per categoria
│       ├── restaurant/   # Foto del ristorante (interni, esterni)
│       │   ├── restaurant_1.jpg
│       │   └── restaurant_2.jpg
│       ├── chef_taglione/ # Foto dello chef
│       │   ├── chef_taglione.jpg
│       │   ├── chef_taglione_2.jpg
│       │   ├── chef_taglione_3.jpg
│       │   ├── chef_taglione_4.jpg
│       │   └── chef_taglione_5.jpg
│       ├── dishes/        # Foto dei piatti
│       │   ├── dish_1.jpg
│       │   ├── dish_2.jpg
│       │   ├── dish_3.jpg
│       │   ├── dish_4.jpg
│       │   ├── dish_5.jpg
│       │   └── dish_6.jpg
│       ├── wines/         # Foto dei vini
│       │   ├── wine_1.jpg
│       │   ├── wine_2.jpg
│       │   └── ...
│       ├── certificates/ # Certificati dello chef
│       │   ├── best_young_chef.jpg
│       │   └── italian_accademy.png
│       └── logo/          # Logo e brand
├── 
├── AGENTS.md             # Guida canonica per ogni agente AI (fonte primaria)
├── CLAUDE.md             # Claude Code: importa AGENTS.md + specifiche Claude
├── GEMINI.md             # Gemini CLI: rimando ad AGENTS.md
├── .agents/              # Skills canoniche (unica copia reale)
│   └── skills/
│       ├── restaurant-info/   # Dati canonici del ristorante
│       │   ├── SKILL.md
│       │   └── references/
│       │       ├── business-info.md
│       │       ├── menu.md
│       │       └── chef-and-wine.md
│       └── restaurant-vision/ # Linee guida brand e vision
│           ├── SKILL.md
│           └── references/
│               ├── identity.md
│               ├── vision.md
│               ├── tone-of-voice.md
│               └── website-plan.md
├── .claude/              # Claude Code: skills con un symlink per skill
├── 
├── package.json          # Dipendenze Vite e script
├── vite.config.js        # Configurazione Vite per multi-page
├── .gitignore            # Regole git ignore
├── .nojekyll             # Compatibilità GitHub Pages
├── .github/              # Configurazione GitHub
├── README.md             # Questo file
└── README-VITE.md        # Istruzioni specifiche Vite
```

## 🌐 Pagine

| Pagina | Descrizione | Nav |
|--------|-------------|-----|
| `index.html` | Home con hero, cucina, storia, degustazione | ✅ |
| `chef.html` | Biografia chef Marco Taglione e pasticcera Marika Urbani | ✅ |
| `menu.html` | Menù completo con antipasti, primi, secondi, dessert, prezzi | ✅ |
| `vini.html` | Carta dei vini, cantina (oltre 100 etichette), degustazione | ✅ |
| `contatti.html` | Orari, indirizzo, social, prenotazioni | ✅ |
| `privacy.html` | Informativa privacy (GDPR): il sito non raccoglie dati (no form, cookie, analytics), prenotazione tramite link WhatsApp, hosting GitHub Pages, diritti | — (footer) |
| `404.html` | Pagina non trovata | — |

> **Nota**: `contatti.html` non include una mappa incorporata; l'indirizzo è in testo.

## 💻 Sviluppo Locale

### Opzione 1: Vite (Raccomandato)

```bash
# Installa dipendenze (solo prima volta)
npm install

# Avvia server di sviluppo con HMR
npm run dev
# Server su http://localhost:3000
```

### Opzione 2: Server Python (Semplice)

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## 🚀 Build & Deploy

### Build per Produzione

```bash
npm run build
# Crea cartella dist/ con file ottimizzati
```

### Deploy su GitHub Pages

1. Esegui il push del codice sul branch `main`.
2. Su GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**
3. Seleziona branch `main`, cartella `/ (root)`, salva
4. Il sito sarà online su `https://andrearr18.github.io/sapere_sapore/`

Il file `.nojekyll` evita che GitHub processi i file con Jekyll.

## 📝 Contenuti

I contenuti canonici (menù, prezzi, bio chef, contatti) sono mantenuti nel sistema di skills. 

### Fonti principali:
- **Dati Ristorante**: `.agents/skills/restaurant-info/references/business-info.md`
- **Menù**: `.agents/skills/restaurant-info/references/menu.md`
- **Chef/Vini**: `.agents/skills/restaurant-info/references/chef-and-wine.md`
- **Brand & Vision**: `.agents/skills/restaurant-vision/`

### Documentazione Tecnica:
- **Configurazione Completa**: `AGENTS.md`
- **Specifiche Claude Code**: `CLAUDE.md`
- **Struttura Progetto**: Questo file
- **Istruzioni Vite**: `README-VITE.md`

**Regola**: Aggiorna prima i file nelle directory `restaurant-info` e `restaurant-vision` dentro `.agents/skills/`, poi propaga le modifiche alle pagine HTML. Non serve rispecchiare nulla: `.agents/skills/` è l'unica copia reale ed è letta direttamente da Mistral Vibe, Codex e Gemini CLI; `.claude/skills/` contiene solo un symlink per skill, così anche Claude Code legge la stessa identica copia.

## 🎨 Design

- **Tema**: Ardesia scura (#2b3037) con accenti ottone (#c2a368)
- **Font**: Cormorant Garamond (serif) + Jost (sans-serif)
- **Responsive**: Mobile-first, adattato a tutti i device
- **Accessibilità**: Contrasto AA, navigazione tastiera, motion ridotto

## 🔗 Links Utili

- [Fontsource](https://fontsource.org/) — sorgente dei file WOFF2 auto-ospitati in `assets/fonts/`
- [Vite Documentation](https://vitejs.dev/)

## ✨ Features

- ✅ Navigazione responsive (mobile + desktop)
- ✅ Hero con sfondo ristorante e gradiente
- ✅ Card sistema per sezioni cucina
- ✅ Menù strutturato con categorie
- ✅ Galleria immagini con aspect ratio fisso
- ✅ Pulsante WhatsApp fluttuante
- ✅ Footer con social links
- ✅ Accessibilità completa
- ✅ SEO ready (meta tags, structure)
- ✅ Performance ottimizzata
- ✅ Privacy: nessun cookie di profilazione, nessuna risorsa caricata da server di terzi, informativa GDPR nel footer di ogni pagina

## 📄 License

© 2019-2026 Sapore è Sapere - Tutti i diritti riservati