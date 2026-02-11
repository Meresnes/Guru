import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import stylisticTs from '@stylistic/eslint-plugin-ts'
import importPlugin from 'eslint-plugin-import'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      'react-hooks': reactHooks,
      '@stylistic/ts': stylisticTs,
      'import': importPlugin,
  },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      'react-refresh/only-export-components': [
          'warn',
          { allowConstantExport: true },
      ],
      '@stylistic/ts/indent': ['error', 4],
      '@stylistic/ts/quotes': ['error', 'double', { avoidEscape: true }],
      '@stylistic/ts/semi': ['error', 'always'],
      'import/order': ['error', {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          alphabetize: { order: 'asc', caseInsensitive: true },
      }],
      'import/no-unresolved': 'warn',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
    },
  },
])
