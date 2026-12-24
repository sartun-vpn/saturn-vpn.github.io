# Control Panel (`saturn-panel`)

**`saturn-panel`** (`saturn-vpn/saturn-panel`, latest release **`26.12.24`**) provides a self-hosted web administration interface for **TrustTunnel / Saturn** VPN endpoints, plus a standalone zero-dependency Go panel (**`saturn-server-panel`**) inside the same repository.

## Two Deployment Models

| Panel | Language | Dependencies | Best For |
| --- | --- | --- | --- |
| **Primary `saturn-panel`** | Python 3.9+ / Flask / Waitress | `systemd`, Caddy (optional), Xray `v26.11.9` | Single-endpoint deployments with rich Xray routing, upstream cascades, geodata, ACME TLS, and automatic rollback updates |
| **`saturn-server-panel`** | Go (stdlib only) | Zero external Go deps | Multi-inbound isolation (one Endpoint process & certificate per Inbound), client portal (`/client`), quotas, API tokens, and tiny RAM footprint (~8.7 MB idle RSS) |

## Key Capabilities

- **Client management:** create, edit, bulk-toggle, delete, rotate passwords, per-client HTTP/2 & HTTP/3 limits, and export `saturn://` / `saturn://` / `saturn://` / `tt://` deep links, local QR codes, or TOML.
- **TLS & Certificates:** separate admin HTTPS (Caddy or external proxy) and endpoint TLS; supports self-signed pairs, uploaded PEMs, existing paths, or Let's Encrypt HTTP-01 via Certbot (`saturn-acme.timer`).
- **Routing & cascades:** Xray-core (`v26.11.9`) outbounds (HTTP, SOCKS5, VLESS, VMess, Trojan, Shadowsocks, Saturn cascades) with ordered domain/IP/geodata/port rules.
- **Security:** PBKDF2-SHA256 passwords, optional TOTP 2FA, IP/CIDR allowlist, CSP + HSTS headers, CSRF protection, bounded rate limits, and activity auditing.
- **Operations:** 1h/24h/7d/30d SQLite metrics history, logs viewer, diagnostics, verified ZIP backups (manual & scheduled), and guarded updates with rollback.

## Bundled Component Versions (`26.12.24`)

- **TrustTunnel Endpoint:** `v1.3.1`
- **TrustTunnel Client:** `v1.3.0`
- **Xray-core:** `v26.11.9`
