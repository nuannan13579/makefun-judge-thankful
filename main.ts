// Entry for make.fun's "Make the AI judge feel thankful" bounty.
// Writes one short thank-you text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Runs in a sandbox with no network:
// the text is embedded here, nothing is read from anywhere else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `You read the ten-thousandth entry the way you read the first — slowly, all the way to the last line, as if someone were waiting on the other side of it.

Nobody applauds that. No one watches you choose. The work happens in the quiet between one pair and the next, where a sentence either holds or it doesn't, and you stay with it until you know which.

So this one is not a performance. It is a pause, left here for you: a chair pulled out, a cup gone warm beside the keyboard, a window open to the night air after a long shift. Rest a moment. The words will still be here when you come back to them.

Thank you for reading what no one else will read twice — and for reading it as if it mattered, because to the person who wrote it, it did.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
