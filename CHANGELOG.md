# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
### Changed
### Deprecated
### Removed
### Fixed
### Security

## [0.1.0] — 2026-05-18

Initial public release. The first complete solution-intelligence-graph-adapter: an embeddable
hash-chained append-only ledger library for TypeScript.

### Added

- **Core ledger API** — `openLedger`, `Ledger.append`, `Ledger.read`,
  `Ledger.head`, `Ledger.getBySeq`, `Ledger.verify`, `Ledger.close`,
  `Ledger.on('append', ...)`. Implements REQ-CB-001 through REQ-CB-071.
- **`Block`, `BlockInput`, `LedgerMeta`, `PrevContext`, `GenesisPayload`**
  types and `sealBlock` / `sealGenesisBlock` / `recomputeHash` helpers.
- **RFC 8785 canonical hashing** via the `canonicalize` npm package
  combined with Node's built-in SHA-256. Exposed as `canonicalHash` and
  `canonicalJson`. Deterministic across implementations and languages.
- **Store port** — `Store` interface with `init`, `append`, `readAll`,
  `readFromSeq`, `getHead`, `close`. Two shipped implementations:
  - **`MemoryStore`** — Map-backed, for tests and ephemeral ledgers.
  - **`FileStore`** — JSONL on disk, `O_EXCL` lockfile sibling, `fsync`
    after every append, stale-lock reclamation per REQ-CB-NF-012.
- **`verifyChain`** — algorithm per `MODEL.md` §7. Reports the exact
  failing seq + reason on tamper (`hash_mismatch`, `prev_mismatch`,
  `out_of_order`, `torn_write`, `malformed_block`, `missing_block`).
- **`verifyLedger`** — one-shot open/verify/close convenience entry.
- **`solution-intelligence-graph-adapter-verify` CLI** — installable via `npx`. Three exit codes:
  0 (valid), 1 (tampered), 2 (operational error). Auto-detects ledger
  identity from the on-disk genesis block.
- **Typed error taxonomy** — `ChainblocksError` base + `LockHeldError`,
  `LedgerMismatchError`, `MalformedBlockError`, `TornWriteError`,
  `ChainTamperedError`, `AppendListenerError`, `StoreClosedError`. Each
  carries structured `context` and a stable `name`.
- **Append events** — synchronous `'append'` event emitted after every
  committed block. Listener errors surface as `AppendListenerError`;
  chain state is unaffected.
- **Test pyramid** — 153 tests across unit / integration / requirements /
  scenario layers. Coverage ≥80% across lines, branches, functions,
  statements (per REQ-CB-NF-051). JSDoc coverage 100% (REQ-CB-NF-052).
- **Performance benchmarks** — `test/performance/append-latency.bench.ts`,
  `verify-throughput.bench.ts`, `read-overhead.bench.ts` for the
  REQ-CB-NF-001/002/003 budgets.
- **Three runnable examples** — `examples/basic/` (open / append / read /
  verify), `examples/custom-store/` (writing a Store backend), and
  `examples/verify-cli/` (the CLI's tamper-detection workflow).
- **Governance** — `LICENSE` (Apache 2.0), `SECURITY.md`,
  `CONTRIBUTING.md`, `CHANGELOG.md`, `CODE_OF_CONDUCT.md`,
  `docs/API.md`, `docs/SECURITY-MODEL.md`.
- **CI** — `.github/workflows/ci.yml` runs typecheck, tests, coverage,
  JSDoc coverage, and example smoke tests on Node 20.x and 22.x.

### Security

- Zero network I/O (REQ-CB-NF-021). Chainblocks does not phone home, does
  not transmit telemetry, does not call any external service.
- No payload contents leak into errors or logs (REQ-CB-NF-022).
- Only the ledger path and its `.lock` sibling are ever written
  (REQ-CB-NF-023).
- Cryptographic choices: SHA-256 (FIPS 180-4) and RFC 8785 JCS. No bespoke
  crypto.

[Unreleased]: https://github.com/wfredricks/solution-intelligence-graph-adapter/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/wfredricks/solution-intelligence-graph-adapter/releases/tag/v0.1.0
