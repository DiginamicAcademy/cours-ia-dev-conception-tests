# Démo du comptoir de prêt

Objectif : montrer une spec rouge, le code qui la fait passer, puis un test qui attrape une régression. Sorties mesurées le 02/12/2026 avec Node 20.19.2 et npm 9.2.0.

## 0. Préparer le terminal

Depuis la racine du dépôt :

```bash
cd exemples/comptoir-pret
node --version
npm --version
npm install
```

Versions mesurées : `v20.19.2` et `9.2.0`. Sur une installation vide, npm a ajouté 122 paquets en 2 s. Il signale 2 vulnérabilités modérées, sans empêcher la démo.

`npm run bdd` et `npm test` lancent exactement le même script Cucumber avec `tsx`. Utiliser l'une des deux commandes. Ne pas utiliser `npx cucumber-js` seul : il échoue avec `ERR_UNKNOWN_FILE_EXTENSION` sur `step_definitions/comptoir.ts`.

## 1. Montrer l'état rouge

Ouvrir `features/retards.feature`, puis lancer :

```bash
npm run bdd
```

Le code de sortie est 1, volontairement. On doit voir neuf échecs et des valeurs `undefined` :

```text
9 scenarios (9 failed)
32 steps (9 failed, 5 skipped, 18 passed)
```

Sur le premier scénario de `retards.feature`, l'assertion mesurée est `undefined !== 1`. `npm test` produit le même état rouge.

## 2. Faire produire le code, puis montrer le vert

Demander à l'IA d'écrire `joursOuvresEntre` et `penalite` dans `src/penalite.ts` à partir des `.feature`. En secours, copier dans ce fichier le bloc TypeScript de `SOLUTION.md`.

Relancer les contrôles :

```bash
npm run bdd
npm test
npx tsc --noEmit
```

Les deux commandes Cucumber ont été mesurées au vert :

```text
9 scenarios (9 passed)
32 steps (32 passed)
```

`npx tsc --noEmit` ne produit aucune sortie et rend le code 0. Les durées varient, elles ne font pas partie du verdict.

Repères métier vérifiés par les scénarios : 1 jour coûte 1,50 €, 4 jours coûtent 6,00 €, 12 jours sont plafonnés à 15,00 €, 2 jours non réglés laissent 3,00 € dus, et la caution est de 30,00 €.

## 3. Casser une ligne devant la salle

Dans `src/penalite.ts`, remplacer :

```ts
if (!regle) return null;
```

par :

```ts
if (!regle) return 0;
```

Relancer `npm run bdd`. Un seul scénario tombe : `La caution n'est pas rendue tant que la pénalité court`. L'assertion mesurée est `0 !== null`.

```text
9 scenarios (1 failed, 8 passed)
32 steps (1 failed, 1 skipped, 30 passed)
```

Ne pas choisir le plafond ou le week-end pour obtenir un échec unique. Mesuré : `PLAFOND = 20` fait tomber 2 scénarios, et `return true` dans `estJourOuvre` en fait tomber 3.

Remettre `if (!regle) return null;` pour retrouver le vert.

## 4. Revenir à l'état initial

Cette commande efface le code écrit pendant la démo et restaure le stub rouge suivi par Git :

```bash
git checkout -- src/penalite.ts
git status --short -- src/penalite.ts
npm run bdd
```

Mesuré dans un clone jetable pour `git checkout`, puis dans la copie npm pour Cucumber : le fichier restauré est identique au stub livré, `git status` ne dit rien, et `npm run bdd` retrouve les 9 scénarios en échec et les 32 steps de l'état initial.
