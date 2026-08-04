# Sapore è Sapere — Website Agent Configuration

> **Primary configuration lives in [CLAUDE.md](CLAUDE.md).**

This file is a pointer. For the complete project structure, design system,
content workflow, and deployment details, read `CLAUDE.md`.

## 🎯 Quick Reference

| Need | Go to |
|------|-------|
| Project structure, design tokens, workflow | [CLAUDE.md](CLAUDE.md) |
| Restaurant facts (menu, prices, hours, bios) | [.claude/skills/restaurant-info/](.claude/skills/restaurant-info/SKILL.md) |
| Brand voice and identity | [.claude/skills/restaurant-vision/](.claude/skills/restaurant-vision/SKILL.md) |
| Vite setup and scripts | [README-VITE.md](README-VITE.md) |
| Project overview | [README.md](README.md) |

## 📋 Essential Information

### Restaurant Identity
- **Name**: Sapore è Sapere
- **Site tagline**: *Il mare reinventato, dove il sapore nasce dal sapere.*
- **Location**: Via Marcello Mastroianni snc, 03100 Frosinone (FR), Italia
- **Phone**: +39 0775 1561428
- **Email**: Sapore.sapere@libero.it
- **Instagram**: @ristorantesaporeesapere
- **Opened**: 23 Maggio 2019
- **Chef**: Marco Taglione
- **Pastry Chef / Maître**: Marika Urbani

### Technology Stack
- **Framework**: none — static HTML/CSS
- **Build tool**: Vite 5.x
- **Typography**: Cormorant Garamond (serif) + Jost (sans-serif)
- **Theme**: dark slate (`#2b3037`) with brass accents (`#c2a368`)

## 🔄 Development Commands

```bash
npm install
npm run dev              # http://localhost:3000
npm run build            # → dist/
npm run preview          # http://localhost:4173
python3 -m http.server 8000
```

---

**Project**: Sapore è Sapere Restaurant Website
**Primary Config**: `CLAUDE.md`
**Last Updated**: 4 August 2026
**Repository**: https://github.com/AndreaRR18/sapere_sapore
