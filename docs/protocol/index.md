# SARPROTO Protocol Overview

**SARPROTO** (`sarproto/sarproto`, latest release **`v0.2.0`**) is an open-source, self-contained encrypted tunnel protocol implemented in **Rust**. It uses standard **QUIC v1**, **TLS 1.3**, and **Ed25519** device identity to deliver reliable, censorship-resistant transport without custom cryptography.

## Design Goals

- **Standard cryptography only** — `quinn` + `rustls` (`ring` backend) for QUIC v1/TLS 1.3 and `ed25519-dalek` for device identity.
- **Zero-trust device identity** — every client connection authenticates with a per-device Ed25519 signature bound to the TLS 1.3 session transcript.
- **Resilient sessions** — 10-second keepalive pings, 60-second idle timeout, and automatic client reconnection after network changes or server restarts.
- **Cross-platform static binaries** — prebuilt releases for Linux (`x86_64`), Windows (`x86_64`), and macOS (universal `arm64` + `x86_64`) with `SHA256SUMS.txt`.
- **Safe defaults** — server-side SSRF egress filtering blocks private, loopback, link-local, CGNAT, ULA, and IPv4-mapped restricted addresses unless explicitly allowed.

## Workspace Crates

| Crate | Purpose |
| --- | --- |
| `crates/sarproto-core` | Wire codecs (8-byte datagram header, framed control stream), `sarproto-auth-v2` TLS-bound transcript, one-use `EnrollmentGrant`, bounded replay-protected `AuthServer` |
| `crates/sarproto-node` | `quinn` + `rustls` (`ring`) transport, deterministic Ed25519 server certs, M2 datagram echo, M3 SOCKS5-over-QUIC TCP proxy (IPv4/IPv6/domain), `sarproto-server` & `sarproto-client` CLIs |

## What Works in v0.2.0

- TLS 1.3 channel-bound mutual auth (`EXPORTER-sarproto-auth-v1`) on Stream 0
- Bounded replay cache and consumed `EnrollmentGrant` nonce tracking
- RFC 1928 SOCKS5 proxy over QUIC bidirectional streams (IPv4, IPv6, domains) with proper half-close propagation and connect status bytes
- Server-side SSRF egress ACL (`--allow-private` opt-out)
- Automatic client session reconnect pool
- Graceful Unix `SIGTERM` shutdown + `endpoint.wait_idle()`

Read the [Wire Specification](/protocol/specification) or follow the [CLI & Deployment Guide](/protocol/cli-guide).
