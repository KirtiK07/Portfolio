# Kirti Kolare — Portfolio

Personal portfolio built with **React + Vite**, **Tailwind CSS**, **Three.js (react-three-fiber)** and **Framer Motion**.

## Updating the site

The repo is connected to Vercel, so **every push to `main` redeploys the live site automatically.**

| To change… | Edit |
| --- | --- |
| Resume PDF (download buttons) | Replace `public/KIRTI_KOLARE_Resume.pdf` — keep the same filename |
| About text, skills, experience, education, publication | `src/data.js` |
| Projects (add / remove / reorder, live + GitHub links) | `projects` array in `src/data.js` |

```bash
git add .
git commit -m "Update resume"
git push        # Vercel picks it up and redeploys in ~1 minute
```

## Local development

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build in dist/
```
