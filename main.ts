// SPDX-License-Identifier: MIT
// Museum of the Year 3000 — a single deadpan museum label from the year 3000.
// The program writes exactly one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label: a house key, misread by a museum of the year 3000 as a token
// of persuasion rather than a tool — the key talks, and the door believes.
const label =
  "House key, 2019. A jagged tooth of metal that talked a door into believing its owner lived inside. The door never once asked for proof.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), label, "utf8");
console.log(`Wrote ${label.length} characters to ${join(outputDir, "entry.txt")}`);
