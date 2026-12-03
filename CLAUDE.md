# Sapore è Sapere — Claude Code Configuration

> **Canonical project knowledge lives in [AGENTS.md](AGENTS.md).**
> This file does not repeat it — it imports it, and adds only what is specific
> to Claude Code.

@AGENTS.md

## Claude Code specifics

### Loading

The import above pulls in `AGENTS.md`, so project structure, design tokens,
the content workflow and the deployment model come from there. Claude Code
v2.1.277 and later also read `AGENTS.md` on their own; keeping the import makes
this work on older versions and on setups where `AGENTS.md` is not picked up
automatically.

### Skills

Claude Code discovers skills in `.claude/skills/`, which is a **real directory
holding one symlink per skill**, pointing at the canonical copy:

```text
.claude/skills/restaurant-info   -> ../../.agents/skills/restaurant-info
.claude/skills/restaurant-vision -> ../../.agents/skills/restaurant-vision
```

Edit skills in `.agents/skills/`, never through the `.claude` prefix. Do not
replace the whole `.claude/skills` directory with a symlink: Claude Code supports
a single skill *entry* being a symlink, not the parent directory, and a
directory-level link silently yields no skills.

### Local settings

| File | Purpose |
|------|---------|
| `.claude/settings.local.json` | Pre-approved Bash permissions (npm, git, python3). Local only, not shared. |
| `.claude/launch.json` | Dev-server launch config: `npm run dev -- --port 5180 --strictPort` |

### Claude-only behaviour worth knowing

- Run `/context` to confirm `AGENTS.md` is listed under **Memory files**; that
  is the check that the import resolved.
- Prefer editing `css/main.css` and `src/main.js` in place: they ship to the
  browser exactly as written, with no bundling step (see the Deployment section
  of `AGENTS.md`).

---

**Project**: Sapore è Sapere Restaurant Website
**Primary Config**: `AGENTS.md`
**Last Updated**: 3 December 2026
