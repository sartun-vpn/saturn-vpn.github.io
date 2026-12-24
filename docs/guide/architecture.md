# Architecture

The **Saturn** ecosystem separates control plane administration, transport engines, portable client logic, and native OS integration into clean, independently releasable repositories.

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         Server Control Plane                         │
│  saturn-panel (Python/Flask + Caddy/ACME + Xray)   │   saturn-server-panel   │
│  Single-endpoint rich routing & backups        │   Go zero-dep panel │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ generates saturn://, saturn://, tt://, TOML, subs
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         Transport Layer                              │
│  TrustTunnel v1.3.1 / Client v1.3.0 (Apache-2.0, HTTP/2 & HTTP/3)    │
│  SATURN v0.3.0 (Rust QUIC v1 + TLS 1.3 + Ed25519 + SOCKS5/IPv6)    │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                Shared Portable Client Core (.NET 10)                 │
│  saturn-client-shared: Saturn.Core · Saturn.Engine · Saturn.Routing · Saturn.Desktop     │
│                    Saturn.AppLogic · Saturn.Presentation (UiContract)        │
└──────┬─────────────────┬──────────────────┬─────────────────┬────────┘
       ▼                 ▼                  ▼                 ▼
   Windows WPF     macOS Avalonia    Android VpnService   iOS NEPacket
    (Wintun)       (Keychain/TUN)    (JNI + Keystore)    TunnelProvider
```

## Key Architectural Boundaries

### 1. Control Plane (`saturn-panel`)

`saturn-panel` ships two deployment models in one repository:

- **Primary Python panel** (`app.py`, Waitress, systemd) — manages one TrustTunnel endpoint, Xray-core routing/cascades, geodata files, Let's Encrypt ACME renewal (`saturn-acme.timer`), backups, and updates with rollback.
- **Standalone Go server panel** (`saturn-server-panel/`) — zero external Go dependencies (stdlib only), managing multiple isolated Inbounds (each with its own certificate bundle and port), TOTP 2FA, client self-service portal (`/client`), quotas, and scheduled backups.

### 2. Transport Engines

- **Production transport today:** upstream **TrustTunnel** (`v1.3.1` endpoint, `v1.3.0` client libraries for desktop, Android `.so`, and iOS `.xcframework`, Apache-2.0), supporting HTTP/1.1, HTTP/2, HTTP/3 (QUIC), TLS fingerprinting, anti-DPI, and split tunneling.
- **Next-generation protocol:** **`saturn` (`v0.3.0`)** in Rust (`crates/saturn-core` + `crates/saturn-node`), built directly on `quinn` + `rustls` (`ring`) with TLS 1.3 channel-bound Ed25519 identity and RFC 1928 SOCKS5-over-QUIC proxying.

### 3. Hexagonal Client Architecture (`saturn-client-shared`)

All four clients share plain `net10.0` libraries via the `shared/` git submodule. Architecture unit tests enforce that zero WPF, WinForms, Avalonia, UIKit, or Android references leak into portable assemblies.

- **`IVpnBackend` / `IVpnSession`** — `DesktopVpnBackend` runs the engine process + local mixed HTTP/SOCKS5 router (`Saturn.Routing`); mobile backends (`AndroidVpnBackend`, `iOSVpnBackend`) override `SupportsProxyMode => false` and hand TOML configs to `VpnService` / `NEPacketTunnelProvider`.
- **`ISecretProtector`** — platform-specific AES-256-GCM/OS vault adapters (`DpapiSecretProtector`, `MacSecretProtector`, `AndroidSecretProtector`, `iOSSecretProtector`).
- **`UiContract`** — single source of truth for navigation tabs, user-facing labels, and dark/light palettes; verified in CI by `shared/scripts/check-ui-contract.py`.
