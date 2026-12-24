# Security Model

Security across **Saturn** relies exclusively on standard cryptographic primitives, leasaturn-privilege OS boundaries, and fail-closed defaults.

## Protocol Security (`saturn` v0.3.0)

- **Standard TLS 1.3 + QUIC v1:** Uses `quinn` and `rustls` with the `ring` crypto backend. No custom ciphers or home-grown key exchange.
- **TLS 1.3 Channel Binding:** `saturn-auth-v2` binds every Ed25519 `AuthRequest` signature to RFC 8446 §7.5 `export_keying_material(label="EXPORTER-saturn-auth-v1", context="")`, preventing credential relay across distinct TLS sessions.
- **Replay & Cache-Poisoning Defense:** Clients send a 16-byte CSPRNG `session_nonce` per handshake. The server enforces clock-skew bounds (`max_skew_ms`, default 120 s) and verifies the Ed25519 signature *before* inserting `(device_pubkey, session_nonce)` into its bounded replay cache. Consumed one-use `EnrollmentGrant` nonces are retained until expiry so revoked devices cannot re-enroll.
- **Strict Auth Gating:** Unauthenticated connections cannot send datagrams or open proxy streams; rejection emits `AuthReject` and closes the QUIC connection with application error code `0x1001`.
- **SSRF Egress ACL:** By default, `saturn-server` refuses proxied connections to loopback, RFC 1918 private, CGNAT (`100.64.0.0/10`), link-local (`169.254.0.0/16`, `fe80::/10`), ULA (`fc00::/7`), unspecified, broadcast, multicast, and IPv4-mapped restricted IPv6 addresses. Opt out only for local testing via `--allow-private`.
- **Safe Secret Input:** Both CLIs accept `--server-key-file` / `--device-key-file` (`0600` created on Unix) and `SATURN_SERVER_KEY` / `SATURN_DEVICE_KEY` environment variables so private keys never appear in process arguments.

## Panel Security (`saturn-panel` `26.12.24`)

- **Authentication & Sessions:** PBKDF2-SHA256 password hashing (unlocked during verification to prevent mutex DoS), optional TOTP 2FA with single-use code tracking (invalidating sessions on toggle), 12-hour sessions, CSRF tokens on every state change, and bounded per-IP login rate limiting.
- **HTTP Hardening:** Strict Content Security Policy (`img-src 'self' data:`), HSTS header under HTTPS/TLS, `Secure` session cookies under HTTPS, and validated IP allowlists.
- **Installer & Privilege Separation:** `/root/saturn-signin.txt` written under `umask 077`. Over-privileged `saturn.service` sudoers grants removed. Backups live under `/var/lib/saturn/backups` with private permissions, and scheduled Go backups prune to the latest 7 archives.
- **Path Confinement:** `backend.py` restricts `--logfile` strictly to `/var/lib/saturn/logs`, and ACME renewal isolates per-host certificate errors so one invalid domain never blocks other renewals.

## Client Secret Storage

| Platform | Protection Mechanism | Notes |
| --- | --- | --- |
| Windows | DPAPI (`CRYPTPROTECT_UI_FORBIDDEN`) | Current-user scope; errors logged explicitly. Single-instance named pipe restricted to user SID via `PipeSecurity`. |
| macOS | Keychain Services (AES-256-GCM master key) | Secret passed via `security -i` stdin (never `-w` argv). Elevated relaunch POSIX-quotes arguments and preserves `STUI_HOME`. |
| Android | Android Keystore (`AndroidKeyStore`) | Hardware-backed (where supported) AES-256-GCM KEK wraps a persistent 32-byte master key in `MODE_PRIVATE` `SharedPreferences`. `SaturnVpnService` strips `Password` from reconnect cache and clears it on stop/revoke. |
| iOS | Keychain Sharing (`SecKeyChain`) | `SecAccessible.AfterFirstUnlockThisDeviceOnly` shared via `keychain-access-groups` with `PacketTunnelExtension`, with safe fallback for unsigned Simulator builds. |

## Supply Chain & Integrity

- All release workflows use scoped leasaturn-privilege permissions (`contents: read` for build/test jobs, `contents: write` only in isolated release jobs).
- Every GitHub release attaches `SHA256SUMS.txt`.
- Upstream TrustTunnel engine downloads (`fetch-engine.ps1`, `fetch-engine.sh`, E2E scripts) verify pinned SHA-256 digests before extraction.
- Android release APKs/AABs are signed from repository secrets and verified with `apksigner verify`.

## Reporting Vulnerabilities

Please **do not** disclose security vulnerabilities in public issues. Follow the private disclosure instructions in [SECURITY.md](https://github.com/saturn-vpn/.github/blob/main/SECURITY.md).
