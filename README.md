# akilauyanwatta.github.io

My portfolio site: https://akilauyanwatta.github.io

A fully static page built with [Astro](https://astro.build), with no JavaScript in the browser. The career chart is drawn as SVG when the site is built.

## Run it

You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

## Change it

- **Dates and projects:** `src/data/content.js`
- **Text:** `src/pages/index.astro`
- **Styles:** `src/styles/site.css`

Pushing to `main` publishes the site through GitHub Actions.

## Credits

The chart traces in `src/data/emg.json` are derived from [Ninapro](https://ninapro.hevs.ch/) DB1. The typeface is Atkinson Hyperlegible Next.
