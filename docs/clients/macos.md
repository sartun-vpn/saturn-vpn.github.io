# macOS Client (`saturn-client-macos` `v2.0.0`)

A minimal open-source VPN client for **Apple Silicon** and **Intel** Macs built with **Avalonia 11** and **.NET 10**.

## Installation & Gatekeeper

Download the archive for your Mac from [GitHub Releases](https://github.com/saturn-vpn/saturn-client-macos/releases/latest) and verify its SHA-256 against `SHA256SUMS.txt`:

- `saturn-client-macos-osx-arm64.zip` — Apple Silicon (M1–M4)
- `saturn-client-macos-osx-x64.zip` — Intel

Current bundles are ad-hoc signed (not Developer ID notarized). On first launch, either right-click `Saturn.app` → **Open**, or remove the quarantine attribute:

```bash
xattr -dr com.apple.quarantine Saturn.app
```

## Features & Platform Adapters

- **Keychain Vault (`MacSecretProtector`):** AES-256-GCM envelope keys stored in macOS Keychain via `security -i` stdin (secrets are never passed via `-w` argv).
- **System Proxy (`MacSystemProxy`):** Captures and restores HTTP, HTTPS, SOCKS, and `proxybypassdomains` across active network services via `networksetup`.
- **TUN Elevation (`MacPrivilegeService`):** POSIX-quoted `osascript` elevation preserving `STUI_HOME` so root instances still access user profiles.
- **Deep Links:** Handles both `saturn://`, `saturn://`, and `tt://` via `CFBundleURLTypes` and Avalonia `IActivatableLifetime.Activated` plus CLI arguments.
- **Process & Traffic Adapters:** `lsof`-based owner lookup (excluding own PID) and `netstat -ibn` counter parsing supporting both 10-column `utun` and 11-column formats.
- **Launch at Login:** `~/Library/LaunchAgents/org.saturn.ui.plist` (written only when toggled by the user).
- **UI:** 5 tabs (`Home`, `Servers`, `Routing`, `Logs`, `Settings`), VSync kinetic kinetic orb (paused when hidden), real modal Avalonia dialogs & file pickers, server deletion, dark/light themes, and bundled `AppIcon.icns`.

## Data Storage

Data lives in `~/Library/Application Support/Saturn` (override via `STUI_HOME`).

## Verified in CI

Every push to `main` builds both `arm64` and `x64` `.app` bundles, verifies `AppIcon.icns` and bundled `trusttunnel_client` (`v1.3.0`), and runs `scripts/e2e-tesaturn.sh` against a live TrustTunnel v1.3.1 endpoint.
