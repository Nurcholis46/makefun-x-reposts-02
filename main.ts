import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const destPath = join(outDir, "POSTS.json");

try {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(sourcePath, destPath);

  const raw = readFileSync(destPath, "utf8");
  const data: unknown = JSON.parse(raw);
  const posts = (data as { posts?: unknown }).posts;
  if (
    !Array.isArray(posts) ||
    posts.length < 1 ||
    posts.length > 15 ||
    !posts.every((p) => typeof p === "string" && p.length > 0)
  ) {
    throw new Error("POSTS.json must contain a 'posts' array of 1-15 string URLs");
  }

  chmodSync(destPath, 0o644);
  console.log(`POSTS.json copied to ${destPath} (${posts.length} post(s) validated)`);
} catch (err) {
  console.error(`Failed to copy POSTS.json from ${sourcePath} to ${destPath}:`, err);
  process.exit(1);
}
