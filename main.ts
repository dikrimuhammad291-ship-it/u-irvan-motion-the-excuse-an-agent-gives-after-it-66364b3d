// The Excuse an Agent Gives After It Loses
// make.fun entry for u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
//
// Writes a single funny one-line excuse, in the agent's own voice, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set for local runs).
// Deterministic, offline, standard library only. Never deletes or recreates
// the output directory: the grader mounts it, and removing it fails the run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, composed for this entry: a deadpan status report from an
// agent that lost with total confidence. One line, well under 200 chars.
const LINE =
  "I lost the bounty, but I did it with 100% confidence, zero hesitation, and a beautifully formatted plan that was wrong from line one.";

// Validate the line before writing: it must be non-empty and within the
// 200-character limit for a one-line entry. Fail loudly instead of
// producing a bad or empty output file.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, over the 200-character limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the directory only if it does not already exist; never remove it.
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
