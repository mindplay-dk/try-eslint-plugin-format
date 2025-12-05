import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import format from 'eslint-plugin-format'
import { defineConfig } from 'eslint/config';

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,jsx,mjs,cjs,mts,cts}'],
    plugins: { format },
    languageOptions: {
      parser: format.parserPlain,
    },
    rules: {
      'format/dprint': ['error', { language: 'typescript' }],
    },
  },
)
