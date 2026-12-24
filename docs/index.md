---
layout: home

hero:
  name: SarTun
  text: Modern Open-Source VPN Ecosystem
  tagline: QUIC/TLS 1.3 stealth protocol, self-hosted web control panel, and native clients for Windows, macOS, Android, and iOS.
  image:
    src: /logo.svg
    alt: SarTun shield logo
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Download Clients
      link: /clients/
    - theme: alt
      text: View on GitHub
      link: https://github.com/sartun-vpn

features:
  - icon: ⚡
    title: One-Command Self-Hosting
    details: Deploy st-panel on any Debian or Ubuntu server with a single command — automatic TLS via Caddy, Let's Encrypt ACME, TOTP 2FA, backups, and updates with rollback.
  - icon: 🌙
    title: SARTUN v0.3.0 Protocol
    details: Rust-based QUIC v1 + TLS 1.3 tunnel with channel-bound Ed25519 device authentication, replay defense, IPv6 SOCKS5 proxy, and server-side SSRF egress protection.
  - icon: 🖥️
    title: Four Native Clients
    details: Consistent, minimal UI across Windows (WPF), macOS (Avalonia), Android (VpnService), and iOS (NEPacketTunnelProvider), backed by a shared .NET 10 core.
  - icon: 🔀
    title: Smart Split-Tunneling
    details: Ordered domain, keyword, regex, IP/CIDR, port, and process routing rules with live hot-reload in Proxy mode and compiled exclusions in TUN mode.
  - icon: 🔗
    title: Universal Deep Links
    details: Seamless onboarding with both sar:// and tt:// links (v1 & v2), TOML configs, QR codes, and HTTPS auto-updating subscriptions.
  - icon: 🔒
    title: Native OS Secret Vaults
    details: Credentials stay encrypted at rest with Windows DPAPI, macOS Keychain, Android Keystore (AES-256-GCM), and iOS Keychain Sharing.
---

## One-Command Server Install

Spin up a self-hosted **st-panel** instance on a fresh Debian or Ubuntu server (x86-64 or ARM64):

```bash
curl -fsSL -o /tmp/st-bootstrap.sh https://github.com/sartun-vpn/st-panel/releases/latest/download/bootstrap.sh
sudo bash /tmp/st-bootstrap.sh
```

Add `--domain panel.example.com` for automatic HTTPS via Caddy, or `--local` for SSH-only loopback access. See the [Installation Guide](/panel/installation) for full options.

## Ecosystem Overview

| Component | Repository | Latest Release | Stack | Docs |
| --- | --- | --- | --- | --- |
| **SARTUN Protocol** | [sartun-vpn/sartun](https://github.com/sartun-vpn/sartun) | `v0.3.0` | Rust, QUIC, TLS 1.3, Ed25519 | [Protocol →](/protocol/) |
| **Control Panel** | [sartun-vpn/st-panel](https://github.com/sartun-vpn/st-panel) | `26.12.24` | Python/Flask + Go `st-server-panel` | [Panel →](/panel/) |
| **Windows Client** | [sartun-vpn/st-client-windows](https://github.com/sartun-vpn/st-client-windows) | `v2.0.0` | .NET 10, WPF, Wintun, DPAPI | [Windows →](/clients/windows) |
| **macOS Client** | [sartun-vpn/st-client-macos](https://github.com/sartun-vpn/st-client-macos) | `v2.0.0` | .NET 10, Avalonia 11, Keychain | [macOS →](/clients/macos) |
| **Android Client** | [sartun-vpn/st-client-android](https://github.com/sartun-vpn/st-client-android) | `v2.0.0` | .NET 10 Android, `VpnService`, Keystore | [Android →](/clients/android) |
| **iOS Client** | [sartun-vpn/st-client-ios](https://github.com/sartun-vpn/st-client-ios) | `v2.0.0` | .NET 10 iOS, `NEPacketTunnelProvider` | [iOS →](/clients/ios) |
| **Shared Client Core** | [sartun-vpn/st-client-shared](https://github.com/sartun-vpn/st-client-shared) | `v2.0.0` | Portable `net10.0` NuGet libraries | [Shared Core →](/clients/shared-core) |

## Attribution

The desktop and mobile clients and `st-panel` integrate the upstream [TrustTunnel](https://github.com/TrustTunnel/TrustTunnel) endpoint (`v1.3.1`) and [TrustTunnelClient](https://github.com/TrustTunnel/TrustTunnelClient) engine (`v1.3.0`) under the Apache-2.0 License alongside our independent next-generation **SARTUN** protocol written in Rust.
