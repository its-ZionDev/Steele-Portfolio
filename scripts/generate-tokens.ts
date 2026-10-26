import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { tokens } from "../styles/tokens";

const OUTPUT = "styles/tokens.css";

const theme: string[] = ["  --*: initial;"];
const root: string[] = [];

// Theme values
for (const [k, v] of Object.entries(tokens.color)) theme.push(`  --color-${k}: ${v};`);
theme.push(`  --font-sans: ${tokens.font.family};`);
for (const [k, v] of Object.entries(tokens.font.weight)) theme.push(`  --font-weight-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.text)) {
  theme.push(`  --text-${k}: ${v.size};`);
  theme.push(`  --text-${k}--line-height: ${v.lineHeight};`);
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
    --duration-fast: 0ms;
    --duration-base: 0ms;
    --duration-slow: 0ms;
  }
}
`;

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, css);
console.log(`Generated ${OUTPUT}`);
