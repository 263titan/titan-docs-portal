import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docs = path.join(root, "docs");
const markdown = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".md")) markdown.push(full);
  }
}
await walk(docs);
const failures = [];
for (const file of markdown) {
  const source = await readFile(file, "utf8");
  const links = [...source.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)];
  for (const [, rawTarget] of links) {
    const target = rawTarget.trim().split(/\s+/)[0];
    if (!target || target.startsWith("#") || /^(?:https?:|mailto:|data:)/i.test(target)) continue;
    const pathname = decodeURIComponent(target.split(/[?#]/)[0]);
    if (!pathname) continue;
    const resolved = path.resolve(path.dirname(file), pathname);
    if (resolved !== docs && !resolved.startsWith(docs + path.sep)) {
      failures.push(path.relative(root, file) + ": link escapes docs directory: " + target);
      continue;
    }
    try { await access(resolved); }
    catch { failures.push(path.relative(root, file) + ": missing local link: " + target); }
  }
}
if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
} else {
  console.log("Checked " + markdown.length + " Markdown documents; no broken local links.");
}
