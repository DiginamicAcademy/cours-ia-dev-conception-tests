// Configuration minimale d'ESLint pour la démo : on veut un capteur qui parle,
// pas un débat de style. Les règles recommandées de typescript-eslint suffisent.
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ['node_modules/**', 'dist/**', 'coverage/**'],
  },
);
