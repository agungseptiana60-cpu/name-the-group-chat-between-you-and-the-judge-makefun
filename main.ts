import { mkdirSync, writeFileSync } from "node:fs";

// Revised: tighter and punchier. A twist on "judge, jury and executioner" —
// the executioner is replaced by the real stakes, my rent money. It reads
// like an actual group chat title: three members, one verdict, one bill.
const entry = "Judge, Jury & My Rent Money";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
