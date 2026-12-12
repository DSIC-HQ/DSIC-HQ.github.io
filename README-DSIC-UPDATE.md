# DSIC Website — Updated Package

This package combines the multipage Astro website and the Services pages, with the official DSIC emblem integrated into the site.

## Included
- Existing Home, About, Research, Publications, Updates, and Contact pages
- Services hub and the three preview-only request pages: Incident Report, Website Protection Request, and Security Review Request
- Official transparent emblem at `public/images/dsic-logo.png`, used in the header and footer
- `public/favicon.ico` used as the browser tab icon
- PNG favicon fallback and Apple touch icon link
- Existing dark/light theme and responsive navigation

## Apply to the existing Astro project
Extract this ZIP into the root of `DSIC-Website-Pro` and allow files to merge/overwrite. Do not delete `package.json`, `astro.config.mjs`, `tsconfig.json`, or `node_modules` from your existing project.

Then run:

```bash
npm run dev
```

For a production check:

```bash
npm run build
```

## Important: forms are not live
The three service forms are front-end previews only. They do not submit or store information. Do not connect them to a public endpoint until legal/privacy review, adult oversight, secure backend controls, verified authorization workflows, and operational staffing are in place.
