# DSIC offline assets

## Local font

Persian pages use `B Nazanin` from `/public/fonts/B-Nazanin.ttf` through a local `@font-face` rule. Run:

```bash
bash scripts/install-offline-assets.sh
```

The download source notes that font-use permissions vary by font creator. Confirm the license permits redistribution and public website embedding before deploying. If it does not, replace the file with a properly licensed copy or remove it.

## Local icons

The site uses the `Icon.astro` component and local SVG files in `public/icons/lucide/`. The installer fetches the complete `lucide-static` SVG collection and its ISC license. After installation, icons are served from the DSIC website itself; no runtime CDN request is made.

## Emblem orientation

English pages retain the existing slight left-facing 3D presentation. Persian RTL pages use the opposite yaw and roll so the emblem faces right. The original logo image is not mirrored or modified.
