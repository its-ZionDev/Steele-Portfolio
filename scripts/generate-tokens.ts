import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { tokens } from "../styles/tokens";
import { deriveBase } from "../styles/derive";

const OUTPUT = "styles/tokens.css";

const theme: string[] = ["  --*: initial;"];
const root: string[] = [];

// Theme values
for (const [k, v] of Object.entries(tokens.color)) theme.push(`  --color-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.status)) theme.push(`  --color-status-${k}: ${v};`);
// Derived tones. ink, paper and on-accent are computed here for the default palette.
for (const [k, v] of Object.entries(deriveBase(tokens.color))) theme.push(`  --color-${k}: ${v};`);
// The rest are CSS mixes of palette variables, so they follow any palette change automatically.
const { inkSoft, inkLine, accentTint, accentHover } = tokens.derive;
theme.push(
  `  --color-ink-soft: color-mix(in oklch, var(--color-ink) ${100 - inkSoft}%, var(--color-paper));`,
  `  --color-ink-line: color-mix(in oklch, var(--color-ink) ${100 - inkLine}%, var(--color-paper));`,
);
for (const n of [1, 2, 3]) {
  theme.push(
    `  --color-accent-${n}-tint: color-mix(in oklch, var(--color-accent-${n}) ${accentTint}%, var(--color-bg));`,
    `  --color-accent-${n}-hover: color-mix(in oklch, var(--color-accent-${n}) ${100 - accentHover}%, var(--color-ink));`,
  );
}
theme.push(`  --font-sans: ${tokens.font.family};`);
for (const [k, v] of Object.entries(tokens.font.weight)) theme.push(`  --font-weight-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.text)) {
  theme.push(`  --text-${k}: ${v.size};`);
  theme.push(`  --text-${k}--line-height: ${v.lineHeight};`);
  if ("weight" in v) theme.push(`  --text-${k}--font-weight: var(--font-weight-${v.weight});`);
  if ("tracking" in v) theme.push(`  --text-${k}--letter-spacing: ${v.tracking};`);
}
for (const [k, v] of Object.entries(tokens.spacing)) theme.push(`  --spacing-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.radius)) theme.push(`  --radius-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.shadow)) theme.push(`  --shadow-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.breakpoint)) theme.push(`  --breakpoint-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.motion.ease)) theme.push(`  --ease-${k}: ${v};`);

// Plain variables: used directly in CSS, not as Tailwind utilities.
for (const [k, v] of Object.entries(tokens.borderWidth)) root.push(`  --border-width-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.layout)) {
  const name = k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  root.push(`  --layout-${name}: ${v};`);
}
for (const [k, v] of Object.entries(tokens.zIndex)) root.push(`  --z-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.motion.duration)) root.push(`  --duration-${k}: ${v};`);

const reducedMotion = Object.keys(tokens.motion.duration)
  .map((k) => `    --duration-${k}: 0ms;`)
  .join("\n");

const css = `/* GENERATED from styles/tokens.ts by scripts/generate-tokens.ts. Do not edit. */

@theme static {
${theme.join("\n")}
}

:root {
${root.join("\n")}
}

/* One rule switches all motion off. */
@media (prefers-reduced-motion: reduce) {
  :root {
${reducedMotion}
  }
}
`;

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, css);
console.log(`Generated ${OUTPUT}`);
