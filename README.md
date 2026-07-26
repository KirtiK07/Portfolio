# Portfolio

Personal portfolio site for Kirti Kolare — Data Science & AI/ML.

React + Tailwind CSS + Framer Motion, built with Vite. An "inference dashboard" aesthetic rather than a resume scroll: a typewriter hero, an interactive node-graph pipeline animation (also used as the hero backdrop), an orbit-layout skills section, and project cards whose hover state shows a short "how it works" flow instead of a static screenshot. All content in `src/data/content.js` is sourced from the actual résumé and the real GitHub repos it describes — nothing invented.

## Structure

```
src/
├── data/content.js        — single source of truth for all copy/projects
├── hooks/useTypewriter.js
└── components/
    ├── Nav.jsx, Hero.jsx, PipelineAnimation.jsx
    ├── About.jsx, Experience.jsx, Skills.jsx
    ├── Projects.jsx, ProjectCard.jsx, MiniFlow.jsx
    └── Contact.jsx, Footer.jsx
public/
├── resume.pdf, favicon.svg, og-image.svg
```

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs to dist/
npm run preview # serve the production build locally
```

## Deploy

Vite static build, deploys on Vercel with zero configuration (auto-detected).
