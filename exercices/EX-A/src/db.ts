/**
 * La couche SQLite du comptoir - fournie, et interdite de réécriture pendant l'atelier.
 *
 * `node:sqlite` est embarqué dans Node : il n'y a rien à installer. La base est en mémoire,
 * donc chaque lancement repart d'un schéma vierge, ce qui est exactement ce qu'on veut pour
 * rejouer les scénarios devant la salle sans vider de tables.
 *
 * Nécessite Node 22 ou plus (le cours travaille en Node 24).
 */

import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

/** Ouvre une base en mémoire et y joue le schéma du comptoir. */
export function ouvrirBase(): DatabaseSync {
  const base = new DatabaseSync(':memory:');
  const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');
  base.exec(schema);
  return base;
}
