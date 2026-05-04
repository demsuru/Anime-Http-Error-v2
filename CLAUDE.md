# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server at http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview production build
npm run lint     # ESLint (flat config, js/jsx only)
```

## Architecture

Single-page React app (Vite) with no router — everything lives in one view.

- `src/data/httpErrors.js` — source of truth for all HTTP error entries. Each entry has `{ code, name, description, image }`. `image` is a filename string (e.g. `"404.jpg"`) or `null` if not yet added. Descriptions are written in English and follow a two-part style: technical fact + anime metaphor.
- `src/components/ErrorCard.jsx` — renders one error. Color class is derived from the HTTP status code range: 1xx→`neon-blue`, 2xx→`neon-green`, 3xx→`neon-yellow`, 4xx→`neon-pink`, 5xx→`neon-red`. Cards with `image: null` display a `NO_IMG` placeholder div instead.
- `src/components/SearchBar.jsx` — controlled input; filtering happens in `App.jsx` via `useMemo` across code, name, and description fields.
- `public/images/` — drop anime images here. Filename must match the `image` field in `httpErrors.js`.

## Aesthetic rules

- Dark background (`#0a0a0f`), monospace font only (`Courier New`).
- Neon colors via CSS variables in `index.css`: `--neon-green`, `--neon-pink`, `--neon-cyan`, `--neon-yellow`, `--neon-blue`, `--neon-red`. Also available: `--bg-card` (`#0f0f1a`) for card backgrounds, `--border` (`#1a1a2e`), `--text`, `--text-dim`.
- Note: `--neon-cyan` is defined but not assigned to any code range — it's available for one-off accents only.
- Scanlines effect via a fixed `div.scanlines` overlay using `repeating-linear-gradient` (defined in `App.css`).
- Glow effects use `text-shadow` and `box-shadow` with the matching neon variable.
- Keep all styling within the existing CSS variable system — don't introduce new color values directly.
