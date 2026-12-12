# DSIC frontend — GitHub Pages

This package contains the Astro frontend source and the static admin-panel UI. GitHub Actions builds it into static HTML/CSS/JS and deploys `dist/` to GitHub Pages.

## Setup
1. Push this project to the GitHub repository's `main` branch.
2. In repository Settings → Pages, set Build and deployment source to **GitHub Actions**.
3. The workflow `.github/workflows/deploy-pages.yml` runs `npm ci` and `npm run build`.
4. Frontend API requests are configured in `public/config.js` using `window.DSIC_API_BASE`.

## Important
The Cloudflare API must implement the same routes used by the frontend and allow CORS from the exact published Pages origin. The current Cloudflare Worker created from Hello World is not yet the DSIC API. Do not treat the admin panel or public forms as operational until the Worker migration is complete and tested.

Astro output is static (`dist/`). The Node server and SQLite database are intentionally excluded from this frontend package.
