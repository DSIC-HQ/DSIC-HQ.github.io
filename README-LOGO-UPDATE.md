# DSIC Website Pro — Official Logo Update

This package includes the existing multipage Astro site and its Services pages.

## Official logo assets
- `public/images/DSIC_LOGO.png`: full official DSIC emblem, transparent background, optimized PNG.
- `public/favicon.ico`: browser tab icon.
- Header and footer now use the official PNG emblem.
- Browser icon metadata references the ICO and PNG assets.

## Install / update
Extract this archive into the existing `DSIC-Website-Pro` project root and allow files to be replaced.

```bash
cd ~/DSIC-Website-Pro
unzip -o ~/Downloads/DSIC-Website-Pro-Logo-Update.zip -d .
npm run dev
```

The three service forms remain front-end previews only; they do not submit or store data.
