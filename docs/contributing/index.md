# Contributing & Building

Contributions are welcome across every **SarTun** repository. Please read our [Code of Conduct](https://github.com/sartun-vpn/.github/blob/main/CODE_OF_CONDUCT.md) and [Contributing Guidelines](https://github.com/sartun-vpn/.github/blob/main/CONTRIBUTING.md) before opening a pull request.

## Local Build & Test Commands

### SARTUN Protocol (Rust)

```bash
git clone https://github.com/sartun-vpn/sartun.git
cd sartun
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace --locked
```

### Control Panel (`st-panel` — Python & Go)

```bash
git clone https://github.com/sartun-vpn/st-panel.git
cd st-panel

# Python tests
python3 -m unittest discover -s tests

# Go st-server-panel
cd st-server-panel
gofmt -l .
go vet ./...
go test -race ./...
```

### Shared Core & Clients (.NET 10)

```bash
git clone --recursive https://github.com/sartun-vpn/st-client-windows.git # or macos/android/ios
python3 shared/scripts/check-ui-contract.py --repo .
dotnet build -c Release
dotnet test -c Release --no-build
```

### Documentation Site (VitePress)

```bash
git clone https://github.com/sartun-vpn/sartun-vpn.github.io.git
cd sartun-vpn.github.io
npm install
npm run docs:dev
npm run docs:build
```

## Conventions

- **Line endings:** Enforce LF on `.sh`, `.py`, `.yml`, `.java`, `.swift`, `.plist`, `.entitlements`, `.pro`, and `.go`. Run `git diff --check` before committing.
- **Release tags:**
  - `st-panel`: UTC date format `YY.MM.DD` (matches `VERSION` file).
  - `sartun` & clients & shared core: SemVer `vX.Y.Z` (matches `Cargo.toml` / `Directory.Build.props`).
- **Security:** Never commit secrets, keystores, or real user configs. Report vulnerabilities privately per [SECURITY.md](https://github.com/sartun-vpn/.github/blob/main/SECURITY.md).
