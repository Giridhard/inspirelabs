#!/usr/bin/env node
/**
 * Post-build rewrite for GitHub Pages.
 *
 * Next.js with `output: 'export'` + `images.unoptimized: true` has a known
 * quirk: <Image src="/foo.png"> renders <img src="/foo.png"> WITHOUT the
 * basePath prefix. Same for image preload hints and metadata icon links.
 *
 * This script walks `out/` and rewrites every unprefixed reference to
 * /figma/, /favicon, /apple-touch-icon, /images/, /fonts/ → /inspirelabs/...
 *
 * Safe: never re-prefixes (paths already starting with /inspirelabs/ are skipped
 * by the negative-match prefix in the replacement).
 */
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const OUT_DIR = "out";
const BASE = "/inspirelabs";

if (!existsSync(OUT_DIR)) {
  console.log("rewrite-base-path: out/ does not exist — skipping (non-export build)");
  process.exit(0);
}
const EXTENSIONS = new Set([".html", ".css", ".js", ".xml", ".txt"]);

// Rewrites only paths NOT already starting with /inspirelabs/.
// We look for the literal characters around the path (quote or open-paren)
// so we don't accidentally rewrite inside a longer URL.
const RULES = [
  // public/figma/* assets
  { re: /(["'(=\s])\/figma\//g, to: `$1${BASE}/figma/` },
  // favicon + apple-touch
  { re: /(["'(=\s])\/favicon\.svg/g, to: `$1${BASE}/favicon.svg` },
  { re: /(["'(=\s])\/apple-touch-icon\.png/g, to: `$1${BASE}/apple-touch-icon.png` },
  // public/images/* if any
  { re: /(["'(=\s])\/images\//g, to: `$1${BASE}/images/` },
  // public/fonts/* if any
  { re: /(["'(=\s])\/fonts\//g, to: `$1${BASE}/fonts/` },
];

function walk(dir) {
  let files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (EXTENSIONS.has(extname(full))) {
      files.push(full);
    }
  }
  return files;
}

let touched = 0;
let totalReplacements = 0;
for (const file of walk(OUT_DIR)) {
  let content = readFileSync(file, "utf8");
  let replacements = 0;
  for (const { re, to } of RULES) {
    content = content.replace(re, (match) => {
      replacements++;
      return match.replace(re, to);
    });
  }
  if (replacements > 0) {
    writeFileSync(file, content);
    touched++;
    totalReplacements += replacements;
  }
}
console.log(
  `rewrite-base-path: ${totalReplacements} replacements across ${touched} files`,
);
