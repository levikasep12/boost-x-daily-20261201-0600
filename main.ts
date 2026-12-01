// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// Node 22+, standard library only. It takes POSTS.json from the repository
// root (the bot dir in the grader) and writes the identical bytes to the
// output dir, then exits 0. Nothing written here is scored: the house reads
// POSTS.json from the repository itself and reads the listed X posts and
// their repost / quote / like counts from X. This program must finish with
// exit code 0 on both of its runs and write the same bytes both times.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });
const posts = readFileSync(sourcePath);
// Fail loudly on a malformed list instead of copying garbage through.
const parsed = JSON.parse(posts.toString('utf8')) as unknown;
if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}
writeFileSync(targetPath, posts);
