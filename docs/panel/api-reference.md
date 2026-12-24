# API & Security Reference

## Primary Panel (`saturn-panel` Python)

All administrative routes live beneath the configured panel path (default `/saturn/`).

- **Authentication:** Session cookie with `HttpOnly`, `SameSite=Lax`, and `Secure` when served over HTTPS.
- **CSRF:** State-changing requests (`POST`, `PUT`, `DELETE`) require a valid CSRF token bound to the current session.
- **Security Headers:**
  - `Content-Security-Policy` with `img-src 'self' data:` (permits inline data-URI QR codes and SVG favicons without external hosts)
  - `Strict-Transport-Security` emitted automatically under HTTPS/TLS
  - `X-Content-Type-Options: nosniff`
- **Validation & Safety:**
  - Bounded `current_password` verification and validated `/settings` `address` input
  - `--logfile` strictly confined to `/var/lib/saturn/logs`
  - Snapshot backups taken before `/endpoint/source` and `/launch` mutations
  - Settings cache returns shallow copies (`.copy()`) and includes `st_ino` to detect atomic file replacements cleanly
- **Audit Trail:** Administrative events are logged without secrets to `/var/lib/saturn/activity.jsonl` and `journalctl -u saturn`.

## Go Server Panel (`saturn-server-panel`)

`saturn-server-panel` supports named, revocable bearer **API tokens** created under **Settings** (subject to the administrator IP allowlist).

### Key Route Groups

- **Admin Web UI:** `/` (Overview, Inbounds, Outbounds, Backups, Diagnostics, Settings)
- **Client Self-Service Portal:** `/client` (authenticated with client VPN credentials; read-only metrics inspection)
- **Static Assets:** `/web/panel.css`, `/web/panel.js`, `/web/favicon.svg` (cached)
- **Administrative API:** Token-authenticated endpoints for listing/managing Inbounds, creating/editing/rotating/deleting clients, and exporting native `saturn://` / `saturn://` / `saturn://` / `tt://` links. See [`saturn-server-panel/API.md`](https://github.com/saturn-vpn/saturn-panel/blob/main/saturn-server-panel/API.md) for the complete request/response schema.

### Rate Limits & Lockouts

- **Per-IP login throttling:** Bounded 256-entry map with oldest-entry eviction prevents memory exhaustion under distributed floods.
- **PBKDF2 concurrency:** Password verification runs outside the panel mutex so slow hashing never stalls dashboard reads or active sessions.
- **TOTP replay prevention:** Used 6-digit codes are rejected until their window expires (persisted across restarts); toggling TOTP invalidates `saturn_session`.
- **Deep links:** Both `saturn://?`, `saturn://?`, and `tt://?` URLs are recognized by `backend.py`, `endpoint.go`, and `web/panel.js`.
