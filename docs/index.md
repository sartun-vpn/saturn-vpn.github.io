---
layout: home

hero:
  name: Saturn
  text: Modern Open-Source VPN Ecosystem
  tagline: QUIC/TLS 1.3 stealth protocol, self-hosted web control panel, and native clients for Windows, macOS, Android, and iOS.
  image:
    src: /logo.svg
    alt: Saturn shield logo
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Download Clients
      link: /clients/
    - theme: alt
      text: View on GitHub
      link: https://github.com/saturn-vpn

features:
  - icon: ⚡
    title: One-Command Self-Hosting
    details: Deploy saturn-panel on any Debian or Ubuntu server with a single command — automatic TLS via Caddy, Let's Encrypt ACME, TOTP 2FA, backups, and updates with rollback.
  - icon: 🌙
    title: SATURN v0.3.0 Protocol
    details: Rust-based QUIC v1 + TLS 1.3 tunnel with channel-bound Ed25519 device authentication, replay defense, IPv6 SOCKS5 proxy, and server-side SSRF egress protection.
  - icon: 🖥️
    title: Four Native Clients
    details: Consistent, minimal UI across Windows (WPF), macOS (Avalonia), Android (VpnService), and iOS (NEPacketTunnelProvider), backed by a shared .NET 10 core.
  - icon: 🔀
    title: Smart Split-Tunneling
    details: Ordered domain, keyword, regex, IP/CIDR, port, and process routing rules with live hot-reload in Proxy mode and compiled exclusions in TUN mode.
  - icon: 🔗
    title: Universal Deep Links
    details: Seamless onboarding with saturn://, saturn://, and tt:// links (v1 & v2), TOML configs, QR codes, and HTTPS auto-updating subscriptions.
  - icon: 🔒
    title: Native OS Secret Vaults
    details: Credentials stay encrypted at rest with Windows DPAPI, macOS Keychain, Android Keystore (AES-256-GCM), and iOS Keychain Sharing.
---

## One-Command Server Install

Spin up a self-hosted **saturn-panel** instance on a fresh Debian or Ubuntu server (x86-64 or ARM64):

```bash
curl -fsSL -o /tmp/saturn-bootstrap.sh https://github.com/saturn-vpn/saturn-panel/releases/latest/download/bootstrap.sh
sudo bash /tmp/saturn-bootstrap.sh
```

Add `--domain panel.example.com` for automatic HTTPS via Caddy, or `--local` for SSH-only loopback access. See the [Installation Guide](/panel/installation) for full options.

## Ecosystem Overview

| Component | Repository | Latest Release | Stack | Docs |
| --- | --- | --- | --- | --- |
| **SATURN Protocol** | [saturn-vpn/saturn](https://github.com/saturn-vpn/saturn) | `v0.3.0` | Rust, QUIC, TLS 1.3, Ed25519 | [Protocol →](/protocol/) |
| **Control Panel** | [saturn-vpn/saturn-panel](https://github.com/saturn-vpn/saturn-panel) | `26.12.24` | Python/Flask + Go `saturn-server-panel` | [Panel →](/panel/) |
| **Windows Client** | [saturn-vpn/saturn-client-windows](https://github.com/saturn-vpn/saturn-client-windows) | `v2.0.0` | .NET 10, WPF, Wintun, DPAPI | [Windows →](/clients/windows) |
| **macOS Client** | [saturn-vpn/saturn-client-macos](https://github.com/saturn-vpn/saturn-client-macos) | `v2.0.0` | .NET 10, Avalonia 11, Keychain | [macOS →](/clients/macos) |
| **Android Client** | [saturn-vpn/saturn-client-android](https://github.com/saturn-vpn/saturn-client-android) | `v2.0.0` | .NET 10 Android, `VpnService`, Keystore | [Android →](/clients/android) |
| **iOS Client** | [saturn-vpn/saturn-client-ios](https://github.com/saturn-vpn/saturn-client-ios) | `v2.0.0` | .NET 10 iOS, `NEPacketTunnelProvider` | [iOS →](/clients/ios) |
| **Shared Client Core** | [saturn-vpn/saturn-client-shared](https://github.com/saturn-vpn/saturn-client-shared) | `v2.0.0` | Portable `net10.0` NuGet libraries | [Shared Core →](/clients/shared-core) |

## Attribution

The desktop and mobile clients and `saturn-panel` integrate the upstream [TrustTunnel](https://github.com/TrustTunnel/TrustTunnel) endpoint (`v1.3.1`) and [TrustTunnelClient](https://github.com/TrustTunnel/TrustTunnelClient) engine (`v1.3.0`) under the Apache-2.0 License alongside our independent next-generation **SATURN** protocol written in Rust.
