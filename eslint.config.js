import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import js from '@eslint/js'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import vueTsEslintConfig from '@vue/eslint-config-typescript'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import pluginVue from 'eslint-plugin-vue'

// 读取 unplugin-auto-import 生成的全局变量，避免 auto-import 的 API 被报 no-undef
let autoImportGlobals
try {
  autoImportGlobals =
    JSON.parse(
      readFileSync(
        fileURLToPath(new URL('./.eslintrc-auto-import.json', import.meta.url)),
        'utf-8',
      ),
    ).globals ?? {}
} catch {
  autoImportGlobals = {}
}

export default [
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,ts,mts,tsx,vue}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: [
      '**/dist/**',
      '**/dist-ssr/**',
      '**/coverage/**',
      'src/auto-imports.d.ts',
      'src/components.d.ts',
    ],
  },

  js.configs.recommended,
  ...vueTsEslintConfig(),
  ...pluginVue.configs['flat/essential'],
  skipFormatting,

  {
    name: 'app/auto-import-globals',
    languageOptions: {
      globals: autoImportGlobals,
    },
  },

  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },
]
