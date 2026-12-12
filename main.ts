// One loading-screen tip for surviving adult life (<=25 words).
// Beat the fitted-sheet and parking-garage drafts: daily chore,
// real time pressure, and the laugh lands on the final image.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIP =
  "Tip: Defrost the chicken before work, or tonight's dinner becomes a hostage negotiation with a frozen brick.";

const words = TIP.trim().split(/\s+/).length;
if (words > 25 || TIP.length < 1 || TIP.length > 160) {
  throw new Error(`tip is ${words} words / ${TIP.length} chars, outside the gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TIP + "\n", "utf8");
console.log(`wrote ${words} words, ${TIP.length} chars to ${join(outDir, "entry.txt")}`);
