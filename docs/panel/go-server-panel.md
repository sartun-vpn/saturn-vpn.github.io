# Go Server Panel (`saturn-server-panel`)

`saturn-server-panel` is an independent, zero-dependency **Go** control panel living inside `saturn-vpn/saturn-panel/saturn-server-panel/`. It uses only the Go standard library (0 third-party Go modules), embeds its HTML/CSS/JS frontend into a single static binary, and isolates every **Inbound** as its own Endpoint process and certificate bundle.

## Installation on Linux

Download `saturn-server-panel-install.sh`, the matching `saturn-linux-{amd64,arm64}.tar.xz` archive, and its checksum from [saturn-panel Releases](https://github.com/saturn-vpn/saturn-panel/releases/latest), then run:

```bash
sudo bash saturn-server-panel-install.sh /absolute/path/to/saturn-linux-amd64.tar.xz
```

The installer downloads the pinned Endpoint (`v1.3.1`), verifies SHA-256, selects a free admin port, creates a dedicated unprivileged `saturn-server-panel` systemd service, and writes initial credentials to `/etc/saturn-server-panel/sign-in` (root-only). Re-running upgrades the binary cleanly while preserving state.

## Running Locally (Development)

```bash
go run . init
go run . serve -endpoint /absolute/path/to/saturn_endpoint
# With existing TLS certificate:
go run . serve -listen 127.0.0.1:8443 -tls-cert chain.pem -tls-key key.pem -endpoint /path/to/saturn_endpoint
```

## Key Features

- **Isolated Multi-Inbound Architecture:** Each Inbound runs its own Endpoint process, certificate bundle (per-Inbound private CA whose signing key is discarded after issuance), and credentials.
- **Client Self-Service Portal (`/client`):** Clients sign in with their VPN credentials to view status, expiry, byte quota, usage totals, active sessions, and copy their own connection link. Uses read-only metrics queries so `GET /client` never mutates state.
- **Quotas & Expiry:** Optional byte quotas (rx + tx) and expiry timestamps remove credentials and stop the affected Inbound automatically. Supports bulk creation (up to 50 clients), bulk edit/enable/disable/delete, tag filtering, copy, move, and password rotation.
- **Security:** PBKDF2-SHA256 verification unlocked outside `p.mu`, bounded 256-IP login rate limiter with oldest-entry eviction, TOTP 2FA (clears `saturn_session` cookie on toggle), CIDR IP allowlist, HSTS under TLS, and 128-event admin audit log.
- **Backups:** Online & offline snapshots with SHA-256 verification, automatic daily/weekly scheduling (pruned to the 7 newest copies), and pre-restore recovery backups.

## CLI Recovery & Backup Commands

```bash
# Reset password, clear TOTP & IP allowlist
sudo systemctl stop saturn-server-panel
sudo -u saturn-server-panel saturn reset-password -state /var/lib/saturn-server-panel
sudo systemctl start saturn-server-panel

# Offline backups
saturn backup -state /path/to/stopped-state -archive /private/path/panel.backup
saturn verify-backup -archive /private/path/panel.backup
saturn restore-backup -state /path/to/new-state -archive /private/path/panel.backup
```

## Building from Source

```bash
cd saturn-server-panel
go vet ./...
go test -race ./...
CGO_ENABLED=0 go build -trimpath -ldflags="-s -w -X main.version=26.12.24" -o saturn .
```
