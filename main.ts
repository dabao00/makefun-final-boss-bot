import { mkdirSync, writeFileSync } from "node:fs";

// Final name: "The Quiet Apocalypse". Three words, 20 chars (limit 60).
// It lands hard spoken aloud, is easy to repeat days later, and hints at
// scale and menace without explaining itself: an apocalypse that makes no
// noise is the last thing you ever hear. The quiet/apocalypse contrast is
// a fresh angle, not a blend of familiar fantasy name parts.
const ENTRY = "The Quiet Apocalypse";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
