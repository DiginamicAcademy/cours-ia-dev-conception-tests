# L'état vert du comptoir

Ce fichier n'est pas un corrigé d'exercice noté : c'est le filet de la démonstration. Si le code produit en direct part de travers devant la salle, on repart d'ici sans négocier. Aucune ligne n'est inventée : chaque décision vient d'un chiffre d'un `.feature`.

## L'état livré : rouge, et exprès

Le dossier est livré avec `src/penalite.ts` qui ne renvoie rien. Mesuré le 01/12/2026 :

```text
9 scenarios (9 failed)
32 steps (9 failed, 5 skipped, 18 passed)
```

et le message qui compte, sur le premier scénario de `retards.feature` :

```text
AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

undefined !== 1
```

## Le code qui rend tout vert

Remplacer le contenu de `src/penalite.ts` par ceci :

```ts
export const CAUTION = 30;

const PENALITE_PAR_JOUR_OUVRE = 1.5;
const PLAFOND = 15;
const JOUR_EN_MS = 86_400_000;

/** Un jour ouvré au sens du contrat : du lundi au vendredi. */
function estJourOuvre(instant: number): boolean {
  const jour = new Date(instant).getUTCDay();
  return jour >= 1 && jour <= 5;
}

/** Nombre de jours ouvrés écoulés entre l'échéance et le rendu, bornes exclues. */
export function joursOuvresEntre(echeance: string, rendu: string): number {
  const debut = Date.parse(`${echeance}T00:00:00Z`);
  const fin = Date.parse(`${rendu}T00:00:00Z`);
  if (Number.isNaN(debut) || Number.isNaN(fin)) {
    throw new RangeError('dates ISO AAAA-MM-JJ attendues');
  }
  let jours = 0;
  for (let instant = debut + JOUR_EN_MS; instant < fin; instant += JOUR_EN_MS) {
    if (estJourOuvre(instant)) jours += 1;
  }
  return jours;
}

/** Pénalité due pour un nombre de jours ouvrés de retard, plafonnée. */
export function penalite(jours: number): number {
  if (!Number.isInteger(jours) || jours < 0) {
    throw new RangeError('nombre de jours ouvrés invalide');
  }
  return Math.min(jours * PENALITE_PAR_JOUR_OUVRE, PLAFOND);
}

/** Montant retenu sur la caution, ou null tant que la pénalité n'est pas réglée. */
export function retenueCaution(jours: number, regle: boolean): number | null {
  if (!regle) return null;
  return Math.min(penalite(jours), CAUTION);
}
```

## L'état vert, mesuré

```text
9 scenarios (9 passed)
32 steps (32 passed)
0m00.024s
```

`npx tsc --noEmit` ne dit rien, ni sur l'état rouge ni sur l'état vert : le typage tient dans les deux cas.

## Ce que chaque décision doit au contrat

| Ligne du code | Le scénario qui l'impose |
|---|---|
| `jours * 1.5` | « Un jour de retard en semaine coûte 1,50 € » |
| `estJourOuvre` : lundi à vendredi | « Le week-end n'est pas compté dans le retard » |
| bornes exclues (`debut + JOUR_EN_MS`, `instant < fin`) | « 1 jour de retard est compté » pour un rendu deux jours après l'échéance |
| `Math.min(..., 15)` | « Au-delà de dix jours ouvrés, le plafond de 15 € tient » |
| `if (!regle) return null` | « La caution n'est pas rendue tant que la pénalité court » |
| `Math.min(penalite(jours), CAUTION)` | l'Outline du second contrat, ligne 12 jours |

## Casser la démonstration exprès

Pour faire tomber exactement un scénario, remplacer `if (!regle) return null;` par `if (!regle) return 0;`, puis relancer `npm test` ou `npm run bdd`. Mesuré le 02/12/2026 :

```text
9 scenarios (1 failed, 8 passed)
32 steps (1 failed, 1 skipped, 30 passed)
```

Le scénario en échec est `La caution n'est pas rendue tant que la pénalité court`, avec `0 !== null`.

Les deux autres casses ne font pas tomber un seul scénario :

- `PLAFOND` à `20` : 2 scénarios échouent, avec `18 !== 15` sur la caution et `20 !== 15` sur le plafond ;
- `jour >= 1 && jour <= 5` remplacé par `true` : 3 scénarios échouent, avec `2 !== 0`, `3 !== 1` et `20 !== 14`.
