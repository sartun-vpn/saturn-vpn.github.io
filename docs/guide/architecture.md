# Architecture

The **SarProto** ecosystem separates control plane administration, transport engines, portable client logic, and native OS integration into clean, independently releasable repositories.

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         Server Control Plane                         │
│  sp-panel (Python/Flask + Caddy/ACME + Xray)   │   sp-server-panel   │
│  Single-endpoint rich routing & backups        │   Go zero-dep panel │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ generates sar://, tt://, TOML, subs
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         Transport Layer                              │
│  TrustTunnel v1.3.1 / Client v1.3.0 (Apache-2.0, HTTP/2 & HTTP/3)    │
│  SARPROTO v0.2.0 (Rust QUIC v1 + TLS 1.3 + Ed25519 + SOCKS5/IPv6)    │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                Shared Portable Client Core (.NET 10)                 │
│  sp-client-shared: Sp.Core · Sp.Engine · Sp.Routing · Sp.Desktop     │
│                    Sp.AppLogic · Sp.Presentation (UiContract)        │
└──────┬─────────────────┬──────────────────┬─────────────────┬────────┘
       ▼                 ▼                  ▼                 ▼
   Windows WPF     macOS Avalonia    Android VpnService   iOS NEPacket
    (Wintun)       (Keychain/TUN)    (JNI + Keystore)    TunnelProvider
```

## Key Architectural Boundaries

### 1. Control Plane (`sp-panel`)

`sp-panel` ships two deployment models in one repository:

- **Primary Python panel** (`app.py`, Waitress, systemd) — manages one TrustTunnel endpoint, Xray-core routing/cascades, geodata files, Let's Encrypt ACME renewal (`sp-acme.timer`), backups, and updates with rollback.
- **Standalone Go server panel** (`sp-server-panel/`) — zero external Go dependencies (stdlib only), managing multiple isolated Inbounds (each with its own certificate bundle and port), TOTP 2FA, client self-service portal (`/client`), quotas, and scheduled backups.

### 2. Transport Engines

- **Production transport today:** upstream **TrustTunnel** (`v1.3.1` endpoint, `v1.3.0` client libraries for desktop, Android `.so`, and iOS `.xcframework`, Apache-2.0), supporting HTTP/1.1, HTTP/2, HTTP/3 (QUIC), TLS fingerprinting, anti-DPI, and split tunneling.
- **Next-generation protocol:** **`sarproto` (`v0.2.0`)** in Rust (`crates/sarproto-core` + `crates/sarproto-node`), built directly on `quinn` + `rustls` (`ring`) with TLS 1.3 channel-bound Ed25519 identity and RFC 1928 SOCKS5-over-QUIC proxying.

### 3. Hexagonal Client Architecture (`sp-client-shared`)

All four clients share plain `net10.0` libraries via the `shared/` git submodule. Architecture unit tests enforce that zero WPF, WinForms, Avalonia, UIKit, or Android references leak into portable assemblies.

- **`IVpnBackend` / `IVpnSession`** — `DesktopVpnBackend` runs the engine process + local mixed HTTP/SOCKS5 router (`Sp.Routing`); mobile backends (`AndroidVpnBackend`, `iOSVpnBackend`) override `SupportsProxyMode => false` and hand TOML configs to `VpnService` / `NEPacketTunnelProvider`.
- **`ISecretProtector`** — platform-specific AES-256-GCM/OS vault adapters (`DpapiSecretProtector`, `MacSecretProtector`, `AndroidSecretProtector`, `iOSSecretProtector`).
- **`UiContract`** — single source of truth for navigation tabs, user-facing labels, and dark/light palettes; verified in CI by `shared/scripts/check-ui-contract.py`.
