# Android Client (`saturn-client-android` `v2.0.0`)

An open-source native Android VPN client built with **.NET 10 for Android**, Android `VpnService`, and the upstream **TrustTunnel Android SDK** (`libtrusttunnel_android.so` v1.3.0, Apache-2.0).

## Installation

Download signed releases from [GitHub Releases](https://github.com/saturn-vpn/saturn-client-android/releases/latest) and verify `SHA256SUMS.txt`:

- `saturn-client-android-arm64.apk` — phones and tablets (ARM64)
- `saturn-client-android-x64.apk` — x86_64 emulators
- `saturn-client-android-arm64.aab` — Google Play App Bundle

Release APKs/AABs are signed in CI with a persistent release keystore and verified with `apksigner verify`.

## Key Features & Fixes in `v2.0.0`

- **Android Keystore Encryption:** `AndroidKeystoreBridge` uses `AndroidKeyStore` (AES-256-GCM) to wrap a persistent 32-byte master key in `MODE_PRIVATE` `SharedPreferences`, ensuring saved passwords and subscriptions persist securely across restarts.
- **Foreground Service Compliance (Android 12–14+):** `SaturnVpnService` calls `startForeground` with `FOREGROUND_SERVICE_TYPE_SPECIAL_USE` on API 34+ *before* inspecting config on Always-On restarts, avoiding `ForegroundServiceDidNotStartInTimeException`.
- **Credential Hygiene:** Strips `Password` before persisting reconnect metadata and clears it completely on `ACTION_STOP` or `onRevoke()`.
- **Network Controls:** Respects `AllowIpv6` and `KillSwitch` (`setMetered(false)` on API 29+), uses neutral fallback DNS (`1.1.1.1` / `1.0.0.1`), and protects engine sockets via `VpnService.protect()`.
- **5-Tab Native UI:** `Home`, `Servers` (long-press `AlertDialog` delete), `Routing`, `Logs`, and `Settings` (Theme, Kill Switch, Engine info, dynamic version). Persistent floating dock with TalkBack `ContentDescription`, density-independent sizing, adaptive launcher icons, custom notification vector, `POSATURN_NOTIFICATIONS` runtime request (API 33+), and proper `KineticOrbView` animator cleanup.
- **Deep Links:** Accepts both `saturn://`, `saturn://`, and `tt://` via `VIEW` intent filter (`singleTask`).
- **TUN-only Backend:** `AndroidVpnBackend.SupportsProxyMode => false`.

## CI & Emulator E2E

GitHub Actions builds/tests the portable layer, compiles and signs ARM64/x64 APKs + AAB, and runs an Android Emulator E2E workflow (`emulator-e2e.yml`) routing real HTTP traffic through `tun0` to a live TrustTunnel v1.3.1 endpoint.
