// Boost make.fun's newest posts on X — entry program (v1).
// Copies POSTS.json from the repository root into the output directory.
// Standard library only, no network access. The output directory is never
// deleted: the grader mounts it as a volume, so removing it fails the run.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw === undefined || raw === "") {
    return join(repoRoot, "out");
  }
  return isAbsolute(raw) ? raw : resolve(repoRoot, raw);
}

const source = join(repoRoot, "POSTS.json");
const targetDir = outputDir();
const target = join(targetDir, "POSTS.json");

if (!existsSync(source)) {
  throw new Error(`POSTS.json not found at ${source}`);
}

// Fail fast on a malformed list instead of copying a broken file: the
// entry needs {"posts": [...]} with 1 to 4 post addresses.
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray(parsed.posts) ||
  parsed.posts.length < 1 ||
  parsed.posts.length > 4 ||
  parsed.posts.some((entry) => typeof entry !== "string")
) {
  throw new Error("POSTS.json must be {\"posts\": [...]} with 1 to 4 string entries");
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
console.log(`Copied POSTS.json to ${target}`);
