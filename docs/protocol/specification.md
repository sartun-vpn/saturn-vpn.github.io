# Wire Specification (`v0.2.0` MVP)

SARPROTO carries control messages, proxied TCP streams, and framed datagrams over **QUIC v1** (RFC 9000) with **TLS 1.3** (RFC 8446).

## Transport Parameters

- **Primary transport:** QUIC v1 over UDP (`quinn` + `rustls` with `ring` provider)
- **ALPN:** `sarproto/1`
- **Keepalive interval:** 10 s
- **Idle timeout:** 60 s
- **Server identity:** Ed25519 keypair wrapped in a deterministic self-signed X.509 certificate (`server-cert.der`), pinned on the client via `--pin-file`
- **Device identity:** Per-device Ed25519 keypair registered via `--device-pub` or a one-use server-signed `EnrollmentGrant`

## Channel-Bound Authentication (`sarproto-auth-v2`)

Both endpoints derive a 32-byte channel binding token from the active TLS 1.3 session using RFC 8446 §7.5:

```text
channel_binding = export_keying_material(
    length  = 32,
    label   = b"EXPORTER-sarproto-auth-v1",
    context = b""
)
```

The client signs the following transcript with its Ed25519 private key:

```text
b"sarproto-auth-v2"
  || version:u8
  || device_pubkey[32]
  || session_nonce[16]      // CSPRNG per handshake (OsRng)
  || timestamp_ms:u64(BE)
  || channel_binding[32]
```

### Verification & Rejection

1. Server rejects timestamps outside `max_skew_ms` (default 120 s).
2. Server verifies the Ed25519 signature **before** checking or inserting `(device_pubkey, session_nonce)` into the bounded replay cache.
3. Consumed `EnrollmentGrant` nonces are stored until expiry to block re-enrollment after device revocation.
4. On failure, server sends `AuthReject` on Stream 0 and closes the QUIC connection with application error code **`0x1001`** (`SAR_AUTH_REJECT_CODE`). No datagrams or proxy streams are accepted prior to `AuthOk`.

## Control Stream Framing (Stream 0)

Every control message uses a length-prefixed binary frame (max payload 65,536 bytes):

```text
kind:u8 | length:u32(BE) | payload[length]
```

| Kind | Name | Payload Layout |
| --- | --- | --- |
| `0x01` | `Ping` | `nonce:u64(BE)` |
| `0x02` | `Pong` | `nonce:u64(BE)` |
| `0x10` | `AuthRequest` | `version:u8 \| device_pubkey[32] \| session_nonce[16] \| timestamp_ms:u64(BE) \| signature[64]` |
| `0x11` | `AuthOk` | `session_id:u64(BE) \| config_hash[32] \| max_packet_size:u16(BE) \| idle_timeout_secs:u16(BE)` |
| `0x12` | `AuthReject` | `reason:u8 \| detail_len:u16(BE) \| detail_utf8[detail_len]` |

`RejectReason` values: `1` `UnknownDevice`, `2` `BadSignature`, `3` `Expired`, `4` `QuotaExceeded`, `5` `UnsupportedVersion`, `6` `PolicyDenied`.

## Proxy TCP Stream Framing (M3)

After `AuthOk` on Stream 0, each additional bidirectional QUIC stream carries one TCP flow:

1. **Client → Server target header (RFC 1928 `ATYP`):**
   ```text
   atyp:u8 | address | port:u16(BE)
   ```
   - `0x01`: IPv4 (4 bytes)
   - `0x03`: Domain (`len:u8` + `1..=255` UTF-8 bytes)
   - `0x04`: IPv6 (16 bytes)
2. **Server → Client connect status byte:**
   - `0x00`: succeeded
   - `0x01`: general failure
   - `0x02`: denied by egress SSRF ACL
   - `0x03`: network unreachable
   - `0x04`: host unreachable
   - `0x05`: connection refused
3. **Full-duplex forwarding:** TCP half-close propagates independently in both directions (`send.finish()` / `shutdown().await`).

## Datagram Framing (8-Byte Header)

Maximum payload size is `1350` bytes:

```text
version:u8 | flags:u8 | reserved:u16 | length:u16(BE) | af:u8 | hop:u8 | payload[length]
```

- `af`: `0` Keepalive (empty payload), `4` IPv4 (non-empty), `6` IPv6 (non-empty)
- `flags`: `0x01` `DONT_FRAGMENT`, `0x02` `ECN_CAPABLE`
