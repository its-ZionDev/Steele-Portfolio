/** @type {import('stylelint').Config} */
const config = {
  // tokens.css is generated from tokens.ts, which is the only place raw values may live
  ignoreFiles: ["styles/tokens.css", ".next/**", "node_modules/**"],
  rules: {
    // no raw colors
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": [
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "hwb",
      "lab",
      "lch",
      "oklab",
      "oklch",
      "color",
    ],

    "declaration-property-value-disallowed-list": {
      "font-family": [/^(?!var\()/],
      "/.*/": [/(?:^|[^\w-])-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|pt|pc|cm|mm|in|ch|ex)\b/i],
    },
  },
};

export default config;
