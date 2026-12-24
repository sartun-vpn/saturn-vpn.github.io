# iOS Client (`st-client-ios` `v2.0.0`)

An open-source native iOS VPN client built with **.NET 10 for iOS (UIKit)** and `NEPacketTunnelProvider`, embedding the upstream **TrustTunnel iOS SDK** (`TrustTunnelClient.xcframework` v1.3.0, Apache-2.0) inside `PacketTunnelExtension`.

## Downloads & Signing

Download builds from [GitHub Releases](https://github.com/sartun-vpn/st-client-ios/releases/latest) and verify `SHA256SUMS.txt`:

- `st-client-ios-simulator-arm64.zip` — Apple Silicon iOS Simulator bundle (`StiOS.app`)
- `st-client-ios-unsigned.ipa` — **unsigned** IPA archive

> **Important:** iOS refuses to install unsigned IPAs on physical devices. To run on an iPhone or iPad, re-sign both the host app (`org.st.ui.ios`) and extension (`org.st.ui.ios.tunnel`) with an Apple Developer certificate and provisioning profiles granting **App Group** (`group.org.st.ui`), **Keychain Sharing**, and **Network Extension (`packet-tunnel-provider`)**.

## Key Features & Fixes in `v2.0.0`

- **Keychain Sharing Vault (`IosKeychainBridge`):** Persistent `SecKeyChain` (`SecAccessible.AfterFirstUnlockThisDeviceOnly`) shared with `PacketTunnelExtension` via `keychain-access-groups`, with automatic fallback for unsigned Simulator builds.
- **Robust `NetworkExtensionBridge`:** Observes `NEVpnConnection.StatusDidChangeNotification`, fails fast when transitioning from `Connecting` to `Disconnected`/`Invalid`, awaits clean shutdown in `StopTunnelAsync`, configures `OnDemandEnabled` + `NEOnDemandRuleConnect` for Kill Switch, and uses `iOSAppPaths.AppGroupIdentifier`.
- **MTU Clamping & Mobile Mode:** `iOSVpnBackend.SupportsProxyMode => false`; clamps MTU safely to `576..1400`.
- **5-Tab UIKit Interface:** `Home` (`CADisplayLink` paused in background, `RemovedOnCompletion = false` halo, haptics), `Servers` (`TableHeaderView`, `BackgroundView`, swipe-to-delete), `Routing`, `Logs`, and `Settings` (Theme, Kill Switch, Engine version, dynamic bundle version). VoiceOver `AccessibilityLabel` on all tabs and primary controls, plus `UIWindowScene`-based alert dialogs and `OpenUrl` error alerts.
- **App Assets:** Includes full `Assets.xcassets` (`AppIcon.appiconset` + `LaunchLogo.imageset`) and `LaunchScreen.storyboard`.
- **Deep Links:** Accepts both `sar://` and `tt://` via `CFBundleURLTypes`.

## Building on macOS

Requires macOS, Xcode, `xcodegen` (`brew install xcodegen`), and the `.NET 10` iOS workload (`dotnet workload install ios`). `scripts/build-extension.sh` compiles `StTunnel.appex`, syncs bundle versions from `StiOS.app`, and embeds the frameworks into `StiOS.app/PlugIns`.
