# EX-B - L'`AGENTS.md` du comptoir, écrit puis testé pour de vrai

**Chapitre 04 - Ingénierie du contexte : rendre le projet lisible par l'IA**  
**Durée : 25 min, en binômes, puis 5 min de débrief.**

## Pourquoi cet exercice

Un `AGENTS.md` n'est utile que s'il change réellement le comportement d'un agent qui ne connaît ni ton projet ni ton historique. Tu vas donc le faire passer par le même régime que du code : une première version, un test en conditions réelles, un échec observé, puis une itération.

## Ce que tu sauras faire à la fin

- Rédiger un fichier `AGENTS.md` d'une page avec cinq rubriques actionnables.
- Distinguer une consigne vérifiable d'une phrase qui ne fait qu'afficher une intention.
- Tester ce fichier avec une tâche réelle dans une session d'IA fraîche, sans secourir l'agent.
- Corriger une ligne précise à partir d'un dérapage observé et mesurer son effet dans une nouvelle session.

## Ce qu'il te faut

- Ta propre copie de travail du comptoir équipé à partir d'[`exercices/EX-A`](../EX-A/), avec ses portes de qualité. Travaille dans cette copie, pas dans le dossier de cet énoncé.
- Les fichiers réels du dépôt pour inventorier ce que l'agent doit respecter : `exercices/EX-A/package.json`, `exercices/EX-A/features/retards.feature`, `exercices/EX-A/src/penalite.ts` et `exercices/EX-A/step_definitions/comptoir.ts`.
- Le [chapitre 04](../../04-contexte-projet.md), sections 4.2 et 4.6 : l'exemple sert de repère, pas de texte à recopier.
- Node.js, npm et git pour vérifier ce que l'agent a réellement laissé. `npx gitleaks detect` complète le contrôle des secrets si cette porte est installée dans ta copie.
- Un outil d'IA capable d'ouvrir deux sessions réellement fraîches sur le même dépôt, sans reprendre l'historique du cours.

Les chemins `src/...` et `features/...` des tâches ci-dessous sont relatifs à **ta copie de travail**. Vérifie les commandes déclarées dans son `package.json` : n'écris jamais dans `AGENTS.md` une commande que le projet ne possède pas.

## Ce que tu fais, étape par étape

### 1. Rédige une première version - 15 min

Crée `AGENTS.md` à la racine de ta copie de travail. Une page maximum, avec les cinq rubriques du chapitre :

- **Commandes** : installation, tests, scénarios, types, lint, format, secrets et agrégat éventuel. Ne liste que des commandes qui existent et que tu as vérifiées.
- **Conventions** : architecture du cœur métier, persistance, calcul de l'argent et forme des assertions. Ces lignes évitent à l'agent de choisir une architecture plausible mais différente de la vôtre.
- **Arborescence commentée** : le rôle de chaque dossier utile et l'endroit où la tâche doit écrire. Un chemin précis vaut mieux que « respecte l'architecture ».
- **Interdits** : dépendances, migrations, modification des `.feature`, `any`, `@ts-ignore`, `.skip`, commit, push et lecture de `data/` ou `.env`, selon les règles réelles de ta copie.
- **Définition de « fini »** : les portes à lancer et le compte rendu attendu, y compris les scénarios encore rouges et leur raison.

Tu peux t'inspirer de l'exemple du chapitre, mais pas le recopier : chaque ligne doit décrire ton dépôt et être une ligne qu'un agent pourrait enfreindre. Si une ligne devient une longue explication, remplace-la par un pointeur vers `docs/` plutôt que de gonfler le fichier.

Le fichier ne doit contenir ni secret, ni donnée personnelle, ni montant recopié depuis un `.feature` : les montants ont déjà leur source unique dans `features/*.feature`.

### 2. Valide en conditions réelles - 15 min

Ouvre une session d'IA **fraîche** sur le dépôt : aucune conversation reprenant le cours, aucun historique, aucune explication orale. Colle **uniquement** l'une de ces deux tâches :

- **T1** - écris `joursOuvresEntre(debut, fin)` dans `src/domaine/penalite.ts` (jours ouvrés lundi-vendredi, **bornes exclues**) et son test.
- **T2** - répare `eurosVersCents` (le bug `Math.floor` du chapitre 01) et écris le test chiffré qui l'attrape : `eurosVersCents(19.99)` doit rendre `1999`.

Choisis T1 si ta copie ne contient pas encore `eurosVersCents` : ne crée pas un prérequis différent juste pour pouvoir jouer T2.

**Critère de réussite : l'agent y arrive sans aide humaine.** N'oriente pas sa réponse et ne complète pas le fichier pendant la session. Chaque intervention est une information sur ce qui manque dans `AGENTS.md`, pas une faute à cacher.

Note chaque dérapage : mauvaise commande, dépendance ajoutée, fichier hors périmètre, montant inventé, `any`, ou « c'est fini » sans lancer les portes. Note aussi ce qui s'est bien passé : une règle utile doit être conservée autant qu'une règle manquante doit être écrite.

Après la session, contrôle les faits plutôt que sa déclaration :

```bash
npm run check
npx gitleaks detect
git status --short
```

N'exécute `npm run check` que si ce script existe dans ta copie ; sinon lance les portes réellement déclarées. Le `git status` sert à repérer les fichiers touchés hors du périmètre demandé.

### 3. Itère, puis rejoue la même tâche

Choisis un dérapage observé et corrige le fichier avec un seul geste lisible : une ligne ajoutée, une ligne coupée ou une ligne reformulée en interdit. Le lien doit être direct : par exemple, une dépendance ajoutée appelle une règle sur les dépendances, pas un paragraphe général sur la qualité.

Ouvre ensuite **une autre session fraîche** et rejoue exactement la même tâche, sans explication supplémentaire. Compare les deux traces : la ligne écrite a-t-elle supprimé le dérapage, n'a-t-elle rien changé, ou a-t-elle rendu une autre consigne moins visible ?

Prépare pour le débrief trois listes : les lignes qui ont sauvé la session, celles qui n'ont rien changé et celles que tu peux couper.

## Avant de rendre

- [ ] Mon fichier tient sur une page ; sinon j'ai coupé ou pointé vers `docs/`.
- [ ] Il a les 5 rubriques : commandes, conventions, arborescence commentée, interdits, définition de « fini ».
- [ ] Chaque commande citée existe réellement dans ma copie de travail.
- [ ] Il ne contient ni secret, ni donnée personnelle, ni montant recopié depuis un `.feature`.
- [ ] J'ai lancé une session fraîche sur une tâche réelle, sans intervenir.
- [ ] J'ai rejoué la même tâche dans une seconde session fraîche après une modification ciblée.
- [ ] Je sais dire quelle ligne exacte a évité quel dérapage, ou j'ai constaté qu'aucune ne l'avait évité et j'ai itéré.

## Ce que tu en retires

Un `AGENTS.md` n'est pas validé parce qu'il est bien rédigé, mais parce qu'une session fraîche respecte mieux le dépôt grâce à lui. Sa qualité se mesure dans la trace laissée par l'agent, puis dans la ligne que tu simplifies ou corriges.
