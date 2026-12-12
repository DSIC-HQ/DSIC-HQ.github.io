# DSIC Control Room — Admin Access & Audit Update

## Control room changes

- Removed the Settings page, its navigation entry, and its settings API endpoints. Existing legacy settings data is not deleted.
- Rebuilt Activity Log as an audit trail with search, administrator, action, result, and date filters.
- Audit events include the administrator identity snapshot, action, details, timestamp, request method/path, remote address, result, user-agent, and structured metadata.
- Added event-detail inspection, CSV/JSON export, selected-event deletion, and clear-all deletion. Deletion actions are themselves recorded.
- Added separate view/manage permissions for incident reports, protected domains, security reviews, publications, updates, and audit logs, plus team management.
- Permissions are enforced by the API as well as the interface. View-only accounts cannot perform management operations.
- Added a My Account page so each administrator can change their own username and password.
- The first administrator (lowest account ID) is marked as the primary administrator. Other administrators cannot delete that account or change its permissions; the API rejects these operations.

## Database migration and data preservation

The API adds the required columns using additive SQLite migrations. Existing administrators, submissions, content, and audit records are retained. The migration marks the first existing administrator as primary. The update archive intentionally excludes the `data/` directory so extracting it over an existing project does not replace the local SQLite database or its backups.

Back up `data/dsic.sqlite*` before applying the update. Stop the API process before replacing project files, then restart it so the migration runs.

## Permission keys

- `reports_view`, `reports_manage`
- `domains_view`, `domains_manage`
- `reviews_view`, `reviews_manage`
- `publications_view`, `publications_manage`
- `updates_view`, `updates_manage`
- `audit_view`, `audit_manage`
- `team_manage`

A manage permission also grants the corresponding read access. Audit exports contain the currently filtered result set, up to 2,000 events per query.

## Validation

- `node --check server/index.js` passed.
- Inline Control Room JavaScript syntax check passed.
- API smoke tests passed for authentication, read-only access, denied write operations, denied audit deletion, and primary-account deletion protection.
- Existing SQLite database migration test passed with `PRAGMA integrity_check = ok` and existing records preserved.
- Astro production build was not run in the packaging environment because its installed Node.js version is below the project's declared minimum. Run `npm run build` on the project's Node.js 24 environment after applying the update.
