# Priyanka Razdan — Portfolio

My personal portfolio, built with Next.js and deployed on Vercel.

## Editing the site

Almost everything lives in **`content/site.ts`**:

- **Text:** intro, typing words, projects, timeline, links. Anything in `[brackets]` is a placeholder.
- **Colors:** change `theme` to `navycoral`, `teal`, `cobalt`, `sage`, `terracotta`, `berry`, `graphite` or `midnight`.
- **Highlight cards:** the rotating cards next to the intro are `slides`. To show a photo on one, put the image in `public/photos/` and add `src: "/photos/lab.jpg"`.
- **Screenshots:** set `cover` on a project (e.g. `"/photos/makerlens.png"`).
- **Résumé:** add a copy without your phone number as `public/resume.pdf` and set `links.resume` to `"/resume.pdf"`. Until then the link opens LinkedIn.

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Deploying

Import this repo at [vercel.com/new](https://vercel.com/new). No settings needed; every push to `main` redeploys.
