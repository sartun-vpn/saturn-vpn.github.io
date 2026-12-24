# Operations & Routing

## Managing Endpoints & Clients

The **Saturn** endpoint page organizes native TOML settings into four validated tabs:

1. **General** — listen IP/port, `ipv6_available`, `allow_private_network_connections`, `ping_enable`, `speedtesaturn_enable`.
2. **Protocols** — HTTP/1.1 (required for per-client metrics), HTTP/2, HTTP/3 (QUIC), buffer and window tuning.
3. **Network** — handshake/connection timeouts, auth failure codes (`407`, `405`, `404`, `403`), per-client connection limits, credentials/rules paths, and native outbound (`direct` or `socks5`).
4. **Services & advanced** — reverse proxy, ICMP forwarding, Prometheus metrics, HTTPS subscription endpoint, and ordered connection filters.

Every change shows a validated **TOML diff preview**, writes a backup before applying atomically, restarts `saturn-endpoint.service` when active, and rolls back automatically if startup fails.

### Client Export Formats

- **`saturn://` / `saturn://` / `saturn://` / `tt://` deep link** — import directly into all Saturn desktop/mobile clients (both schemes accepted across panels and clients).
- **QR code** — generated locally in the browser (no external image services).
- **TOML** — native client configuration file.

## TLS & Let's Encrypt Certificates

Manage hosts under **TLS & Certificates**:

- Generate a self-signed pair (embedded directly into exported client links).
- Upload a PEM certificate chain and private key, or point to existing files readable by user `saturn`.
- Issue publicly trusted certificates via **Certbot HTTP-01** on managed Caddy setups (requires TCP 80). Renewals run automatically via `saturn-acme.timer` and isolate per-host failures so one broken domain never prevents other hosts from renewing.

## Xray Routing & Cascades

1. Open **Routing** and add outbounds: built-in `direct` (Freedom) and `block` (Blackhole), plus HTTP, SOCKS5, VLESS, VMess, Trojan, Shadowsocks, or **Saturn cascades** (up to 32 upstream TrustTunnel/Saturn clients on local SOCKS5 ports).
2. Upload custom `.dat` geodata files with optional SHA-256 verification.
3. Define ordered rules:
   - Domains: `domain:example.org`, `full:app.example.org`, `regexp:...`, `geosite:category-ads-all`, `ext:custom.dat:group`
   - IP/CIDR: `203.0.113.0/24`, `geoip:private`, `ext:custom-ip.dat:group`
   - Ports: `80,443,1000-2000`
4. Click **Validate in Xray** (`xray run -test`) before applying.

## Backups & Restore

Create manual or scheduled (daily/weekly) ZIP backups under **Backups**:

- Stored privately in `/var/lib/saturn/backups` with SHA-256 checksums.
- Automatic retention keeps the **7 newest** scheduled archives.
- Browser restore accepts archives up to 64 MiB and requires the current admin password; restoring replaces managed files and rolls back if services fail to start.

> **Security note:** Backup archives contain client credentials, TLS private keys, and any configured TOTP secret. Store off-server copies encrypted.
