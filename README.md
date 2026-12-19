# AmaanMemonJ.github.io

Source for my portfolio at **https://amaanmemon.me**, built with React, TypeScript, Vite and Tailwind CSS.

## Update the content

All the text, projects, experience and skills are in **`src/data/portfolio.ts`**. Edit that file and the page updates to match.

- **Photos:** put them in `public/images/` as `.webp`, about 1600px on the long side, then reference them in `photos` in `portfolio.ts` with their real width and height.
- **Layout:** each section is one file in `src/components/`, in the same order as the page.
- **Colours:** set in `src/index.css` under `@theme`: white page, warm ink `#1c1917`, bronze accent `#7a4a22`. They were taken from the graduation speech photo.

## Run locally

```bash
npm install     # first time only
npm run dev     # open the URL it prints (usually http://localhost:5173)
```

## Publish

Push to `main`. GitHub Actions builds the site and publishes it to GitHub Pages, usually within about a minute.

- `public/CNAME` keeps the custom domain `amaanmemon.me`.
- Repo **Settings → Pages → Source** must be set to **GitHub Actions**.

## Design tools

The design follows the [Taste Skill](https://github.com/Leonxlnx/taste-skill) ("cinema" direction) and [Vercel's Web Interface Guidelines](https://github.com/vercel-labs/agent-skills). Local copies of these Claude skills are installed in `.claude/skills/`, which is excluded from git.

The typeface is Instrument Sans, licensed under the SIL Open Font License (`public/fonts/OFL.txt`).

## Comparing versions (local only)

Saved versions are git tags `v1`, `v2`, `v3` ... Run `npm run versions` to build each one and open a switcher at http://127.0.0.1:5100 (buttons or keys 1–9, plus a width picker for phone/tablet views). Nothing here is deployed: the script lives in `scripts/` and its output in `.versions/` is git-ignored. To save a new version, commit and then `git tag v5`.
