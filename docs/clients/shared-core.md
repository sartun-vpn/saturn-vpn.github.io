# Shared Core (`saturn-client-shared` `v2.0.0`)

`saturn-client-shared` provides the portable **`net10.0`** libraries reused unchanged across Windows, macOS, Android, and iOS via the `shared/` git submodule and versioned NuGet packages.

## Assemblies

| Library | Responsibility |
| --- | --- |
| `Saturn.Core` | Domain models, `DeepLinkCodec` (`saturn://`, `saturn://` & `tt://` v1/v2 with 4-byte varint & strict bounds checks), TOML/JSON importers, `RuleMatcher` (conservative non-leaking GeoIP + IPv4/IPv6 CIDR isolation), `RoutingCompiler`, `SubscriptionClient`, `AppState`, and OS port contracts |
| `Saturn.Engine` | Engine discovery (`saturn_client` & `trusttunnel_client` fallback), SHA-256 verified downloads, deadlock-free version checks, `EngineRunner`, log parsing |
| `Saturn.Routing` | Local mixed HTTP/HTTPS + SOCKS5 router (`SocksRouter`, `SocksRouter.Http` preserving `CONNECT :80` & IPv6 URIs, `SocksRouter.Udp` fixing TCP control socket leak), live rule reloads, lazy process lookup |
| `Saturn.Desktop` | `DesktopVpnBackend` combining engine supervision with `Saturn.Routing` |
| `Saturn.AppLogic` | `ConnectionController` (generation-guarded serialized disconnect/reconnect, Kill Switch preservation on reconnect, `SupportsProxyMode` gating, cancellable `PostConnectAsync`) |
| `Saturn.Presentation` | Shared MVVM ViewModels, `AsyncRelayCommand`, `UiContract` (single source of truth for tabs, labels, and palette) |

## Cross-Platform UI Contract

Run the automated contract check in any client repository:

```bash
python3 shared/scripts/check-ui-contract.py --repo .
```

The checker decodes XML/HTML entities in `.xaml` and `.axaml` files and fails if any platform head duplicates copy owned by `UiContract.Texts`.

## Tests & NuGet Releases

`saturn-client-shared` ships **100 automated unit tests** (`Saturn.Shared.Tests`), including `ArchitectureTests.cs` verifying zero UI/OS framework leakage into `net10.0` assemblies, tested on both Ubuntu and Windows in CI.

```bash
dotnet build Saturn.Shared.slnx -c Release
dotnet test Saturn.Shared.slnx -c Release
```

Version tags (`v*`) publish versioned `.nupkg` artifacts and `SHA256SUMS.txt` on [GitHub Releases](https://github.com/saturn-vpn/saturn-client-shared/releases/latest).
