import { existsSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

/**
 * Fails when the home page's first-load JavaScript is too big. Run after `npm run build`.
 * There are two limits, because they measure different things:
 *   script files: the code the browser downloads and runs
 *   inline page data: the server-rendered page that Next.js embeds in the HTML. It grows with
 *   every section's markup, even when a section adds no client code at all
 * Measures gzip, which is a little larger than the brotli that Vercel serves, so it is the safe side.
 */

const SCRIPT_BUDGET_KB = 170;
// PROVISIONAL: about double the size at the end of Phase 3 (19.5 KB). Retune when the page is finished.
const INLINE_BUDGET_KB = 40;
const HTML_PATH = ".next/server/app/index.html";

if (!existsSync(HTML_PATH)) {
  console.error(`Budget check: ${HTML_PATH} not found. Run "npm run build" first.`);
  process.exit(1);
}

const html = readFileSync(HTML_PATH, "utf8");
const kb = (bytes: number) => (bytes / 1024).toFixed(1);

// External scripts (skip legacy noModule polyfills, which modern browsers never load)
const srcs = new Set<string>();
for (const match of html.matchAll(/<script\b[^>]*>/g)) {
  const tag = match[0];
  if (/\snoModule/i.test(tag)) continue;
  const src = /\ssrc="([^"]+)"/.exec(tag)?.[1];
  if (src) srcs.add(src);
}

let scriptBytes = 0;
const rows: string[] = [];

for (const src of srcs) {
  const path = decodeURIComponent(src.split("?")[0]).replace(/^\/_next\//, ".next/");
  if (!existsSync(path)) {
    console.error(`Budget check: cannot find ${path} (from ${src}).`);
    process.exit(1);
  }
  const size = gzipSync(readFileSync(path)).length;
  scriptBytes += size;
  rows.push(`  ${kb(size).padStart(7)} KB  ${path}`);
}

// Inline scripts (the data Next embeds in the page)
let inline = "";
for (const match of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
  inline += match[1];
}
const inlineBytes = inline ? gzipSync(inline).length : 0;

console.log(`\nHome page script files (gzip):\n${rows.join("\n")}`);
console.log(`\nScript files:     ${kb(scriptBytes)} KB  (budget ${SCRIPT_BUDGET_KB} KB)`);
console.log(`Inline page data: ${kb(inlineBytes)} KB  (budget ${INLINE_BUDGET_KB} KB)`);
console.log(
  `Combined:         ${kb(scriptBytes + inlineBytes)} KB  (for reference, it has no limit)\n`,
);

let failed = false;
if (scriptBytes > SCRIPT_BUDGET_KB * 1024) {
  console.error(`Script files are over budget by ${kb(scriptBytes - SCRIPT_BUDGET_KB * 1024)} KB.`);
  failed = true;
}
if (inlineBytes > INLINE_BUDGET_KB * 1024) {
  console.error(
    `Inline page data is over budget by ${kb(inlineBytes - INLINE_BUDGET_KB * 1024)} KB.`,
  );
  failed = true;
}
if (failed) process.exit(1);
console.log("JS budget passed.");
