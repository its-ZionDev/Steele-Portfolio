import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='style'] Property > Literal.value",
          message: "No inline style literals. Use a token-backed Tailwind class.",
        },
        {
          selector: "JSXAttribute[name.name='className'] Literal[value=/-\\[/]",
          message:
            "No arbitrary Tailwind values like p-[17px]. Add the value to styles/tokens.ts first.",
        },
        {
          selector: "JSXAttribute[name.name='className'] TemplateElement[value.raw=/-\\[/]",
          message:
            "No arbitrary Tailwind values like p-[17px]. Add the value to styles/tokens.ts first.",
        },
        {
          selector: "CallExpression[callee.name='cn'] Literal[value=/-\\[/]",
          message:
            "No arbitrary Tailwind values like p-[17px]. Add the value to styles/tokens.ts first.",
        },
        {
          selector: "CallExpression[callee.name='cn'] TemplateElement[value.raw=/-\\[/]",
          message:
            "No arbitrary Tailwind values like p-[17px]. Add the value to styles/tokens.ts first.",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["next/font/*"],
              message: "Fonts are named only in styles/fonts.ts.",
            },
          ],
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { ignoreRestSiblings: true, varsIgnorePattern: "^_", argsIgnorePattern: "^_" },
      ],
    },
  },
  {
    // the font loader is the one allowed exception
    files: ["styles/fonts.ts"],
    rules: { "no-restricted-imports": "off" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "sanity.types.ts"]),
]);

export default eslintConfig;
