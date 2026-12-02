import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "docs");
const output = path.join(root, "dist");

async function collectMarkdown(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) files.push(...await collectMarkdown(path.join(directory, entry.name), relative));
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(relative);
  }
  return files.sort();
}

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, path.join(output, "docs"), { recursive: true });
const files = await collectMarkdown(source);
const links = files.map((file) => {
  const title = path.basename(file, ".md").replaceAll("-", " ");
  const href = "./docs/" + file.split("/").map(encodeURIComponent).join("/");
  return '<li><a href="' + href + '">' +
    escapeHtml(title.replace(/\b\w/g, (c) => c.toUpperCase())) + "</a></li>";
}).join("\n");
const html = [
  "<!doctype html>",
  '<html lang="en"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<meta name="referrer" content="no-referrer">',
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src \'self\' data:; base-uri \'none\'; form-action \'none\'; frame-ancestors \'none\'">',
  "<title>Titan Production Suite — Documentation</title>",
  "<style>:root{color-scheme:light dark;font:16px/1.6 system-ui,sans-serif}body{max-width:880px;margin:4rem auto;padding:0 1.25rem}a{color:inherit}li{margin:.6rem 0}.muted{opacity:.72}</style>",
  "</head><body><main><h1>Titan Production Suite</h1>",
  '<p class="muted">Developer documentation and integration references.</p>',
  "<h2>Documentation</h2><ul>", links, "</ul></main></body></html>"
].join("\n");
await writeFile(path.join(output, "index.html"), html, "utf8");
await writeFile(path.join(output, ".nojekyll"), "", "utf8");
console.log("Built documentation portal with " + files.length + " Markdown documents.");
