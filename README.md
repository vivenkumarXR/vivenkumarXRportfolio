# vivenkumarxr.com

The source of my portfolio, [vivenkumarxr.com](https://vivenkumarxr.com). Built with React, TypeScript, Vite, Tailwind CSS and Three.js.

## Run it on your computer

```bash
npm install
npm run dev
```

## Publish it

```bash
npm run build
```

This writes the site to `dist`. GitHub Pages serves the `gh-pages` branch, so the contents of `dist` go there.

Two things in `public` are easy to lose and are part of every build:

- `CNAME` holds the domain name.
- `letslearnmorse` is the Morse code course at [vivenkumarxr.com/letslearnmorse](https://vivenkumarxr.com/letslearnmorse/).

## Where things are

- `src/constants/index.ts`: projects, jobs, articles, talks and certificates
- `src/pages`: the case studies, plus `meta.json` with each page's title and description
- `scripts/postbuild.mjs`: gives every page its own address, so links to case studies open directly

## Credits

- Globe: [Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by cmzw, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Fonts: Space Grotesk and JetBrains Mono, both under the SIL Open Font License
