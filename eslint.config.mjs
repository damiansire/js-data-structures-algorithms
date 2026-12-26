import js from '@eslint/js';
import globals from 'globals';

const VISUALIZER = 'visualizador/js/**/*.js';
const TRACES = 'visualizador/js/trace/*.trace.mjs';
const SCENE_TESTS = 'visualizador/js/scenes/*.test.mjs';

export default [
  // ESLint 8 skipped dotfiles and dot folders by itself; the flat config only skips `.git`.
  { ignores: ['**/.*'] },

  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: 2022 },
    rules: {
      // These two keep what "recommended" meant in ESLint 8. Since then the first left the
      // set, and the second lets `while (true)` pass by default.
      'no-inner-declarations': ['error', 'functions', { blockScopedFunctions: 'disallow' }],
      'no-constant-condition': ['error', { checkLoops: 'all' }],
    },
  },

  { files: ['**/*.js'], languageOptions: { sourceType: 'commonjs' } },
  { files: [VISUALIZER], languageOptions: { sourceType: 'module' } },

  // The visualizer runs in the browser: without the Node globals there, using `process` or
  // `require` in a scene is an error. Its tests do run in Node, except the scene smoke test,
  // which only gets what the scenes get.
  { ignores: ['visualizador/**'], languageOptions: { globals: globals.node } },
  {
    files: ['visualizador/**/*.test.{js,mjs}'],
    ignores: [SCENE_TESTS],
    languageOptions: { globals: globals.node },
  },
  { files: [VISUALIZER, TRACES, SCENE_TESTS], languageOptions: { globals: globals.browser } },
  { files: ['**/*.test.{js,mjs}'], languageOptions: { globals: globals.jest } },

  {
    files: [VISUALIZER, TRACES],
    rules: {
      'no-unused-vars': [
        'error',
        { args: 'none', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: [VISUALIZER],
    rules: { 'no-constant-condition': ['error', { checkLoops: 'none' }] },
  },
  {
    // New in "recommended". It marks the starting value of `gcd`, which the loop always
    // overwrites: harmless, and the algorithm stays as it was written.
    files: ['visualizador/js/scenes/euclid-gcd.js'],
    rules: { 'no-useless-assignment': 'off' },
  },
];
