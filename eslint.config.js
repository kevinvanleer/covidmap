import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import prettier from 'eslint-plugin-prettier/recommended';

export default [
  { ignores: ['dist', 'storybook-static'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  reactHooks.configs.flat.recommended,
  ...storybook.configs['flat/recommended'],
  prettier,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'react/jsx-fragments': ['error', 'syntax'],
      'react/prop-types': 'warn',
      'no-unused-expressions': 'error',
      'no-console': 'error',
    },
  },
];
