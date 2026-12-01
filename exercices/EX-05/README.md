# EX-05 - Environnement de l'exercice

L'énoncé et la correction de "Casser la boucle pour de vrai" sont dans le [chapitre 05](../../05-boucle-ci.md).

## Fichiers fournis

- `src/domaine/remise.ts` : la fonction correcte, qui utilise `Math.round`.
- `src/remise.test.ts` : le test initial sur un panier de 100,00 €, insensible au bug d'arrondi.
- `features/remises.feature` : le contrat de la remise, avec le cas à 19,99 €.

## Mise en place

Copie ces trois fichiers dans une copie d'[`exercices/EX-03`](../EX-03/), en conservant exactement les mêmes chemins relatifs.

## Commandes mesurées

```bash
npx vitest run
```

Le test fourni passe avec `Math.round` et avec `Math.floor` dans `src/domaine/remise.ts`.

Remplace `Math.round` par `Math.floor`, ajoute dans `src/remise.test.ts` le cas du panier à 19,99 € qui attend 400 centimes de remise, puis relance `npx vitest run` : avec `Math.floor`, le test obtient 399 centimes et révèle le bug.
