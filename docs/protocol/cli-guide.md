# CLI & Deployment Guide

Download the release archive for your platform from [saturn-vpn/saturn Releases](https://github.com/saturn-vpn/saturn/releases/latest) and verify its digest against `SHA256SUMS.txt`.

## Generating Keys

Generate an Ed25519 key pair for each client device:

```bash
./saturn-client --generate-device
```

Store the private hex key in a restricted file (`chmod 600 device.key`), and copy the printed public key hex to register on the server.

## Starting `saturn-server`

```bash
./saturn-server \
  --listen 0.0.0.0:4433 \
  --server-key-file /etc/saturn/server.key \
  --cert-out /etc/saturn/server-cert.der \
  --device-pub <DEVICE_PUB_HEX>
```

The server creates `server.key` automatically on first run with `0600` permissions on Unix and writes the deterministic X.509 certificate to `server-cert.der`. Pass `--device-pub` repeatedly to authorize multiple devices.

### Secret Key Environment Variable

To keep private keys out of process listings, use:

- `SATURN_SERVER_KEY` (or `--server-key-file`)
- `SATURN_DEVICE_KEY` (or `--device-key-file`)

## Starting `saturn-client`

Copy `server-cert.der` to the client machine, then run:

```bash
./saturn-client \
  --server vpn.example.com:4433 \
  --pin-file server-cert.der \
  --listen 127.0.0.1:1080 \
  --device-key-file device.key
```

Test connectivity through the local SOCKS5 listener:

```bash
curl --socks5-hostname 127.0.0.1:1080 https://ifconfig.me
```

## CLI Flag Reference

Strict parsing rejects unknown flags and supports `--flag=value` syntax.

| Binary | Flag | Purpose |
| --- | --- | --- |
| Both | `--version` | Print binary version (`0.3.0`) and exit |
| `saturn-server` | `--listen <addr:port>` | UDP listen address (default `0.0.0.0:4433`) |
| `saturn-server` | `--server-key-file <path>` | Persistent Ed25519 server private key (or `SATURN_SERVER_KEY`) |
| `saturn-server` | `--cert-out <path>` | Output path for deterministic DER certificate |
| `saturn-server` | `--device-pub <hex>` | Authorized device Ed25519 public key (repeatable) |
| `saturn-server` | `--allow-private` | Disable SSRF egress ACL (local testing only) |
| `saturn-client` | `--generate-device` | Generate a new device Ed25519 key pair and exit |
| `saturn-client` | `--server <host:port>` | Remote server hostname or IP and UDP port |
| `saturn-client` | `--sni <hostname>` | Optional TLS SNI override |
| `saturn-client` | `--pin-file <path>` | Pinned server DER certificate |
| `saturn-client` | `--device-key-file <path>` | Device private key file (or `SATURN_DEVICE_KEY`) |
| `saturn-client` | `--listen <addr:port>` | Local SOCKS5 bind address (default `127.0.0.1:1080`) |

## Systemd Unit Example

```ini
[Unit]
Description=SATURN QUIC Tunnel Server
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=saturn
Group=saturn
ExecStart=/usr/local/bin/saturn-server --listen 0.0.0.0:4433 --server-key-file /etc/saturn/server.key --cert-out /etc/saturn/server-cert.der --device-pub <DEVICE_PUB_HEX>
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

Allow **UDP 4433** in your firewall. On Unix, `saturn-server` handles `SIGTERM` cleanly by calling `endpoint.wait_idle()` before exit.
