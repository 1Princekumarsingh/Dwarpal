import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      // Require .js extension in imports (for ESM)
      "import/extensions": ["error", "ignorePackages", {
        "js": "always",
        "ts": "never"
      }],
      
      // TypeScript specific
      "@typescript-eslint/no-unused-vars": ["error", { 
        "argsIgnorePattern": "^_",
        "varsIgnorePattern": "^_" 
      }],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/explicit-function-return-type": "off",
      
      // General code quality
      "no-console": "off", // Allow console.log for now
      "prefer-const": "error",
      "no-var": "error",
    },
  },
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.git/**",
      "**/coverage/**",
    ],
  }
);
