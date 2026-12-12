# DSIC Local MVP — Service Intake and Case Management Update

This update expands the local development forms and administrator case workflow.

## Public service forms

- **Incident reports:** category, subtype, severity, platform/service, approximate date, ongoing status, evidence category, actions already taken, category-specific context, and optional contact email.
- **Protected Domain requests:** asset type, additional owner-controlled domains, monitoring interest, service importance, notification preference, and operational context.
- **Security review requests:** system type, environment, review focus, exclusions, desired outcome, and an optional internal authorization reference.
- English and Persian pages are updated. Incident-specific context appears after a category is selected.
- The API validates required fields server-side and bounds submitted text lengths.

## Administrator case management

- Open a case file to inspect every submitted field.
- Set case priority: low, normal, high, or urgent.
- Add and edit internal administrator notes. These notes are not returned to public form submitters.
- Change workflow status and search/filter the case list.
- Priority and internal notes are stored in SQLite. Existing databases are migrated automatically when the API starts.

## Run locally

Keep the API and Astro frontend running in separate terminals:

```bash
npm install
npm run admin:create
```

Terminal 1:

```bash
npm run api
```

Terminal 2:

```bash
npm run dev -- --host 127.0.0.1
```

- Website: http://localhost:4321/
- Admin console: http://localhost:4321/control-room/index.html
- API health: http://127.0.0.1:4322/api/health

## Important limitations

This is a local development MVP. Use synthetic test data only. Do not collect identity documents, passwords, one-time codes, private messages, payment credentials, or confidential incident evidence. No monitoring, scanning, penetration testing, enforcement, or incident response is activated by these forms. Security reviews require separately verified written authorization and a documented scope before any future work.
