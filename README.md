# Pavan Seshu Kumar — portfolio

A one-page portfolio built with Next.js 16 (App Router), [Motion](https://motion.dev) for animation and
[Lenis](https://lenis.darkroom.engineering) for smooth scrolling.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What's on the page

- **Hero** — the name set as a monument that comes apart on scroll, plus a live "Ask about Pavan" chat
  that answers from the résumé (`lib/ask.js`, no backend).
- **Intro** — an Assess Pro exam screen whose code editor types itself.
- **Work** — six projects on a pinned stage; each one tears down the middle as you scroll and opens a
  drawer with the full write-up.
- **Figures, About, Stack, Contact, Footer** — count-up numbers, the record, an accordion of skills,
  the email as display type.

## Editing content

All text lives in `lib/content.js` (projects, figures, stack) and `lib/ask.js` (chat answers).
The UI fragments in `components/fragments/` are drawn in HTML; their sample labels illustrate the
features and are not screenshots of the shipped products. Replace them with real screenshots when you have them.

The résumé download is `public/Pavan_Seshu_Kumar_Resume.pdf`.
