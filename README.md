# Digital Security Investigation Center (DSIC) — Website

Official public website project for the **Digital Security Investigation Center (DSIC)**, an independent cybersecurity initiative.

## Official Website

https://dsic-hq.github.io/

Public policies: https://dsic-hq.github.io/policies/

Privacy and Terms: https://dsic-hq.github.io/legal/

Responsible Disclosure: https://dsic-hq.github.io/responsible-disclosure/

## Project overview

The website presents DSIC's identity, planned service areas, research interests, public publications, organizational updates, and contact information. It is built with Astro and outputs a static website.

### Primary service areas

1. **Digital Incident Reports** — planned intake and initial review of reports concerning suspected digital incidents.
2. **Protected Domain Program** — planned low-impact monitoring of eligible websites and services, with responsible notification to verified owners or administrators.
3. **Website Security Assessment** — planned defensive reviews limited to assets covered by verified authorization and a documented scope.

Supporting activities include cybersecurity research, technical publications, analysis of publicly documented incidents, and open-source security engineering.

## Current operational status

**DSIC service requests may be submitted through the website's configured API forms. Submitting a request does not guarantee acceptance or a particular outcome. Requests are subject to review, authorization, scope, available resources, and applicable law. Do not submit passwords, authentication codes, payment-card security codes, or unrelated sensitive information. Before expanding services, maintain appropriate supervision, access controls, retention and deletion procedures, verified authorization workflows, and assigned operational responsibility.

DSIC is an independent initiative. It is not a police force, law-enforcement body, regulator, government agency, or emergency-response authority. It does not claim statutory powers or official accreditation.

## Technology

- Astro (static site generation)
- HTML, CSS, and lightweight browser JavaScript
- No UI framework or additional runtime dependency
- Responsive multi-page layout
- Dark and light themes with local preference persistence
- Reduced-motion support and keyboard skip navigation

## Local development

Requirements: Node.js version satisfying `package.json` and npm.

```bash
npm install
npm run dev
```

Astro will print the local development URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Project structure

```text
src/
  components/    Shared header, footer, and theme controls
  layouts/       Shared page layout and metadata
  pages/         Individual Astro pages and routes
  styles/        Design tokens and global/service styles
public/
  images/        Official DSIC logo
  fonts/         Optional locally hosted fonts
```

## Routes

- `/` — Home
- `/about` — About DSIC
- `/services` — Service overview
- `/report` — Digital Incident Reports preview
- `/protection-request` — Protected Domain Program preview
- `/security-review` — Website Security Assessment preview
- `/research` — Research areas
- `/publications` — Publications archive
- `/updates` — Public updates
- `/contact` — Public channels and notices

## Branding and content

The official emblem is stored at `public/images/DSIC_LOGO.png`. Favicon assets are stored in `public/`.

The site uses DM Sans and Manrope through Google Fonts, with local system fallbacks. An internet connection is required to load the remote font files; the site remains readable if they are unavailable.

## Release checklist

Before publishing:

- [ ] Run `npm run build` and review the generated pages.
- [ ] Confirm the deployment target, canonical URL, and any required Astro `site` or `base` configuration.
- [ ] Verify all external links and the official brand assets.
- [ ] Publish a privacy notice and terms appropriate to the actual operating jurisdiction and services.
- [ ] Keep all non-operational services clearly labelled as in development.
- [ ] Do not enable public intake, monitoring, or testing until legal/privacy review, adult supervision, authorization procedures, security controls, and operational readiness are in place.
- [ ] Confirm that no secrets, private data, or internal-only material are present in the repository.

## Git status

This repository contains the source code of the official DSIC website. The production website is published at https://dsic-hq.github.io/.


## Offline fonts and icons

Run `bash scripts/install-offline-assets.sh` to install the local Persian font asset and the Lucide SVG icon collection. See [OFFLINE-ASSETS.md](./OFFLINE-ASSETS.md) for licensing notes. The Persian home-page emblem faces right; the English version keeps its existing left-facing orientation.
