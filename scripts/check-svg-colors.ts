import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";

/**
 * Fails when an SVG contains a hard-coded color.
 * Scans .svg files, and <svg>...</svg> blocks inside .tsx/.jsx files.
 * Allowed color values: currentColor, none, inherit, transparent, url(#id), var(--x).
 */

const ROOTS = ["app", "components", "public"];
const SKIP = new Set(["node_modules", ".next"]);
const ALLOWED_PAINT = /^(currentcolor|none|inherit|transparent|url\(.*\)|var\(.*\))$/i;
const SVG_ELEMENT =
  /<(svg|path|circle|rect|ellipse|line|polyline|polygon|g|defs|linearGradient|radialGradient|stop|use|symbol|mask|clipPath)[\s>/]/;

type Violation = { file: string; line: number; message: string };
const violations: Violation[] = [];

function walk(dir: string, out: string[] = []): string[] {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out; // folder does not exist yet
  }
  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function lineAt(source: string, index: number): number {
  return source.slice(0, index).split("\n").length;
}

// Blank out references like url(#a) and href="#a" so ids are not mistaken for hex colors.
// Replacing with spaces keeps every character offset (and so every line number) unchanged.
function blank(text: string): string {
  return text
    .replace(/url\(#[^)]*\)/g, (m) => " ".repeat(m.length))
    .replace(/(?:xlink:)?href=["']#[^"']*["']/g, (m) => " ".repeat(m.length));
}

function checkSvg(file: string, source: string, svg: string, offset: number) {
  const text = blank(svg);
  const report = (index: number, message: string) =>
    violations.push({ file, line: lineAt(source, offset + index), message });

  for (const m of text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    report(m.index ?? 0, `hex color ${m[0]}`);
  }
  for (const m of text.matchAll(/\b(?:rgba?|hsla?|oklch|oklab)\(/g)) {
    report(m.index ?? 0, `color function ${m[0]}`);
  }
  for (const m of text.matchAll(/\b(fill|stroke|stop-color|flood-color)=["']([^"']+)["']/g)) {
    if (!ALLOWED_PAINT.test(m[2].trim())) {
      report(m.index ?? 0, `${m[1]}="${m[2]}" (use currentColor or a CSS variable)`);
    }
  }
}

let scanned = 0;
for (const root of ROOTS) {
  for (const file of walk(root)) {
    const ext = extname(file).toLowerCase();
    if (ext === ".svg") {
      scanned++;
      const source = readFileSync(file, "utf8");
      checkSvg(file, source, source, 0);
    } else if (ext === ".tsx" || ext === ".jsx") {
      const source = readFileSync(file, "utf8");
      if (SVG_ELEMENT.test(source)) {
        scanned++;
        checkSvg(file, source, source, 0);
      }
    }
  }
}

if (violations.length > 0) {
  console.error("\nSVG color check failed:\n");
  for (const v of violations) console.error(`  ${v.file}:${v.line}  ${v.message}`);
  console.error("\nUse currentColor or a CSS variable such as var(--color-accent-1).\n");
  process.exit(1);
}
console.log(
  `SVG color check passed (${scanned} SVG source file${scanned === 1 ? "" : "s"} scanned).`,
);
