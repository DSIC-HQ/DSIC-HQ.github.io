# DSIC MVP update — 2026-12-08

## Publishing
- Updates and Publications now render as responsive cards (four columns on wide screens).
- The Control Room Create New action opens a dedicated publishing workspace instead of browser prompt dialogs.
- Editors support title, language, summary, full content, cover image URL, related link, draft save, publish, and edit.
- Content table migrations add `cover_url` and `link_url` without deleting existing SQLite records.

## Security Review
- Replaced the service request form with a live passive public-check interface for public domains and public IPv4 addresses.
- Checks include DNS A records, one homepage request over HTTPS (fallback HTTP), HTTP response code/time, public Server header, TLS certificate metadata, selected security headers, and basic page metadata/SEO signals.
- The checker rejects local/private/reserved targets and pins the outbound request to a previously resolved public IPv4 address.
- It does not perform port scans, directory enumeration, authentication testing, vulnerability probing, exploitation, or intrusive testing.
- IP geolocation, full SEO/GEO ranking, and source-code/backend security are not claimed because they cannot be reliably established from these public signals.

## Intake forms
- Email is required in Incident Reports and Protected Domain requests in English and Persian.
- The API also enforces this requirement, so it cannot be bypassed by submitting directly to the endpoint.

## Notes
- Existing SQLite data is preserved; schema changes are applied automatically when the API starts.
- Use only synthetic test data in this local MVP.
- Security checker requires the local API on port 4322 and the Astro site on port 4321.
