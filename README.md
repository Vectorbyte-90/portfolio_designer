# Editorial Graphic Designer Portfolio

A premium, Swiss-editorial graphic designer portfolio built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**, featuring a built-in, PIN-protected `/admin` content manager backed by `localStorage`.

**Live Site:** [https://vectorbyte-90.github.io/portfolio_designer/](https://vectorbyte-90.github.io/portfolio_designer/)  
**Admin CMS:** [https://vectorbyte-90.github.io/portfolio_designer/admin](https://vectorbyte-90.github.io/portfolio_designer/admin)

---

## Features

- **Minimal Sticky Header**: Editable designer wordmark, live category filters (`All`, `Branding`, `Editorial`, `Packaging`, `Digital`) with superscript counts, `About` and `Contact` anchors, Light/Dark canvas toggle, and discreet `Admin` link.
- **Editorial Hero Section**: Positioning statement, live availability status badge, stacked `PORTFOLIO` typographic motif, framed identity spec card, and hand-drawn SVG arrow cue.
- **Portfolio Catalogue**: Toggle between an asymmetric 12-column Swiss **Grid** view and a compact **Index** row list view with instant floating hover image previews.
- **Case Study Viewer**: Full-bleed imagery, Client/Year/Role/Deliverables/Tools metadata bar, Problem & Solution breakdown, multi-image gallery with captions, and Previous/Next project navigation.
- **About, Diagonal CTA & Contact Footer**: Dark `"WHO AM I"` bio section, services & tools stack, dual-layer diagonal statement banner (`CRAFT. DELIVER. REPEAT.`) with violet accent pills, one-click **Copy Email Address**, and editable social links.
- **Built-in `/admin` CMS**:
  - PIN-protected access gate (default demo PIN: **`2026`**, editable in Site Settings).
  - Full CRUD for **Site Settings** and **Portfolio Projects** (including URL or local image upload compressed to base64, multiple gallery images with captions and reordering).
  - Move Up/Down project ordering, Featured & Published/Draft toggles.
  - **Export JSON**, **Import JSON**, and **Reset to Demo Data**.

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Customizing Content

### Option 1: Edit in `/admin` (No Code)
Visit `/admin`, unlock with the default PIN **`2026`**, and update Site Settings or Projects directly in the browser. Changes persist in `localStorage` and can be exported/imported via JSON backup.

### Option 2: Update Permanent Defaults in Code
To change the default content shown to every new visitor on the deployed site, edit `src/data/demoData.ts` (`DEMO_PORTFOLIO_DATA.settings` and `DEMO_PORTFOLIO_DATA.projects`). Local image assets live in `public/projects/` and are automatically resolved through `resolveAssetUrl()` so they work both locally and on GitHub Pages.

### Swapping Storage Later
All persistence logic lives inside `src/services/portfolioStore.ts` behind the `PortfolioStoreAdapter` interface, making it straightforward to swap `localStorage` for Firebase or Supabase later.

---

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml`, which automatically builds the Vite bundle, copies `dist/index.html` to `dist/404.html` for SPA deep-linking (`/admin`), and deploys to GitHub Pages on every push to `main`.

To deploy to a custom domain or root path, set the `VITE_BASE_PATH` environment variable (e.g., `VITE_BASE_PATH=/`).
