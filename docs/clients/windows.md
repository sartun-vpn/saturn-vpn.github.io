# Windows Client (`sp-client-windows` `v1.2.0`)

A modern, minimal VPN client for Windows 10/11 (x64) built with **WPF** and **.NET 10**.

<div class="screenshot-grid">
  <img src="/images/screenshot-dark.png" alt="SarProto Windows Dark Theme" />
  <img src="/images/screenshot-light.png" alt="SarProto Windows Light Theme" />
  <img src="/images/screenshot-servers.png" alt="SarProto Windows Servers" />
  <img src="/images/screenshot-routing.png" alt="SarProto Windows Routing" />
</div>

## Installation

1. Download `sp-client-windows-win-x64.zip` from [GitHub Releases](https://github.com/sarproto/sp-client-windows/releases/latest) and verify its SHA-256 against `SHA256SUMS.txt`.
2. Extract the **entire archive** to a writable folder (do not run from inside the zip).
3. Launch `SpUI.exe`. Because current builds are unsigned, SmartScreen may warn on first run — choose **More info → Run anyway**.

## Modes

- **Apps & Web (Proxy, default):** Runs TrustTunnel Client on a local SOCKS5 listener behind the built-in mixed HTTP/HTTPS + SOCKS5 router (`Sp.Routing`) and configures WinINet system proxy. No administrator rights required; hot-reloads routing rules instantly.
- **Whole Device (TUN):** Uses the bundled **Wintun** virtual adapter for TCP, UDP, and ICMP system-wide tunneling with split-tunneling exclusions. Prompts for UAC elevation.

## Key Features

- **Deep links & import:** `sar://` and `tt://` (v1 & v2), TOML configs, subscription JSON/URL, file, clipboard.
- **Routing:** ordered rules by domain/subdomain, keyword, regex, IP/CIDR (`geoip:ru`, `geoip:cn`, `geoip:private`), port/range, process name (IPv4 & IPv6 owner lookup), and TCP/UDP protocol.
- **Security:** Windows DPAPI (`CRYPTPROTECT_UI_FORBIDDEN`), SID-restricted single-instance named pipe (`PipeSecurity`), and PIN-free `SHA-256` verified engine fetcher (`scripts/fetch-engine.ps1`).
- **UX:** Auto-connect server selector, live speed sparkline, ping indicator, system tray with Connect/Cancel/Disconnect, rotating logs, and dark/light/system themes.

## Data Storage & CLI Flags

Data lives under `%LocalAppData%\SpUI` (override with `SPUI_HOME`; isolate single-instance mutex/pipe with `SPUI_INSTANCE`):

- `settings.json`, `profiles.json` (DPAPI encrypted), `routing.json`, `runtime\`, `logs\`, `engine\`.

Supported CLI flags: `--page <dashboard|servers|routing|logs|settings>`, `--import <path|uri>`, `--mode <proxy|tun>`, `--connect-profile <guid>`, `--minimized`, `--autostart`, `--elevated`, `--screenshot <path>`.
