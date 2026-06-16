# JCS Ecosystem Map

A dedicated visual app for the JCS ecosystem — architecture diagrams and ecosystem maps only. No master TOC, no markdown narratives. The graphic is the product.

Sibling to [jcs-technical-app](https://github.com/jackcooperyc/jcs-technical-app), which remains the canonical documentation viewer.

## What it shows

Four presentation **lenses**, each mapped to a canonical Mermaid diagram:

| Lens | Diagram |
|------|---------|
| Ecosystem | Full brand + UIN + ownership map |
| Commerce & intelligence | Discovery → ops → UIN → claim → ads |
| BudBook data | Core entity relationships |
| Live media bridge | BudBook ↔ BudBeat sequence |

Diagram sources live in `src/architecture/diagramSource.ts` (aligned with `jcs-technical-app/diagram-viewer/src/architecture/diagramSource.ts`). Keep both in sync when architecture changes.

## Development

Node `22.22.0` (see `.node-version`).

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:5174](http://127.0.0.1:5174). Port **5174** is pinned so this app does not collide with the technical viewer on **5173**.

### Local sibling apps

| App | Port | Command |
|-----|------|---------|
| Ecosystem map (this repo) | 5174 | `npm run dev` |
| Technical docs viewer | 5173 | `cd ../jcs-technical-app/diagram-viewer && npm run dev` |

The header links to the technical app at `http://127.0.0.1:5173/` in dev. Override with `VITE_TECHNICAL_APP_URL`.

### URL hash routes

- `#lens=ecosystem` (default)
- `#lens=commerce`
- `#lens=data`
- `#lens=live`
- `#panel=glossary` — open glossary drawer
- `#panel=glossary&q=uin` — glossary search

## Scripts

- `npm run build` — type-check and production build
- `npm test` — lens and hash routing tests
- `npm run lint` — ESLint

## Design intent

1. **Full-bleed map** — diagram dominates the viewport
2. **Lens bar** — switch emphasis without document navigation
3. **Detail panel** — connection bullets from diagram outlines, not prose docs
4. **Glossary** — searchable node index with lens jump
5. **Export** — download current diagram as SVG
