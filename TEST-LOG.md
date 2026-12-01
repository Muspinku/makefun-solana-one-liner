# Local test log — The Solana One-Liner Open

- Entry: `Solana settles your payment before the card reader finishes beeping - 65,000 a second, for less than a penny.`
- Characters: 109 (cap 200, gate 1–200) — single line, no trailing newline
- Bytes (UTF-8): 109 (all ASCII — plain hyphen, no em-dash)
- sha256 of /output/entry.txt: 90f77209cca0725489d49fc5d27ec731e16f6bb171446f64760ae82352f5c8fc
- Run 1: `node main.ts` (default /output) — OK
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/solana-test2 node main.ts` — OK
- Result: byte-identical across both runs (cmp passed, same sha256)
- Audit fix (1 Des, aturan wowo): (1) em-dash "—" → hyphen "-" (tie-break counts bytes: 114 → 109 bytes); (2) vague "thousands a second" → concrete "65,000 a second" (Solana's published throughput); (3) text sharpened with the hard number instead of a vague quantifier
- Node: v24.22.1 (grader runs Node 22.23.4; main.ts uses only stdlib, no TS-only syntax beyond types — runs under Node 22.6+ strip-types)
- /output contents removed after test; directory itself left intact
