# EX-03 - Équiper le dépôt nu (40 min, en binômes)

Chapitre 03, atelier intégrateur de la journée.

## Pourquoi cet atelier

Le chapitre 03 a dit ce qu'est une porte de qualité : un capteur exécutable, plus un message d'échec lisible. Ici, on la monte **de ses mains**, une fois, pour savoir ce qu'elle coûte et ce qu'elle rapporte. Le dépôt est livré sans aucun outillage : c'est vous qui décidez ce qui vérifie quoi, et c'est vous qui le branchez.

Le métier n'est pas le sujet. Il est volontairement non écrit, pour que les scénarios soient rouges : votre travail, c'est de rendre ce rouge **lisible** et **opposable**, pas de faire du code métier.

## Ce que tu sauras faire à la fin

- Installer et brancher Vitest pour un comportement chiffré, et Cucumber pour un contrat métier.
- Faire tourner le trio de lecture : ESLint, Prettier, `tsc --noEmit` en mode strict.
- Trouver un secret avec gitleaks, et dire quoi faire quand on en trouve un.
- Poser une boucle locale (husky + lint-staged) et un pipeline CI en quatre jobs dont les noms disent ce qui a cassé.
- Expliquer pourquoi un hook local se contourne, et pourquoi la CI ne se contourne pas.

## Ce qu'il te faut

- Node ≥ 24 : `node --version`. Sous Node 20, la couche SQLite fournie ne démarre pas.
- opencode 1.19.5 : `opencode --version`, la version que le cours installe.
- Un binôme : les deux moitiés de l'atelier se partagent, la lecture se fait à deux.

## Ce que tu reçois

Un service Node / TypeScript, et **rien d'autre** : pas de tests, pas de `tsconfig.json`, pas de pipeline, pas de dépendance installée.

| Chemin | Ce que c'est |
|---|---|
| `features/` | les deux contrats du chapitre 02, en clair |
| `step_definitions/comptoir.ts` | la traduction des phrases en appels de code |
| `src/domaine/penalite.ts` | le calcul métier, **non écrit** : c'est pour ça que tout est rouge |
| `src/db.ts` et `src/schema.sql` | la couche SQLite fournie, en mémoire - on n'y touche pas |
| `src/config.ts` | les paramètres, avec **une clé fictive plantée** pour l'atelier A2 |
| `cucumber.mjs` | la seule configuration fournie : le chargement TypeScript des scénarios |
| `package.json` | seulement ce qui lit les scénarios (cucumber, tsx) : le reste est à toi |

## A1 - Les capteurs qui parlent (20 min)

Le but : que chaque forme de sortie ait un capteur, et que chaque capteur dise quelque chose d'exploitable.

1. **Vitest.** Installe `vitest` et `@vitest/coverage-v8`, ajoute un script `test`, puis écris **un** test chiffré sur la pénalité (contrat f1 : 1,50 € par jour ouvré, plafond 15 €). Vérifie : `npx vitest run`. *Pourquoi :* c'est le capteur du comportement chiffré - un montant, pas une impression.
2. **Cucumber.** Installe `@cucumber/cucumber@^12.9.0` et `tsx`. La configuration de chargement est fournie. Vérifie : `npm run bdd`. *Pourquoi :* c'est le capteur du contrat, celui qui parle la langue du client. *Pourquoi la version épinglée :* cucumber 13 exige Node 22 ou plus ; la 12.9 accepte `20 || 22 || >=24`, donc elle tourne partout, y compris sur un poste pas encore à jour.
3. **Le trio de lecture.** ESLint, Prettier, `tsc --noEmit` avec `strict`, `noUncheckedIndexedAccess` et `exactOptionalPropertyTypes`. Vérifie : `npx eslint .`, `npx prettier --check .`, `npx tsc --noEmit`. *Pourquoi :* c'est le capteur des formes - il attrape ce qui compile mal avant que ça ne devienne un bug.
   Ajoute enfin un script `check` qui enchaîne les portes : `"check": "npm test && npm run bdd && npx tsc --noEmit && npx eslint . --max-warnings 0"`.
   *Pourquoi :* c'est la commande unique que l'agent et la CI lanceront, et celle que ton `AGENTS.md` déclarera à l'exercice EX-04.

> **Contrôle A1**
>
> - Les scénarios du TD tournent **rouges** : c'est le point de contrôle, pas un problème.
> - Ce rouge doit être **exploitable** : attendu, reçu, règle. Un rouge muet signifie que l'étape n'est pas finie.

## A2 - La porte qui ne se saute pas (20 min)

Le but : que ces capteurs ne dépendent plus de la bonne volonté de celui qui commit.

4. **gitleaks.** Ce n'est pas un paquet npm, c'est un binaire à part : installe-le une fois (`winget install Gitleaks.Gitleaks` sous Windows, `brew install gitleaks` sous macOS), puis lance `gitleaks detect`. La clé trouvée est fictive : dis **quel fichier, quelle ligne**, et ce qu'on fait d'une clé trouvée dans un dépôt. *Pourquoi :* c'est la seule porte de l'irréparable - un test se corrige, un secret publié ne se dépublie pas.
5. **La boucle locale.** Installe `husky` et `lint-staged`, crée le hook `pre-commit` qui lance `lint-staged`. *Pourquoi :* rattraper au plus tôt, avant même que le commit n'existe.
6. **Le pipeline.** Crée `.github/workflows/ci.yml` avec **quatre jobs séparés** : `tests`, `lint-types`, `audit`, `secrets`, aux noms explicites. *Pourquoi :* sur un job rouge, on doit voir quelle famille a cassé sans ouvrir le log.

> **Contrôle A2**
>
> - La CI passe, **sauf** les scénarios non implémentés, listés comme « dette » dans le job.
> - Sur un job rouge, tu sais dire en un coup d'œil quelle famille a cassé.

Retiens la différence : un hook local se contourne avec `git commit --no-verify`. **husky est une politesse, la CI est une loi.**

## Interdits

- Ne pas réécrire la plomberie SQLite fournie (`src/db.ts`, `src/schema.sql`).
- Ne modifier **aucun** `.feature` : le contrat ne se négocie pas par celui qui code.

## Avant de rendre, cochez

- [ ] A1 : `npm run bdd` affiche au moins un rouge avec attendu / reçu.
- [ ] A1 : `npx tsc --noEmit` et `npx eslint .` sortent propres, ou avec une liste que je sais expliquer.
- [ ] A2 : je sais dire où était le secret, et pourquoi gitleaks l'a vu même si le code ne s'en sert plus.
- [ ] A2 : je peux nommer les quatre jobs et dire ce que chacun attrape.
- [ ] Aucun `.feature` n'a été modifié par mon binôme ni par moi.

## Ce que tu en retires

Un dépôt qui se vérifie tout seul, et la certitude de savoir le remonter : tu as installé chaque capteur à la main, donc tu sais ce qu'il coûte, ce qu'il attrape, et ce qu'il ne voit pas. C'est le même panneau que tu monteras sur le TP - et c'est lui qui permettra, au chapitre 05, de laisser une IA coder en boucle sans relire chaque ligne.
