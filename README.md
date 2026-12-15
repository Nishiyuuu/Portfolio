# Portfolio

Personal site of Vladyslav Bychkovskyi: <https://nishiyuuu.github.io/Portfolio/>

One page built with React and Vite, with plain CSS. No external scripts, fonts or trackers.

## Features

- Polish, English and Ukrainian, chosen from the browser language and remembered
- Light and dark theme that follows the system setting until you switch it
- Projects shown in browser-like frames, each with a live demo and screenshot viewer (made-up demo data)
- Fonts (Geologica and Onest) are served from the site itself
- Content Security Policy in the production build
- Tests with Vitest and automatic deployment with GitHub Actions

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev      # development server
npm test         # tests
npm run build    # production build in dist/
npm run preview  # check the production build
```

## Structure

```
src/
  App.jsx          page layout
  components/      one file per part of the page
  i18n/            texts in three languages
  data.js          links, skills, certificates, screenshots
  preferences.js   language and theme hooks
  styles.css       all styles
public/            images, CV and certificates
tests/             Vitest tests
```

## Deployment

Every push to `main` runs the tests, builds the site and publishes it to GitHub Pages.
In the repository settings, Pages → Source must be set to **GitHub Actions**.
