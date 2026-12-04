# priyanka-portfolio

My personal portfolio, built with Next.js and deployed on Vercel.

## Editing the site

Almost everything lives in **`content/site.ts`**:

- **Text:** intro, typing words, projects, timeline, links. Anything in `[brackets]` is a placeholder.
- **Colors:** change `theme` to `navycoral`, `teal`, `cobalt`, `sage`, `terracotta`, `berry`, `graphite` or `midnight`.
- **Photos:** put images in `public/photos/` and set `src` on a slide (e.g. `"/photos/lab.jpg"`), or `cover` on a project.
- **Résumé:** add `public/resume.pdf`.

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Deploying

Import this repo at [vercel.com/new](https://vercel.com/new). No settings needed; every push to `main` redeploys.
