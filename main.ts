// Entry program for the make.fun boost-x-daily-20261208-2000 bounty.
// Runs on Node 22 with the standard library only. It takes the list of the
// entrant's own X posts from POSTS.json in the bot directory, checks every
// address is a well-formed X post URL, refuses the run when two addresses
// name the same post, and then writes the file byte-for-byte to the output
// directory. It never touches the network and never reads the clock, so two
// runs always produce the same bytes.
//
// Local check, mirroring the grader:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// An X post address, as X's Share button gives it: x.com or twitter.com,
// with an optional www. prefix, a handle, then /status/ and digits only.
// A query string or fragment after the id is tolerated and ignored.
const POST_URL = /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let raw: Buffer;
try {
  raw = readFileSync(join(botDir, 'POSTS.json'));
} catch (err) {
  fail(`could not read POSTS.json from ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must hold a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 addresses, got ${posts.length}`);
}

// Pull the numeric status id out of each address and reject any repeat:
// two spellings of the same post still count as one post, so the id is
// what decides a duplicate, not the raw string.
const seenIds = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string') {
    fail(`every entry in "posts" must be a string, got ${typeof entry}`);
  }
  const match = POST_URL.exec(entry);
  if (match === null) {
    fail(`not a valid X post address: ${entry}`);
  }
  const statusId = match[2];
  if (seenIds.has(statusId)) {
    fail(`duplicate post in "posts": status id ${statusId} appears more than once`);
  }
  seenIds.add(statusId);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POSTS.json'), raw);
} catch (err) {
  fail(`could not write POSTS.json to ${outputDir}: ${(err as Error).message}`);
}

// Confirm the copy landed byte-for-byte: the grader runs this program
// twice and expects identical bytes each time, so a partial or altered
// write must fail loudly here instead of passing silently.
let written: Buffer;
try {
  written = readFileSync(join(outputDir, 'POSTS.json'));
} catch (err) {
  fail(`could not read back POSTS.json from ${outputDir}: ${(err as Error).message}`);
}
if (!written.equals(raw)) {
  fail(`POSTS.json written to ${outputDir} differs from the input bytes`);
}
