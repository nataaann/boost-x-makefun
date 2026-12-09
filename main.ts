// Boost make.fun's newest posts on X
// Node 22, standard library only, no network.
// Reads POSTS.json at the repo root and writes a summary to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const outDir = "/output";
const outPath = join(outDir, "entry.txt");

function fail(message: string): never {
  throw new Error(message);
}

const raw = readFileSync(postsPath, "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}

const record = parsed as Record<string, unknown>;
const posts = record["posts"];
if (!Array.isArray(posts)) {
  fail('POSTS.json must have a "posts" array');
}

if (posts.length === 0) {
  fail('POSTS.json "posts" must not be empty: at least one X post URL is required');
}

const postUrlPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const links: string[] = [];
for (const item of posts) {
  if (typeof item !== "string" || item.trim() === "") {
    fail("Every post in POSTS.json must be a non-empty string URL");
  }
  const link = item.trim();
  if (!postUrlPattern.test(link)) {
    fail(
      `Invalid X post URL in POSTS.json: "${link}". ` +
        'Each post must look like https://x.com/<handle>/status/<numeric id>',
    );
  }
  links.push(link);
}

const heading = "Boost make.fun on X";
const lines = [heading, `Posts: ${links.length}`];
links.forEach((link, index) => {
  lines.push(`${index + 1}. ${link}`);
});
const summary = lines.join("\n") + "\n";

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, summary, "utf8");

console.log(heading);
console.log(`Posts: ${links.length}`);
for (const link of links) {
  console.log(link);
}
console.log(`Wrote ${outPath}`);
