# Getting Started

Deploy a private VPN server and connect your first desktop or mobile device in about five minutes.

## 1. Install `st-panel` on Linux

Requirements: Debian or Ubuntu (x86-64 or ARM64) with `systemd` and Python 3.9+.

**Without a domain (quick start over IP):**

```bash
curl -fsSL -o /tmp/st-bootstrap.sh https://github.com/sartun-vpn/st-panel/releases/latest/download/bootstrap.sh
sudo bash /tmp/st-bootstrap.sh
```

**With a domain (managed HTTPS via Caddy):**

Point your domain's DNS record to the server and allow inbound TCP 80 and 443, then run:

```bash
curl -fsSL -o /tmp/st-bootstrap.sh https://github.com/sartun-vpn/st-panel/releases/latest/download/bootstrap.sh
sudo bash /tmp/st-bootstrap.sh --domain panel.example.com
```

The installer prints a summary box containing the panel URL, generated administrator username, and password, and saves them to `/root/st-signin.txt` with strict `0600` permissions. You can reprint the panel URL anytime with:

```bash
sudo st info
```

## 2. Create Your First VPN Node

1. Open the printed panel URL and sign in.
2. Navigate to **St** and click **Create node**.
   - On an IP-only server, the endpoint uses the server IP and generates a self-signed certificate embedded directly in exported client links.
   - With `--domain`, the endpoint defaults to port **8443** (TCP, plus UDP if you enable HTTP/3) because Caddy owns port 443.
3. Open the endpoint port in your cloud/host firewall.
4. Go to **Clients**, create a user, and export a **`tt://` / `sar://` deep link** or QR code.

## 3. Connect from a Client

Download the latest release for your platform:

- [Windows (`st-client-windows` v2.0.0)](/clients/windows) — Extract `st-client-windows-win-x64.zip` and launch `StUI.exe`.
- [macOS (`st-client-macos` v2.0.0)](/clients/macos) — Download `osx-arm64` or `osx-x64` zip, clear quarantine (`xattr -dr com.apple.quarantine St.app`), and open `St.app`.
- [Android (`st-client-android` v2.0.0)](/clients/android) — Install the signed `arm64` APK (or `x64` for emulators).
- [iOS (`st-client-ios` v2.0.0)](/clients/ios) — Re-sign the unsigned IPA with your Apple Developer team or test the Simulator `.app`.

Paste your `sar://` or `tt://` link into the app (or click it directly to trigger the OS URL handler), then tap the central moon orb to connect.

## Next Steps

- Explore the [System Architecture](/guide/architecture) to see how all components fit together.
- Review the [Security Model](/guide/security) and enable TOTP 2FA on `st-panel`.
- Try the standalone next-gen [SARTUN CLI](/protocol/cli-guide) (`v0.3.0`).
