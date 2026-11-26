// The GPS Swears It Was a Shortcut — make.fun entry.
// Writes exactly one GPS excuse line to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "That dirt road WAS a shortcut — blame the map that built a lake over it, parked a wedding in the cul-de-sac, and promoted the cows to traffic control.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
