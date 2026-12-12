# DSIC Frontend Deployment Guide (GitHub Pages)

## 1. Configure Your Actual Backend API URL
Open `public/config.js` and set `API_BASE_URL` to the actual HTTPS endpoint of your deployed Backend service:

```javascript
window.DSIC_CONFIG = {
  API_BASE_URL: "https://your-actual-backend-domain.example"
};
```

- Do **not** leave `API_BASE_URL` empty in production.
- Ensure your Backend `CORS_ORIGINS` environment variable includes your exact GitHub Pages origin (for example `https://dsic-hq.github.io`).
- Every page and the Control Room (`public/control-room/index.html`) read `window.DSIC_CONFIG.API_BASE_URL` centrally so users do not need to modify `localStorage` or browser settings.

## 2. Deploy to GitHub Pages
Push the `Frontend/` contents to the `main` branch of `DSIC-HQ/DSIC-HQ.github.io`:

```bash
git add .
git commit -m "Configure Backend API URL and deploy DSIC Frontend v4.1"
git push origin main
```

GitHub Actions (`.github/workflows/deploy-pages.yml`) runs `npm ci` and `npm run build` and publishes the built site to GitHub Pages.
