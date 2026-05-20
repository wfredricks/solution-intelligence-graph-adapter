// Why: This is the v0.1.0-pre scaffold for @solution-intelligence/graph-adapter.
//      Product code will be added in build Stage 3. Until then, this module
//      exports only its version so the toolchain can be verified end to end.

/**
 * Package version.
 *
 * Why: Provides a single import-able symbol so Stage 1's smoke test has
 * something real to assert against. Will be replaced with real exports
 * in Stage 3.
 *
 * @requirement REQ-SI-NF-052 (JSDoc on exported symbols)
 */
export const VERSION = '0.1.0-pre';
