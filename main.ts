// makefun-x-reposts-02 — entry program (Node 22, standard library only).
//
// The entry is the X posts themselves. Each one quotes, or replies directly
// to, a different post of make.fun's pool on x.com/makefunai, posted from one
// public X account, with make.fun or @makefunai and the entrant's play code in
// its own words. POSTS.json at this repository's root lists those posts'
// addresses. This program does nothing but hand that file to the grader: it
// copies POSTS.json into /output, where the gate reads it. The house reads
// each post's reposts, quotes and likes from X itself, so nothing this
// program writes about the posts is scored.
//
// Run it locally the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir}; nothing to hand in.`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Read the copy back and make sure it is a usable list: a malformed
// POSTS.json should fail the run loudly here, not hand the gate a broken
// file that only fails at grading time.
let handedIn: unknown;
try {
  handedIn = JSON.parse(readFileSync(target, "utf8"));
} catch (err) {
  console.error(`POSTS.json in ${outDir} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof handedIn !== "object" ||
  handedIn === null ||
  !Array.isArray((handedIn as { posts?: unknown }).posts)
) {
  console.error(`POSTS.json in ${outDir} has no "posts" list; nothing to hand in.`);
  process.exit(1);
}
