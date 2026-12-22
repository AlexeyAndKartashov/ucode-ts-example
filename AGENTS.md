# AGENTS.md

## ucode

- When documenting or typing a runtime API, verify its behavior against the
  relevant upstream OpenWrt or ucode source, including the C implementation
  where applicable. Do not assume that ucode behaves like JavaScript.
- ucode supports ERE (Extended Regular Expressions), not PCRE. Do not use
  PCRE-only syntax in code or examples intended to run in ucode.
- ucode natively supports 64-bit integers, but does not support JavaScript
  `BigInt` or the `n` integer literal suffix. Do not use either in code or
  examples intended to run in ucode.

## TypeScript

- Keep TypeScript projects separated by execution/type-checking environment.
  The root `tsconfig.json` references `tsconfig.ucode.json` for application
  source running in ucode and `tsconfig.tooling.json` for Node.js tooling.
- For TypeScript targeting ucode, rely only on declarations included or resolved
  by the effective `tsconfig`. ucode globals and modules differ from those in
  Node.js and browsers; do not assume those APIs are available or add ambient
  types to make ucode code type-check.
- Use `any` only when there is no sound alternative. Prefer a specific type, a
  generic, or `unknown` with narrowing. Keep unavoidable uses local and explain
  why they are needed.
