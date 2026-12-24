# Panel Installation

Requires **Debian** or **Ubuntu** (x86-64 or ARM64) with `systemd` and Python 3.9+.

## Quick Install (IP Only, No Domain)

```bash
curl -fsSL -o /tmp/saturn-bootstrap.sh https://github.com/saturn-vpn/saturn-panel/releases/latest/download/bootstrap.sh
sudo bash /tmp/saturn-bootstrap.sh
```

The installer verifies the release archive's SHA-256 checksum, starts the panel on `http://SERVER-IP:8080/saturn/`, and writes initial credentials to `/root/saturn-signin.txt` (`umask 077`).

Reprint the panel URL anytime:

```bash
sudo saturn info
```

## Managed HTTPS with Caddy (`--domain`)

Point your DNS record to the server and open **TCP 80 and 443**, then run:

```bash
curl -fsSL -o /tmp/saturn-bootstrap.sh https://github.com/saturn-vpn/saturn-panel/releases/latest/download/bootstrap.sh
sudo bash /tmp/saturn-bootstrap.sh --domain panel.example.com
```

Because Caddy owns port 443 for the admin UI, the VPN endpoint defaults to port **8443** (TCP, plus UDP for HTTP/3).

## Access Modes

| Flag | Bind Address | Notes |
| --- | --- | --- |
| *(default)* | `0.0.0.0:8080` | Plain HTTP on server IP; override port with `--port 8088` |
| `--domain HOST` | `127.0.0.1:8080` behind Caddy | Automatic HTTPS with Caddy & HSTS |
| `--local` | `127.0.0.1:8080` | SSH-only access via `ssh -L 8080:127.0.0.1:8080 USER@SERVER` |
| `--external-proxy` | `127.0.0.1:8080` | Behind your existing HTTPS reverse proxy (forward full path + `X-Forwarded-For` / `X-Forwarded-Proto`) |

## Install from Source

```bash
sudo bash install.sh --source "$PWD" --domain panel.example.com
```

## Password & Access Recovery

If you lose your password, TOTP authenticator, or get locked out by the IP allowlist, run from the server console:

```bash
sudo -u saturn env SATURN_STATE=/var/lib/saturn \
  /opt/saturn/venv/bin/python /opt/saturn/app.py --reset-login --clear-totp --clear-allowlist
```

Add `--path /saturn` to reset the custom panel path as well.

## Updating & Rollback

```bash
saturn version
sudo saturn update
sudo saturn update --version 26.12.24
```

If an update fails to start `saturn.service`, the installer automatically restores the previous snapshot. To recover manually:

```bash
sudo saturn recover
journalctl -u saturn -n 50 --no-pager
```
