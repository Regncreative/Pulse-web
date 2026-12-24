# Pulse Website

Official landing page for [Pulse](https://github.com/Regncreative/PulseDiagnostics) — a modern, read-only Windows diagnostics platform.

Live: [pulsediagnostics.regncreative.com](https://pulsediagnostics.regncreative.com)

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Notes

- Release download buttons use GitHub Releases when an installer asset is published; until then CTAs point to the GitHub repo.
- The logo comes from the Pulse repo: `tools/branding/pulse_logo.py` has its shape and colors, `docs/branding/BRANDING.md` its rules. `PulseLogo.tsx` draws the same shape; the files in `public/brand/`, the favicons and `apple-touch-icon.png` are pictures of it.
