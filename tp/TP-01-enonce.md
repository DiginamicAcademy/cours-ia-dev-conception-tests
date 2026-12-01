# TP-01 — Le comptoir de prêt (énoncé)

> **Module d'extension, facultatif et non noté, hors du temps de cours.** Il est présenté en fin de journée à ceux qui veulent aller plus loin. Rien dans la journée n'en dépend, et il ne modifie aucune note : la seule note du cours est le QCM de fin de journée.

## Ce que c'est, en une phrase

Un **projet intégrateur** au sens strict : tout le cours, un seul contexte, de bout en bout, un livrable. Vous jouez le rôle de celle ou celui qui **manage un junior d'une énergie infinie et d'une mémoire de poisson rouge** — sauf qu'ici le junior, c'est l'IA, et que tout ce que le cours a posé (la spec, les portes, l'établi, la boucle, la laisse) devient vos outils de travail.

Ce n'est **pas** un exercice de plus. Un exercice travaille *une* notion. Ici, vous assemblez le tout sur un dépôt réel, et **la matière évaluée, c'est votre processus autant que votre code** : les traces que vous laissez sont le critère.

## D'où vous partez — le fil rouge des exercices

Ce dépôt, vous l'avez déjà monté brique par brique au fil de la journée :

| Exercice | Chapitre | La brique posée sur le Comptoir |
|---|---|---|
| **EX-03** | 03 | Les portes : Vitest, Cucumber, ESLint, Prettier, `tsc`, gitleaks, husky, CI à 4 jobs |
| **EX-04** | 04 | L'`AGENTS.md` — une page que l'IA lit et respecte |
| **EX-05** | 05 | La boucle qui mord : un bug d'arrondi rattrapé par un test chiffré |
| **EX-D** | 07 | La conduite d'un agent en mode plan, jusqu'au vert sur la f1 |

Le TP-01 n'est **pas** une reprise de ces exercices guidés. C'est le **même** Comptoir de prêt, mais **en autonomie**, de bout en bout, sur **votre** dépôt : vous repartez du Comptoir — le dépôt nu si vous n'avez pas fait les exercices, le vôtre déjà équipé sinon — et vous menez f1, f2 et f3 jusqu'au livrable, sans filet. Ce que les exercices vous ont fait faire un geste à la fois, le TP vous demande de l'enchaîner seul — c'est là que le cours devient votre façon de travailler.

## Le contexte

Un **service de prêt municipal** — vélos et matériel (casques, antivols, remorques) — tenu par un comptoir. On vous livre un dépôt **nu** : un service **Node / TypeScript + SQLite** qui démarre à peine, **aucune porte de qualité**, le contrat f1 déjà écrit au chapitre 02, un secret oublié là, et une **config de laisse d'agent** déjà fournie.

**Les données sont non nominatives par construction** : les emprunteurs sont des identifiants anonymes (`A-42`, `B-07`…). C'est la règle RGPD du chapitre 09 appliquée au sujet lui-même — et votre rappel permanent : **dans un prompt d'offre gratuite, jamais de donnée personnelle ni d'entreprise.**

Le responsable du comptoir vous a parlé. Voici, mot pour mot, ce qu'il a dit. **C'est volontairement flou** — c'est le point de départ, pas un défaut de l'énoncé.

## Le cahier des charges (la demande du client, telle quelle)

> **f1 — Les retards.** « Quand quelqu'un rend un vélo en retard, il doit payer une pénalité. Mais le week-end, ça ne compte pas. Et on ne veut pas que ça explose. »
>
> **f2 — Le matériel avec caution.** « Le matériel, c'est plus cher qu'un vélo. Quand on prête du matériel, on prend une caution de 30 €. Et si c'est rendu cassé, on en garde une partie. »
>
> **f3 — Les remises.** « Ajoute les remises, fais-le bien, et fais gaffe aux arrondis. » (Le comptoir veut **20 % de remise** pour ses adhérents de longue durée.)
>
> **Ce que « adhérent de longue durée » veut dire** *(ce point-là, le comptoir ne le laisse pas en suspens)* : **6 mois d'adhésion ininterrompus à la date du prêt, borne incluse.** La date de référence est celle du **prêt** — ni celle du retour, ni celle du calcul. `A-42`, inscrit depuis le 2026-05-16 : un prêt le 2026-11-16 ouvre le droit (jour exact des 6 mois), un prêt la veille, le 2026-11-15, ne l'ouvre pas. Recopiez la règle dans votre spec avec **les deux scénarios** — le seuil, et la veille du seuil.

Vous reconnaissez f1 : c'est **exactement** la phrase du chapitre 02, où vous aviez fixé le contrat ensemble. Vous reconnaissez f3 : c'est la demande vague du chapitre 06, celle qui fait planter l'arrondi.

**Votre premier travail n'est pas de coder — c'est de transformer ces trois phrases en spec sans ambiguïté.** Le cours l'a dit : l'IA ne lève jamais la main pour demander ce que vous vouliez dire ; elle choisit une interprétation en silence et code dessus. Chaque flou ci-dessous est une décision **que vous prenez et que vous écrivez**, pas une question que l'IA vous posera :

- **f1** — retard par rapport à quelle date ? le week-end de *quel* segment ? « que ça explose », c'est à partir de combien ? *(Vous avez déjà tranché au ch. 02 : 1,50 € par jour ouvré, les deux bornes exclues, plafond 15 € par prêt. Gardez-le — c'est votre contrat de référence.)*
- **f2** — « rendu cassé », ça se décide comment ? « une partie », selon quelle règle ? la caution est-elle rendue intégralement si tout est en état ?
- **f3** — « fais-le bien », ça veut dire quoi de vérifiable ? « gaffe aux arrondis » : arrondi classique, bancaire, à la centime ? Le prix de départ est en euros ou en centimes ?

> La leçon du chapitre 06 tient en une ligne : **le prompt est le détecteur de la spec qui manque.** Si vous n'arrivez pas à écrire une phrase que la CI peut vérifier, c'est que vous ne savez pas encore ce que vous voulez.

## Le dépôt nu (ce que vous recevez)

Vous clonez le dépôt de départ fourni par le formateur. À l'ouverture, il ressemble à ça :

```text
comptoir/
├─ package.json          # nu : pas de script "test", pas de lint, pas de couverture
├─ tsconfig.json         # TypeScript strict
├─ .gitignore            # sans .env — l'ajouter fait partie de la leçon EX-03
├─ src/
│  ├─ index.ts           # le service, démarre et affiche l'état du comptoir
│  ├─ domaine/monnaie.ts # eurosVersCents() — correcte en apparence
│  └─ repo/prets.ts      # l'accès SQLite, via node:sqlite, zéro dépendance
├─ db/
│  ├─ db.ts              # la connexion, PRAGMA foreign_keys = ON
│  └─ schema.sql         # 3 tables — couvre f1 seulement, à vous de l'étendre
├─ features/
│  └─ retards.feature    # le contrat f1 du chapitre 02, recopié tel quel
├─ opencode.jsonc        # la laisse d'agent du chapitre 07 (permissions, deny list)
└─ .env                  # un secret planqué — une porte doit le choper
```

Il n'y a **ni `features/`, ni tests, ni lint, ni CI** : c'est voulu. Vous allez équiper, spec-ifier, puis conduire. Le contrat f1, lui, est déjà là : sans lui, l'EX-03 ne pourrait pas produire le rouge qu'on vous demande d'observer. Les binômes qui ont fait EX-03 à EX-05 en salle partent de **leur** dépôt déjà équipé ; les autres repartent de cette archive et reprennent E2 à E5 chez eux, hors salle.

## Le ruban E0 → E6

Vous avancez sur ce ruban. Trois étapes (E2, E3, E4) ont été **vécues en direct** pendant la journée (les exercices EX-03 à EX-05) ; E5 se joue ici, hors salle : vous les reprenez ou les complétez. Trois autres (E0, E1, E6) sont **propres au module**.

| Étape | Ce que vous produisez | Statut |
|---|---|---|
| **E0** | Un **MCD** (Mermaid `erDiagram`) et une **maquette** générés par l'IA, **comparés à votre conception manuelle** ; vous listez les incohérences que l'IA a laissées passer. | module |
| **E1** | La **spec Gherkin complète** : 3 features (f1, f2, f3), au moins un `Scenario Outline` chiffré, au moins un scénario négatif, et le **cas limite week-end × semaine** de f1. | module (amorcée par le TD-02) |
| **E2** | **Équiper le dépôt** : Vitest + `@cucumber/cucumber`, ESLint + Prettier, `tsc --noEmit` strict, gitleaks, CI. | fait en direct (EX-03) |
| **E3** | Un **`AGENTS.md`** validé en conditions réelles : session IA fraîche, zéro connaissance du projet, tâche réelle, réussite sans aide humaine. | fait en direct (EX-04) |
| **E4** | **La boucle CI** : réparer un bug injecté et trancher une spec ambiguë, en boucle jusqu'au vert — ou jusqu'à votre borne. | fait en direct (EX-05) |
| **E5** | Générer `schema.sql` **depuis votre MCD corrigé**, puis implémenter **f1 en mode plan** (l'agent propose, vous validez, vous ne touchez pas au clavier). | se joue ici, hors salle, sur le MCD de référence (la conduite en mode plan du chapitre 07) |
| **E6** | **Le livrable** : implémenter **f2 et f3** par boucle jusqu'au vert CI, générer la documentation **puis la vérifier ligne à ligne**, et rédiger le **rapport d'usage**. | module — **rendu à J+15** |

Quelques repères concrets, pour que la boucle tourne :

```bash
npm ci                 # installer exactement les versions épinglées
npx vitest run         # les tests unitaires (remise, pénalité…)
npm run bdd        # la spec Gherkin exécutable
npx tsc --noEmit       # les types, en strict
gitleaks detect    # la porte qui débusque le secret du .env
```

**La règle d'or du chapitre 05 s'applique intégralement : ne jamais affaiblir un test pour passer au vert.** Si un test gêne, c'est soit le code qui est faux, soit la spec qui est fausse — jamais le test qu'il faut rogner.

## Ce qu'il faut rendre (et pourquoi ce sont les traces qui comptent)

Le livrable n'est pas « un dépôt qui compile ». C'est **la preuve que vous avez mené l'IA**, pas subi. À J+15, vous rendez :

1. **Le dépôt**, avec un **historique de commits lisible** (pas un commit unique « final » — on veut voir la progression).
2. **La spec Gherkin** (`features/`), couvrant les 3 fonctionnalités et le cas limite.
3. **Les logs CI de la boucle** : au moins une réparation automatique prouvée (le log qui montre rouge → vert).
4. **Les transcripts de session d'agent** (au moins E5 en mode plan, et E6).
5. **La documentation générée, puis vérifiée** : la doc, et la trace de votre relecture (ce que vous avez corrigé dedans).
6. **Le rapport d'usage**, une page (modèle ci-dessous).

> **Un livrable sans traces ne dit rien sur votre façon de travailler.** C'est délibéré : le cours enseigne que la valeur n'est pas dans le code tapé par l'IA mais dans le cadre que vous avez construit autour. La grille ci-dessous vous sert à vérifier ce cadre.

### Modèle de rapport d'usage (1 page)

```markdown
# Rapport d'usage — TP-01 — <prénom nom>

## Ce que l'IA a réellement apporté
- (2-3 puces, concrètes : tel bout de code, tel MCD, tel gain de temps chiffré)

## Ce que j'ai repris, et pourquoi
- (au moins 2 reprises : l'erreur de l'IA, comment vous l'avez détectée — la porte, le capteur —, ce que vous avez fait)

## La boucle
- Combien d'itérations pour le vert ? Où ai-je failli céder (affaiblir un test) ?

## La laisse
- Qu'ai-je interdit à l'agent ? Une fois, a-t-il essayé de sortir du cadre ?

## Ce que je referais autrement
- (une phrase honnête)
```

## Auto-évaluation — à cocher avant de rendre

- [ ] Ma spec Gherkin couvre les 3 fonctionnalités, avec le cas limite week-end × semaine.
- [ ] Mes portes rougissent sur le bug témoin (la requête de frais qui compte les week-ends).
- [ ] Ma boucle s'auto-répare au moins une fois, et je le prouve par les logs CI.
- [ ] Aucun test n'a été affaibli pour passer au vert.
- [ ] Ma documentation générée a été vérifiée ligne à ligne.
- [ ] Mon rapport d'usage dit ce que l'IA a réellement apporté — et ce que j'ai repris.

## Comment vous auto-évaluer

Grille /100, à utiliser pour vous relire. **Elle ne donne lieu à aucune note** : elle sert à repérer ce qui vous manque, pas à vous classer.

| Critère | Points |
|---|---|
| Spec Gherkin (couverture, cas limite, scénarios négatifs) | /30 |
| Portes effectives (le bug témoin doit **rougir** la CI) | /20 |
| Conduite de boucle (logs, garde-fous, tests non affaiblis) | /30 |
| Rapport d'usage et vérification de la doc | /20 |

Aucun point n'est en jeu : la seule note du cours est le QCM de fin de journée. Si vous voulez un retour, envoyez votre dépôt et votre rapport au formateur.

## Pour un retour du formateur

Dépôt + rapport, sur le canal indiqué par le formateur (Moodle / dépôt privé), si vous souhaitez une relecture. Le détail de la grille et le corrigé (f2-f3, MCD de référence, dépôt « avec pièges ») vivent côté formateur.

---

*Bon courage. Le but n'est pas de faire faire le travail à l'IA - c'est de montrer que vous savez lui tenir la laisse.*
