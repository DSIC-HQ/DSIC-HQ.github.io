# DSIC Control Room — Final Update

## Overview stability
- Replaced positional metric updates (`stats[i]`) with stable `data-stat` bindings.
- Added defensive handling for incomplete API response arrays and optional Overview nodes.
- Added guarded error rendering so an unavailable target does not trigger a second exception.

## Interface refinement
- Added restrained hover/focus transitions, visible keyboard focus, improved narrow-screen layout, and reduced-motion support.
- Kept the existing bilingual EN/FA interface and local asset strategy.

## Backend hardening
- Enforced a single primary administrator with a partial unique SQLite index and a migration that preserves the existing primary account where present.
- Normalized permission parsing to the known permission allowlist; unknown keys are ignored.
- Bounded in-memory rate-limit maps to avoid unbounded growth in long-running local sessions.

## Verification performed
- `node --check server/index.js` passed.
- Inline Control Room JavaScript syntax check passed.
- Local API health endpoint returned HTTP 200.
- Unauthenticated admin API request returned HTTP 401.
- Limited administrator audit access test returned HTTP 403.
- Attempt by a secondary administrator to delete the primary administrator returned HTTP 403.

The Astro production build was not run in this build container because its installed Node.js version is 22.16.0 while this project declares Node.js >=22.23.4. Run `npm run build` on the user's Node.js 24 environment after installation.
