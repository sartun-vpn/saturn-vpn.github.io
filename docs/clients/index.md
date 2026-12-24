# Cross-Platform Clients Matrix

All four **Saturn** clients share a common portable `.NET 10` core ([`saturn-client-shared`](/clients/shared-core)), unified design language (`UiContract`), and dual `saturn://` / `saturn://` / `tt://` deep-link compatibility.

| Feature | Windows (`v2.0.0`) | macOS (`v2.0.0`) | Android (`v2.0.0`) | iOS (`v2.0.0`) |
| --- | --- | --- | --- | --- |
| **UI Framework** | WPF (`net10.0-windows`) | Avalonia 11 (`net10.0`) | Native Views (`net10.0-android`) | UIKit (`net10.0-ios`) |
| **Engine** | TrustTunnel Client `v1.3.0` + Wintun | TrustTunnel Client `v1.3.0` (`macos-universal`) | `libtrusttunnel_android.so` `v1.3.0` | `TrustTunnelClient.xcframework` `v1.3.0` |
| **Architectures** | `win-x64` | `osx-arm64`, `osx-x64` | `arm64-v8a`, `x86_64` (AAB: `arm64`) | `ios-arm64` (unsigned IPA), `iossimulator-arm64` |
| **Proxy Mode (`Apps & Web`)** | Yes (WinINet + HTTP/SOCKS5 router) | Yes (`networksetup` + HTTP/SOCKS5 router) | TUN only (`SupportsProxyMode = false`) | TUN only (`SupportsProxyMode = false`) |
| **TUN Mode (`Whole Device`)** | Yes (Wintun, UAC) | Yes (`osascript` elevation) | Yes (`VpnService`) | Yes (`NEPacketTunnelProvider`) |
| **Secret Storage** | Windows DPAPI | macOS Keychain (`security -i`) | Android Keystore (AES-256-GCM) | iOS Keychain Sharing (`SecKeyChain`) |
| **Deep Links** | `saturn://`, `saturn://` & `tt://` | `saturn://`, `saturn://` & `tt://` | `saturn://`, `saturn://` & `tt://` | `saturn://`, `saturn://` & `tt://` |
| **Kill Switch** | Yes (preserved on reconnect) | Yes (preserved on reconnect) | Yes (`VpnService` config) | Yes (`NEOnDemandRuleConnect`) |
| **Themes** | Dark / Light / System | Dark / Light / System | Dark / Light | Dark / Light |
| **Accessibility** | Tooltips & keyboard nav | Tooltips & labels | TalkBack `ContentDescription` | VoiceOver `AccessibilityLabel` |
