# Mohamed Abutaleb

My personal website: a short intro and a list of notes. Built with [Astro](https://astro.build), with a light/dark theme toggle.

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
- **Notes:** `src/content/notes/` (one `.md` or `.mdx` file per note)
- **Portrait:** replace `public/portrait-light.webp`
- **Colors and type:** `src/styles/global.css`

## Add a note

```sh
npm run note:create "A new title" "A short description"
```

The note starts as a draft. It is visible in `npm run dev` but left out of the build and RSS feed. Set `published: true` when it's ready.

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
