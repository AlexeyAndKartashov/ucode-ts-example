import core from '@aak-core/eslint'
import ucode from '@ucode-ts/eslint'
import { defineConfig } from 'eslint/config'

export default defineConfig(
  {
    extends: ucode,
  },
  {
    extends: core,
    files: ['*.ts'],
  },
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
)
