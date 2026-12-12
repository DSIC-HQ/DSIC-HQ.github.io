# DSIC Local MVP

A local development MVP that preserves the existing Astro website and adds a Node.js API with SQLite storage.

## Requirements

- Node.js 22.23.4+ (Node 24 recommended)
- npm

## Setup

Terminal 1:

```bash
cd ~/DSIC-Website-Pro
npm install
npm run admin:create
```

Create an administrator username and password (minimum 14 characters).

Keep the API running in terminal 1:

```bash
npm run api
```

Terminal 2:

```bash
cd ~/DSIC-Website-Pro
npm run dev -- --host 127.0.0.1
```

URLs:

- Website: http://localhost:4321/
- Admin console: http://localhost:4321/control-room/index.html
- API health: http://127.0.0.1:4322/api/health

## Implemented

- Administrator login with scrypt password hashing
- Random HttpOnly session cookie, 8-hour expiry, SameSite=Strict
- Failed-login throttling
- Origin validation and CSRF validation for admin mutations
- SQLite storage for test submissions from Incident Reports, Protected Domain, and Security Review forms
- Admin review queue and status changes
- Create and publish Publications and Updates; published records appear in public archive pages
- Audit events for authentication, status changes, and content creation

## Data

SQLite database: `data/dsic.sqlite`. The data directory is ignored by Git. Stop the API before making a backup copy.

## MVP limitations

- Local-only. Do not expose this service to the public internet.
- Use synthetic, non-sensitive test data only. Do not submit real incident reports, identity data, confidential material, or credentials.
- Protected Domain requests are stored only; no automated monitoring runs.
- Security Review requests are stored only; no scanning, testing, or access to target systems occurs.
- Multi-user roles, password recovery/change UI, full team management, email delivery, attachments, automated backups, and public deployment hardening are not implemented.
- Legal/privacy review, retention policy, multi-role access controls, consent workflows, and an independent security review are required before any operational use.

The backend uses Node's built-in `node:sqlite`; some Node versions may print an ExperimentalWarning.
