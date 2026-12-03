# Sapore è Sapere — Gemini CLI Configuration

> **Canonical project knowledge lives in [AGENTS.md](AGENTS.md).**

Gemini CLI reads `GEMINI.md` as its context file. Everything this repository
needs an agent to know — structure, design tokens, skills, workflow, deployment
— is written once in `AGENTS.md`, imported below so Gemini CLI loads it
automatically (`@` import syntax):

@./AGENTS.md

The two skills (`restaurant-info`, `restaurant-vision`) live in
`.agents/skills/`, the cross-agent standard location, which Gemini CLI reads
directly.
