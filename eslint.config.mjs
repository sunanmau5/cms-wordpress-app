import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  { ignores: [".next/**", "out/**"] },
  ...compat.config({
    extends: "next/core-web-vitals",
    plugins: ["tailwindcss", "simple-import-sort", "unused-imports"],
    rules: {
      "react/jsx-sort-props": [
        "error",
        {
          shorthandFirst: true,
          reservedFirst: true,
        },
      ],
      "simple-import-sort/exports": "error",
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            // Packages `react` related packages come first.
            ["^react", "^@?\\w"],
            // Internal packages.
            ["^types"],
            ["^@/env(.*)$"],
            ["^@/types/(.*)$"],
            ["^@/config/(.*)$"],
            ["^@/lib/(.*)$"],
            ["^@/hooks/(.*)$"],
            ["^@/components/ui/(.*)$"],
            ["^@/components/(.*)$"],
            ["^@/styles/(.*)$"],
            ["^@/app/(.*)$"],
            // Side effect imports.
            ["^\\u0000"],
            // Parent imports. Put `..` last.
            ["^\\.\\.(?!/?$)", "^\\.\\./?$"],
            // Other relative imports. Put same-folder imports and `.` last.
            ["^\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"],
            // Style imports.
            ["^.+\\.?(css)$"],
          ],
        },
      ],
      "tailwindcss/no-custom-classname": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
    },
    settings: {
      tailwindcss: {
        callees: ["cn"],
        config: "tailwind.config.js",
      },
      next: {
        rootDir: true,
      },
    },
  }),
];

export default config;
