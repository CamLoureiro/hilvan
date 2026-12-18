// Reglas de ESLint para Hilván: las recomendadas, más las de la revisión de limpieza (igual que CotaLab).
import js from '@eslint/js';
import html from 'eslint-plugin-html';
import globals from 'globals';

export default [
  // js/freesewing.js es el bundle generado por esbuild: no se revisa.
  { ignores: ['node_modules/', 'js/freesewing.js'] },
  js.configs.recommended,
  {
    // El JS está dentro del index.html: el plugin lo revisa ahí.
    files: ['**/*.html'],
    plugins: { html },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, gtag: 'readonly', dataLayer: 'readonly' },
    },
  },
  {
    files: ['src/**/*.mjs', 'eslint.config.js'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node },
  },
  {
    rules: {
      'no-console': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
];
