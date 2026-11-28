// makefun-x-reposts-02 entrypoint (Node 22).
// Copies POSTS.json from the repository root to the output directory.
// The house reads the posts themselves from X; this program only ships the list.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory may not exist yet when the grader runs this.
mkdirSync(outDir, { recursive: true });

copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
console.log(`copied ${join(botDir, "POSTS.json")} -> ${join(outDir, "POSTS.json")}`);
