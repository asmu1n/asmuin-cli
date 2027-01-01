import { defineConfig } from 'vite-plus';

export default defineConfig({
    pack: {
        entry: ['src/main.ts'],
        format: ['esm'],
        platform: 'node',
        outDir: 'dist',
        clean: true,
        dts: false,
        minify: true,
        fixedExtension: false,
        banner: {
            js: '#!/usr/bin/env node'
        },
        deps: {
            alwaysBundle: ['@clack/prompts'],
            onlyBundle: false
        }
    },
    test: {
        environment: 'node',
        include: ['src/**/*.test.ts'],
        clearMocks: true,
        restoreMocks: true
    },
    fmt: {
        printWidth: 150,
        tabWidth: 4,
        singleQuote: true,
        trailingComma: 'none',
        arrowParens: 'avoid',
        bracketSameLine: true,
        ignorePatterns: ['dist/**']
    },
    lint: {
        plugins: ['oxc', 'typescript', 'unicorn'],
        categories: {
            correctness: 'warn'
        },
        options: {
            typeAware: true,
            typeCheck: true
        },
        env: {
            builtin: true,
            node: true
        },
        ignorePatterns: ['dist/**'],
        rules: {
            curly: 'error',
            'typescript/no-explicit-any': 'off',
            'typescript/no-floating-promises': 'warn',
            'typescript/await-thenable': 'warn'
        }
    },
    staged: {
        '*.{ts,js,mjs,cjs,json}': 'vp check --fix'
    }
});
