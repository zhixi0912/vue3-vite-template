import { globalIgnores } from 'eslint/config'
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
    rules: {
      quotes: ['error', 'single'],
      semi: ['error', 'never'],
    },
  },
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/node_modules/**']),

  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    name: 'app/pages-exceptions',
    files: ['src/views/**/*.vue', 'src/components/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
)
