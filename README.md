# Project Charter Draftsman (Web)

A modern, responsive web app for drafting professional project charters quickly with a guided workflow and export-ready output.

## What was built

- Catchy and professional landing page
- Guided charter drafting workspace
- Industry-specific starter templates (healthcare, fintech, education, sustainability)
- Live charter generation from structured inputs
- Export to Markdown, JSON, and PDF
- Saved drafts with local version history (save/load/delete)
- Accessibility-focused, high-contrast UI
- Responsive desktop/tablet/mobile layout
- Remotion demo video composition and render script

## Tech stack

- React + Vite
- Framer Motion
- jsPDF
- Remotion

## Quick start

```bash
npm install
npm run dev
```

Then open the local URL from Vite.

## Build and verify

```bash
npm run build
```

## Deploy on Vercel

This repository contains multiple projects, so deploy from the repository root.

### Vercel dashboard (recommended)

1. Import the repository to Vercel.
2. Leave **Root Directory** as the repository root.
3. Keep framework preset as **Vite**.
4. Confirm:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy.

### Vercel CLI

From the repository root:

```bash
vercel
```

For production deployment:

```bash
vercel --prod
```

## Render demo video

```bash
npm run video:render
```

Output:

- `out/project-charter-demo.mp4`

## Documentation references used

- [Vite Docs](https://vitejs.dev/guide/)
- [React Docs](https://react.dev/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Remotion Docs](https://www.remotion.dev/docs/)
- [WCAG 2 Overview](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [MDN Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)

## Process documentation

Detailed build and verification steps are documented in:

- `docs/IMPLEMENTATION_LOG.md`

## Product reference

- [Original app brief: Project Charter Draftsman](https://chatgpt.com/g/g-68dcde93af58819199924ee8e0098b05-project-charter-draftsman)

## Agent skill

`skill/charterdraft/` packages this app as a `SKILL.md` agent skill (Claude Code, Codex, Cursor and other
SKILL.md-compatible agents) with a zero-dependency Node CLI that keeps data in one local JSON file and
makes no network calls. The web app imports its rules from `skill/charterdraft/scripts/lib/core.mjs`, so the app and the skill always give the same results.

- Try it: `node skill/charterdraft/scripts/charter.mjs --help`
- Test: `npm run test`
- Package for a marketplace: `skill:npm run package:skill` → `skill/dist/charterdraft-skill.zip` (SKILL.md at the zip root)
