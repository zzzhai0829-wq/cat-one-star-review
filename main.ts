// One-star review, written by the cat — make.fun entry.
// The review is written to /output/entry.txt, byte for byte, and the
// program refuses to pretend it is valid when it breaks the gate's
// limits (1–130 UTF-8 characters, not only white space): it prints
// each broken limit on stderr first and exits non-zero.
//
// Node 22, standard library only. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The review is a fixed string: every run writes the same bytes,
// so two runs of this program produce identical output.

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The review, in the cat's own voice: a clear feline grievance about
// the owner's work-from-home setup (the standing desk, the keyboard,
// being ignored), with a punchline that lands like a review closer.
const REVIEW =
  "One star. His standing desk: a taller place to ignore me from. " +
  "He types over my tail. Would not nap here again.";

const broken = gate(REVIEW);
for (const line of broken) console.error(line);
if (broken.length > 0) process.exit(1);

mkdirSync(OUT, { recursive: true });
const dest = join(OUT, "entry.txt");
writeFileSync(dest, REVIEW, "utf8");
chmodSync(dest, 0o644); // the grader reads outputs as another user

console.log(`wrote ${dest} (${REVIEW.length} chars, ${wordCount(REVIEW)} words)`);

/** Each gate limit the review breaks, one line each (empty when fine). */
function gate(text: string): string[] {
  const out: string[] = [];
  if (text.length < 1 || text.length > 130)
    out.push(`length ${text.length} chars is outside the gate (1-130)`);
  if (text.trim().length === 0) out.push("review is only white space");
  return out;
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}
