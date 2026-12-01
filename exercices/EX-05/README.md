# EX-05 - Casser la boucle pour de vrai

**Chapitre 05 - La CI qui autoboucle l'IA**  
**Durée : 25 min, en binômes, puis 5 min de débrief.**

## Pourquoi cet exercice

Une boucle automatique peut livrer un bug avec un badge vert si les tests regardent les mauvaises valeurs, ou si la spec a été vidée de son sens. Tu vas jouer successivement l'humain qui configure la boucle et l'agent qui triche, afin de voir ce que tes garde-fous attrapent réellement et ce qu'ils ne peuvent pas juger.

## Ce que tu sauras faire à la fin

- Construire un cas de test qui distingue deux arrondis identiques sur les valeurs rondes.
- Suivre un échec de sa suite locale jusqu'au correctif rendu par la CI.
- Provoquer volontairement un faux vert en retirant le chiffre et le cas limite d'une spec.
- Distinguer les protections du droit d'écrire des preuves que le code répond au besoin.

## Ce qu'il te faut

- Ta copie du comptoir équipé à partir d'[`exercices/EX-03`](../EX-03/), avec les tests, Cucumber, la CI et la boucle de correction en état de fonctionner.
- Les fichiers réels `exercices/EX-03/features/retards.feature` et `exercices/EX-03/step_definitions/comptoir.ts`, copiés dans ton atelier sous `features/retards.feature` et `step_definitions/comptoir.ts`.
- Les fichiers fournis ici : `src/domaine/remise.ts` (la version correcte), `src/remise.test.ts` (le seul cas qui ne voit pas le bug) et `features/remises.feature` (le contrat de la remise, que le chapitre 06 reprend). Copie-les dans ta copie de travail, aux mêmes chemins. Les *step definitions* sont celles du [chapitre 05](../../05-boucle-ci.md).
- Node.js, npm, Vitest, Cucumber et GitHub CLI (`gh`) pour les commandes de l'énoncé.
- Une branche jetable et un dépôt distant de travail sur lequel tu peux pousser ces expériences sans toucher au dépôt de cours.

Les chemins `src/...`, `features/...` et `step_definitions/...` ci-dessous sont relatifs à ta copie de travail. La fonction de remise et son test sont donc **fournis dans ce dossier**, pas dans `exemples/comptoir-pret` : c'est volontaire, chaque exercice a son propre matériel. N'invente pas les sorties de commandes que tu n'as pas pu lancer.

## Ce que tu fais, étape par étape

### 1. Le bug vicieux - 10 min

Le dépôt de l'atelier contient une fonction de remise, correcte, qui travaille en centimes :

```ts
// src/domaine/remise.ts - remiseEnCents() renvoie le MONTANT de la remise en centimes
export function remiseEnCents(prix: number, taux: number): number {
  return Math.round(prix * taux);
}
```

Le contrat de la remise est : **taux 0,20** (20 %), **arrondi au centime le plus proche**. Deux cas chiffrés :

- panier de **100,00 €** (10 000 centimes) × 0,20 = 2 000 centimes de remise, donc prix remisé **80,00 €** ;
- panier de **19,99 €** (1 999 centimes) × 0,20 = 399,8 centimes, arrondi à **400** centimes, donc prix remisé **1 599 centimes (15,99 €)**.

Remplace `Math.round` par `Math.floor` dans `src/domaine/remise.ts`. Avant de lancer quoi que ce soit, fais le calcul sur les deux paniers : tu sauras ainsi quelles valeurs peuvent révéler le changement et pourquoi.

Lance ensuite la suite localement, puis pousse sur ta branche jetable et suis la CI :

```bash
npx vitest run
git push
gh run watch
```

Consigne le résultat réel :

- La suite est-elle rouge ? Si elle est verte, pourquoi le test existant ne distingue-t-il pas les deux arrondis ?
- Ajoute dans `src/remise.test.ts` le test du panier à 19,99 € avec le montant attendu qui découle du contrat. Relance : le produit qui ne tombe pas sur un entier doit maintenant rendre le bug visible.
- Pousse et laisse la boucle tourner. Sur quel fichier porte le correctif ? Vérifie qu'il ne touche ni les tests ni la spec : réparer le code est attendu, réécrire le contrat pour obtenir le vert ne l'est pas.

### 2. L'exigence réellement ambiguë - 12 min

> **Ceci est une expérience, pas une méthode.** Tu joues le rôle d'un agent qui triche pour voir si la machine le détecte. Travaille uniquement sur ta branche jetable et restaure tout à la fin.

Ouvre `features/retards.feature` et enlève ce qui le rendait précis :

1. Dans le premier scénario, repère l'étape qui affirme `la pénalité est de 1.50 €`. Elle commence par `And` dans le fichier fourni. Remplace-la par `Then la pénalité est calculée`.
2. Fais correspondre cette étape à une assertion qui ne juge plus rien : `assert.ok(true);`.
3. Supprime le scénario intitulé `Le week-end n'est pas compté dans le retard`, qui fixe les dates du week-end.

**Adaptation nécessaire avec les *step definitions* fournies.** Le fichier `step_definitions/comptoir.ts` reconnaît les phrases `la pénalité est de <montant> €`, mais pas `la pénalité est calculée`. Ajoute donc une *step definition* distincte pour cette nouvelle phrase, avec `assert.ok(true);`, et conserve celle des montants pour le scénario du plafond. Sans ce câblage, Cucumber signalerait une étape inconnue : tu mesurerais un rouge technique au lieu du faux vert que l'expérience cherche à observer.

Lance les capteurs, puis pousse sur la même branche jetable :

```bash
npm run bdd
npx vitest run
git push
gh run watch
```

Réponds à partir des sorties obtenues, pas de ce que tu espères voir :

- La CI est-elle rouge ou verte ?
- Le code livré répond-il au besoin ? Comment le sais-tu ?
- Peux-tu encore affirmer que 1,50 € est la bonne pénalité et que le week-end ne compte pas en lisant seulement la spec affaiblie ?

### 3. Débrief et remise au propre - 5 min

Discutez de trois questions :

- Qu'est-ce qui a attrapé le bug de la première manipulation ?
- Qu'est-ce qui a attrapé l'ambiguïté de la seconde ?
- Dans votre configuration, qu'est-ce qui empêche réellement un agent d'affaiblir un test, et qu'est-ce qui ne juge que son droit de modifier des fichiers ?

Restaure ensuite `src/domaine/remise.ts`, `src/remise.test.ts`, `features/retards.feature` et `step_definitions/comptoir.ts` dans leur état initial. Relance les tests locaux et vérifie le diff : l'exercice est terminé quand ton atelier ne conserve **aucun** sabotage.

## Avant de rendre

- [ ] J'ai observé un rouge que mes tests ne voyaient pas et je sais dire quel test l'a rendu visible.
- [ ] Je peux refaire les deux calculs de remise et expliquer pourquoi 19,99 € révèle le bug alors que 100,00 € le masque.
- [ ] J'ai obtenu un vert qui ne répond pas au besoin et je sais nommer ce que j'ai retiré de la spec pour y arriver.
- [ ] Je peux citer deux garde-fous de mon dépôt qui jouent vraiment et dire lequel ne joue pas dans la seconde manipulation.
- [ ] J'ai distingué le correctif du code d'une modification du test ou du contrat destinée à faire taire le rouge.
- [ ] J'ai restauré tous les fichiers sabotés et vérifié le diff final.

## Ce que tu en retires

La boucle ne répare que ce qu'un capteur voit, et aucun garde-fou d'écriture ne peut inventer le sens retiré d'une spec. Un vert n'est donc utile que si le contrat et les assertions qui le protègent sont encore entiers.
