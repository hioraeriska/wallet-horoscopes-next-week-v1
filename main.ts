import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Next week a coin you forgot moons 300%. Your wallet holds $0.00 of it and a screenshot from 2023.";
// One line, 19 words, 97 chars: inside the gate (1-140 chars, at most 20 words).

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
