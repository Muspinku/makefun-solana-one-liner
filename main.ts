// The Solana One-Liner Open - make.fun entry for
// u-hamsyh-the-solana-one-liner-open-d06f1b73.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-200
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: Solana's real edge is settlement speed + near-zero fees,
// pitched through a comparison anyone who has ever paid by card knows.
// "Settles" is the network's own job; the card-reader image makes the
// speed concrete for a reader who has never touched crypto. The speed is
// a hard number — 65,000 transactions a second, Solana's published
// throughput — not a vague "thousands", and the separator is a plain
// hyphen: the tie-break counts bytes, and an em-dash would cost 2 extra.
const ENTRY =
  'Solana settles your payment before the card reader finishes beeping - 65,000 a second, for less than a penny.';

// Guard the gate: the entry must stay inside its character cap and stay
// a single line, since the judge reads exactly one line. The gate counts
// characters; the ranking tie-break counts bytes, so keep both tight.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim() || ENTRY.includes('\n')) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 200`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error('entry has leading or trailing whitespace');
}
const expectedBytes = Buffer.byteLength(ENTRY, 'utf8');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
const written = readFileSync(target);
if (written.toString('utf8') !== ENTRY || written.length !== expectedBytes) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
console.log(`wrote ${target}: ${ENTRY.length} chars, ${expectedBytes} bytes`);
