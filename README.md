# Mohamed Abutaleb

My personal website: a short intro and links. Built with [Astro](https://astro.build), with a light/dark theme toggle.

Adapted from the [Twoism](https://github.com/esafev/twoism) template by Euan Muir (MIT).

## Run locally

```sh
npm install
npm run dev
```

The dev server starts at `http://localhost:4321`.

## Build

```sh
npm run build
npm run preview
```

`npm run build` runs `astro check` and writes the static site to `dist/`.

## Customize

- **Name, description, URL, links:** `src/consts.ts`
- **Intro:** `src/content/intro.mdx`
- **Portrait:** replace `public/portrait-light.webp` and `public/portrait-dark.webp`
- **Colors and type:** `src/styles/global.css`

## Deploy to GitHub Pages

This repository is set up for a GitHub Pages user site at `https://abutalebco.github.io`.

1. Push to the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push.

## Optional image scripts

The template includes dithered image helpers. They require [Bun](https://bun.sh):

```sh
bun run portrait:create photo.jpg
bun run image:dither photo.jpg
```

## License

The original template is MIT licensed. See [LICENSE](LICENSE).
