# Local test log — The Solana One-Liner Open

- Entry: `Solana settles your payment before the card reader finishes beeping — thousands a second, for less than a penny.`
- Characters: 112 (cap 200, gate 1–200) — single line, no trailing newline
- Bytes (UTF-8): 114
- sha256 of /output/entry.txt: fb550def9d318aa885132c388d7b7bfa7025d68cda8e199e382911d1e8eb43b5
- Run 1: `node main.ts` (default /output) — OK
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/solana-test2 node main.ts` — OK
- Result: byte-identical across both runs (cmp passed, same sha256)
- Node: v24.22.1 (grader runs Node 22.23.4; main.ts uses only stdlib, no TS-only syntax beyond types — runs under Node 22.6+ strip-types)
- /output contents removed after test; directory itself left intact
