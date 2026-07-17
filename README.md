# c-c.github.io

GitHub Pages front-end for **c-c**, built with Nuxt, Vue and PrimeVue.

## Local development

```bash
npm install
npm run dev
```

## Static build

```bash
npm run generate
```

Nuxt writes the static site to `.output/public`.

## Publishing

- `master` keeps the source code.
- `.github/workflows/pages.yml` builds on every push to `master`.
- The generated static site is published to the `pages` branch.
- `public/CNAME` configures the custom domain as `c-c.run`.

After the first workflow run, configure GitHub Pages to serve from the
`pages` branch.
