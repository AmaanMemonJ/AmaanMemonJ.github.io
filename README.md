# AmaanMemonJ.github.io

Source for my portfolio at **https://amaanmemon.me**, built with React, TypeScript, Vite and Tailwind CSS.

## Update the content

All the text, skills, projects and experience are in **`src/data/portfolio.ts`**. Edit that file, and the page updates to match.

## Run locally

```bash
npm install     # first time only
npm run dev     # open the URL it prints (usually http://localhost:5173)
```

## Deploy

Push to `main`. GitHub Actions builds the site and publishes it to GitHub Pages automatically.

- `public/CNAME` keeps the custom domain `amaanmemon.me`.
- Repo **Settings → Pages → Source** must be set to **GitHub Actions**.
