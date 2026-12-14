import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'

export default defineConfig([
    { ignores: ['dist/**'] },
    {
        files: ['src/**/*.{js,jsx}', 'js/**/*.js', 'clases/**/*.js'],
        extends: [js.configs.recommended],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
    },
    {
        files: ['src/**/*.{js,jsx}'],
        extends: [reactHooks.configs.flat.recommended],
    },
])