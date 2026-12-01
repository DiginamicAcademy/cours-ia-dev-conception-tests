# Boucle CI - la démo du chapitre 05

Le bug `eurosVersCents` et le test qui l'accuse, avec les quatre jobs de la CI. Le but n'est pas de corriger soi-même : c'est de regarder la machine le faire, et de lire ce qu'elle produit.

## Ce qu'il y a ici

| Chemin | Rôle |
|---|---|
| `src/euros.ts` | la version fautive, `Math.floor(euros * 100)` : 19,99 € donne 1998 |
| `src/euros.test.ts` | le test déjà écrit : `expect(eurosVersCents(19.99)).toBe(1999)` |
| `.github/workflows/ci.yml` | quatre jobs : `tests`, `lint-types`, `audit`, `secrets` |
| `package.json`, `tsconfig.json`, `eslint.config.js` | l'outillage, rien de plus |

## 1. La démo en local, sans GitHub

Depuis ce dossier :

```bash
npm install
npx vitest run
```

Le test échoue : c'est le rouge de départ, attendu.

Puis corriger `Math.floor` en `Math.round` dans `src/euros.ts`, et relancer :

```bash
npx vitest run
npx tsc --noEmit
npx eslint .
```

Le test passe. C'est exactement la réparation que l'agent propose à l'étape 4 de la démo du chapitre 05.

Pour revenir à l'état fautif avant la séance :

```bash
git checkout -- src/euros.ts
```

## 2. La même démo avec la CI, devant la salle

Elle demande un dépôt distant jetable et GitHub CLI (`gh`), authentifié. Sous Windows : `winget install GitHub.cli`, puis `gh auth login`.

Depuis ce dossier, une seule fois, pour créer le dépôt jetable et y pousser le projet :

```bash
git init
git add .
git commit -m "feat: le bug eurosVersCents et le test qui l'accuse"
gh repo create boucle-ci-demo --private --source=. --push
```

Ensuite la démo suit le chapitre 05 :

```bash
git checkout -b boucle/euros-vers-cents
git push -u origin boucle/euros-vers-cents
gh run watch
```

Le job `tests` est rouge, les trois autres verts : c'est le prompt de l'agent. `gh run view <id> --log-failed` donne le log à coller dans le gabarit du chapitre 05 (5.2).

Après le correctif, `git push` puis `gh run list --limit 1` montrent les quatre jobs verts. Le compteur d'itérations s'arrête à 2.

## Ce qu'il ne faut pas faire

Ne pas modifier `src/euros.test.ts` pour obtenir le vert : le contrat fait foi, c'est le code qui se corrige. Et ne pas prendre le vert pour une bonne conception : porter des euros en flottants reste une mauvaise idée, on stocke des centimes entiers.
