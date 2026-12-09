// Boost make.fun's newest posts on X - $100 bounty
// Node 22, standard library only, no network.
// Reads POSTS.json at repo root and writes a summary to /output/entry.txt
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const data = JSON.parse(readFileSync("POSTS.json", "utf-8")) as
  | string[]
  | { posts: string[] };
const posts: string[] = Array.isArray(data) ? data : data.posts;
const lines = [
  `Boost make.fun on X - ${posts.length} quote post(s)`,
  ...posts.map((p, i) => `${i + 1}. ${p}`),
];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n"), "utf-8");
console.log(lines.join("\n"));
