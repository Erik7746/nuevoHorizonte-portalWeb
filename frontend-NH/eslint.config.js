import js from "@eslint/js";
import react from "eslint-plugin-react";
export default [
  { ignores: ["dist/**", "node_modules/**"] },
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: Object.fromEntries(
        [
          "window",
          "document",
          "fetch",
          "URL",
          "URLSearchParams",
          "FormData",
          "crypto",
          "AbortController",
          "console",
          "setTimeout",
          "clearTimeout",
          "Intl",
          "sessionStorage",
        ].map((k) => [k, "readonly"]),
      ),
    },
    plugins: { react },
    rules: { "react/jsx-uses-vars": "error" },
  },
];
