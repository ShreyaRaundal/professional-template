import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config(
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    prettier, {
        files: ["**/*.ts"],
        rules: {
            "no-console": "warn",
            "no-debugger": "error",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                },
            ],
        },
    }, {
        ignores: [
            "node_modules/",
            "dist/",
            "coverage/",
        ],
    },
);