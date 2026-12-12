// Central API configuration for DSIC Frontend & Control Room
// Set API_BASE_URL to your actual deployed Backend HTTPS URL before building/deploying to GitHub Pages.
// Example: API_BASE_URL: "https://api.yourdomain.example"
window.DSIC_CONFIG = {
  API_BASE_URL: ""
};

// Backward-compatible alias
window.DSIC_API_BASE = (window.DSIC_CONFIG.API_BASE_URL || "").replace(/\/+$/, "");
