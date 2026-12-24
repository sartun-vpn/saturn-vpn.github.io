# Comparison & Roadmap

## Protocol Comparison

| Property | SARPROTO (`v0.2.0`) | TrustTunnel (`v1.3`) | WireGuard | Shadowsocks / VLESS |
| --- | --- | --- | --- | --- |
| Primary transport | QUIC v1 (UDP) + TLS 1.3 | HTTP/2 & HTTP/3 over TLS | Raw UDP (Noise_IK) | TCP/UDP/WS/gRPC/XHTTP |
| Authentication | TLS-bound Ed25519 + Grants | Basic / Proxy auth | Static Curve25519 keys | PSK / UUID |
| Replay protection | Nonce cache + clock skew | TLS 1.3 | Anti-replay window | AEAD salt/timestamp |
| Browser/HTTPS look | ALPN `sarproto/1` (HTTP/3 decoy planned) | Standard HTTP/2 & HTTP/3 | Distinctive UDP header | Configurable TLS/REALITY |
| Egress SSRF ACL | Built-in default-on | Configurable | OS routing | Policy config |
| Language / runtime | Rust (`quinn`, `rustls`/`ring`) | C++ / Rust SDKs | Kernel / Go / Rust | Go / Rust |

## Milestones

- **M0 — Core Framing & Spec (Done):** 8-byte datagram header, control stream framing, Ed25519 enrollment grants, replay cache.
- **M1 — TLS 1.3 Channel-Bound Handshake (Done):** `sarproto-auth-v2` with `EXPORTER-sarproto-auth-v1`, deterministic server cert pinning.
- **M2 — Authenticated Datagram Echo (Done):** QUIC datagrams gated strictly behind `AuthOk`, error code `0x1001` on rejection.
- **M3 — SOCKS5-over-QUIC TCP Proxy (Done):** IPv4/IPv6/domain RFC 1928 proxy, half-close propagation, SSRF egress ACL, keepalive & auto-reconnect pool, cross-platform `v0.2.0` binaries.
- **M4 — Full TUN, UDP Relay & Fallback (Planned):** Cross-platform TUN packet forwarding, UDP relay, DNS-over-stream, optional TCP/TLS 1.3 fallback listener.
- **M5 — Ecosystem Integration & Hardening (Planned):** `sar://` native enrollment API inside `sp-panel`, decoy HTTP/3 responder, `cargo-fuzz` targets, and external security audit.
