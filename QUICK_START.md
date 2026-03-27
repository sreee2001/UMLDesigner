# Quick Start

## Prerequisites

- Node.js 20+
- npm 10+

## Run Locally

1. Install dependencies:
   - `npm install`
2. Start development server:
   - `npm run dev`
3. Build for production:
   - `npm run build`
4. Preview production build:
   - `npm run preview`

## First Use Flow

1. Open **Home** in the app toolbar.
2. In **Create**, select a diagram family (Class, Sequence, Activity, State, Use Case, Component, Deployment, Workflow).
3. Choose:
   - **Create from Template** for starter nodes and connectors, or
   - **Create Blank Diagram** for an empty canvas in the selected family.
4. Drag elements from the **Elements** panel, connect them, and adjust relations from the **Connectors** panel and edge editor.
5. Use **Export JSON** / **Import JSON** for portable data and **Export PNG** for snapshots.

## Notes

- Autosave is local (IndexedDB on the same browser/device).
- Diagnostics are non-blocking guidance warnings and do not prevent editing.

## Static Deployment

This application is fully static and can be deployed to:

- GitHub Pages
- Netlify
- Vercel (static output)
- Cloudflare Pages

## Verification

- Lint: `npm run lint`
- Build: `npm run build`
- Playwright smoke capture: `node artifacts/playwright-capture.mjs`
