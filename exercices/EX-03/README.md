# EX-03 - Environnement de l'atelier

L'énoncé et la correction de cet atelier se trouvent dans le [chapitre 03](../../03-portes-de-qualite.md).

## Fichiers présents

| Fichier | Rôle |
|---|---|
| `.gitignore` | Exclusions Git de l'atelier. |
| `cucumber.mjs` | Configuration de Cucumber et du chargement TypeScript. |
| `package.json` | Dépendances et script `bdd` fournis. |
| `features/retards.feature` | Contrat de pénalité de retard. |
| `features/caution.feature` | Contrat de caution. |
| `step_definitions/comptoir.ts` | Traduction des scénarios en appels de code. |
| `src/domaine/penalite.ts` | Calcul métier volontairement non écrit. |
| `src/db.ts` | Connexion SQLite fournie. |
| `src/schema.sql` | Schéma SQLite fourni. |
| `src/config.ts` | Paramètres de l'application et clé API fictive. |
| `README.md` | Ce document d'environnement. |

## Installation et exécution

Depuis `exercices/EX-03` :

```bash
npm install
npm run bdd
npm test
npm run check
```

Les scripts `test` et `check` deviennent disponibles après leur ajout pendant l'atelier, comme indiqué dans le chapitre 03. Le rouge initial des scénarios est voulu.

## Revenir à l'état rouge initial

Pour annuler les modifications du calcul métier, depuis `exercices/EX-03` :

```bash
git checkout -- src/domaine/penalite.ts
```

La clé API présente dans `src/config.ts` est fictive et sert uniquement à l'atelier de détection de secrets.
