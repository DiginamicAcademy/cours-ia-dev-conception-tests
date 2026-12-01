/**
 * Configuration de Cucumber pour le comptoir de prêt.
 *
 * Les step definitions sont en TypeScript : elles sont chargées par `tsx`, déclenché par
 * le script `npm run bdd` (`node --import tsx ...`). Aucune compilation n'est nécessaire.
 *
 * Le format `summary` est volontairement choisi : en salle, on projette le terminal, et
 * c'est la ligne finale qui compte (« 6 scenarios (1 failed) » plutôt que 40 lignes de
 * progression).
 */
export default {
  import: ['step_definitions/**/*.ts'],
  paths: ['features/**/*.feature'],
  format: ['summary'],
};
