# TD-02 - Écrire la spec que la machine vérifiera

**Chapitre 02 - Spec-first : Gherkin comme interface avec l'IA**  
**Quatre étapes, 50 minutes : découverte 15, correction 10, cours 15, application 10.**

## Pourquoi cet exercice

Une demande de client laisse des choix ouverts qu'une IA comblera sans te prévenir. Tu vas faire émerger les règles implicites, puis les transformer en scénarios exécutables qui donnent à la machine un vrai critère d'arrêt.

## Ce que tu sauras faire à la fin

- Transformer une demande de client en une liste d'étapes qu'un ordinateur pourrait exécuter, sans te relancer.
- Nommer les trois parties d'une vérification : **Given / When / Then**, et expliquer pourquoi cette forme.
- Écrire un scénario où l'IA ne peut pas tricher : chiffres concrets, résultat explicite et au moins un cas négatif.
- Reconnaître une phrase qui admet deux lectures défendables et trancher par un scénario plutôt que par un avis.

## Ce qu'il te faut

- Une feuille ou un fichier par binôme pour la découverte, puis un travail individuel pour l'application.
- Le [chapitre 02](../../02-spec-gherkin.md), à garder fermé pendant la première étape et à ouvrir pour la correction et le cours.
- Les deux contrats reproduits dans ce README : aucun autre document n'est nécessaire pour rédiger les scénarios.
- Facultatif, pour voir les contrats s'exécuter : Node 24 et npm, puis le dossier [`exemples/comptoir-pret`](../../exemples/comptoir-pret/README.md).

Le comptoir existe en code dans des fichiers réels du dépôt :

- `exemples/comptoir-pret/features/retards.feature` : la pénalité de retard ;
- `exemples/comptoir-pret/features/caution.feature` : la caution de 30 € ;
- `exemples/comptoir-pret/step_definitions/comptoir.ts` : la traduction des phrases en appels de code ;
- `exemples/comptoir-pret/src/penalite.ts` : le calcul volontairement laissé à écrire.

Depuis `exemples/comptoir-pret`, `npm install` puis `npm test` lancent les scénarios. Le premier résultat est rouge : ce rouge initial montre que la spec parle avant le code, ce n'est pas un problème de mise en place.

## Ce que tu fais, étape par étape

### 1. Découverte - 15 min, en binômes, sans ouvrir le chapitre

Un **comptoir de prêt municipal** prête des vélos et du matériel. Le responsable envoie sa règle de retard en trois phrases :

> « Quand quelqu'un rend un vélo en retard, il doit payer une pénalité. Mais le week-end, ça ne compte pas. Et on ne veut pas que ça explose. »

**À faire.** Écrivez la liste des étapes qu'un ordinateur pourrait exécuter, sans vous relancer, pour vérifier ce comportement. Assez précises pour les confier à une machine - et à quelqu'un que vous ne verrez jamais.

**Les règles du jeu.**

- En binômes, une seule feuille ou un seul fichier par binôme.
- **Sans ouvrir le chapitre**, sans IA : c'est votre liste à vous, dans vos mots.
- Ne cherchez pas la forme juste, cherchez l'exhaustivité : ce qui doit être vrai au départ, ce qui déclenche, ce qui doit être vrai à la fin.

**Comment t'y prendre.** Pour chaque ligne, demande-toi ce que la machine connaît au départ, ce qu'elle fait ensuite et ce qu'elle doit pouvoir comparer à la fin. Note séparément chaque mot flou avec la question qu'il pose : un flou est une décision que personne n'a encore prise.

### 2. Correction - 10 min, collectif ou en autonomie

En salle, on projette, on compare et on nomme. Sans projection, ouvre maintenant le chapitre 02 et fais la même comparaison avec ta liste.

Repère les trois sortes de lignes que tu viens déjà d'écrire :

- **Given** pose la situation de départ : qui, quoi, à quelle date ;
- **When** déclenche l'événement à vérifier ;
- **Then** décrit le résultat qui doit être vrai après.

Ce découpage n'est pas une syntaxe à réciter : il empêche de mélanger les données, l'action et le critère de réussite. Les décisions notées « pour trancher » font partie du contrat, pas d'une annexe.

Vérifie notamment que ta liste interroge le sens de « en retard », le montant de « une pénalité », les jours visés par « le week-end ne compte pas » et le maximum caché derrière « on ne veut pas que ça explose ».

### 3. Cours - 15 min

Lis le [chapitre 02](../../02-spec-gherkin.md) en t'arrêtant sur les éléments qui feront passer ta liste à un fichier exécutable :

- le contrat chiffré du comptoir et un premier `feature` complet ;
- `Feature`, `Scenario`, `Background`, `And` et les tags ;
- `Scenario Outline` et ses `Examples`, pour faire varier les données sans dupliquer le scénario ;
- la chaîne qui relie les phrases aux *step definitions*, puis à `@cucumber/cucumber`.

Pour chaque notion, retrouve l'endroit de ta propre liste où elle s'applique. C'est ce va-et-vient qui transforme la syntaxe en outil, plutôt qu'en vocabulaire isolé.

### 4. Application - 10 min, seul

Second contrat du même comptoir, à transformer en scénarios.

> **Contrat f2 - prêt de matériel avec caution.**
> - Un matériel est prêté contre une **caution de 30 €** ; rendu à l'heure, la caution est rendue.
> - En cas de retard, la pénalité - même règle que le premier contrat : **1,50 € par jour ouvré**, week-end non compté, **plafond 15 €** - est retenue sur la caution.
> - La caution **n'est rendue qu'une fois la pénalité réglée**.

**À écrire.**

1. Un **Scenario Outline chiffré** : le montant retenu selon les jours de retard ouvré, avec au moins 0, 1, 4 jours et un cas qui touche le plafond.
2. Un **scénario négatif** : retard non réglé, donc caution non rendue.
3. Le **cas limite** : matériel dû le vendredi 2026-11-06, rendu le lundi 2026-11-09 - seul le week-end s'est écoulé.

**Comment calculer sans inventer.** Pour chaque ligne de l'`Outline`, applique d'abord 1,50 € par jour ouvré, puis le plafond de 15 €. Déduis la retenue de la caution de 30 € et écris aussi le montant restitué. Pour le cas limite, énumère les jours compris entre les deux dates avant de compter les jours ouvrés : c'est ce calcul qui verrouille l'interprétation du week-end.

## Avant de rendre

### Découverte

- [ ] Ma liste se lit sans avoir à me reposer une question.
- [ ] J'ai noté, à côté, les décisions que j'ai prises « pour trancher » et que le client devrait confirmer.
- [ ] Je pourrais confier cette liste à quelqu'un que je ne vois jamais.

### Application

- [ ] Mon Outline a des montants calculés depuis le contrat, pas inventés.
- [ ] J'ai au moins un scénario négatif, c'est-à-dire un « ne doit pas ».
- [ ] Mon cas limite week-end dit explicitement combien de jours sont comptés.
- [ ] Chaque scénario distingue clairement Given, When et Then.

### Auto-évaluation

Une case cochée veut dire « je saurais le refaire seul, sur un autre cas ».

- [ ] Je sais dire ce qui manque à une phrase de client pour qu'un ordinateur puisse l'exécuter.
- [ ] Je sais nommer les trois parties d'un scénario et dire à quoi chacune sert.
- [ ] Je sais écrire un scénario dont les chiffres viennent du contrat et non de mon imagination.
- [ ] Je sais repérer une phrase qui admet deux lectures et écrire le scénario qui tranche.
- [ ] Je sais pourquoi un scénario négatif est obligatoire.

Si une case reste vide, relis la section correspondante du [chapitre 02](../../02-spec-gherkin.md) avant la suite du parcours.

## Ce que tu en retires

Une spec utile ne laisse pas la machine choisir le sens, le montant ou le moment où elle a fini. Les scénarios que tu viens d'écrire deviendront au chapitre 03 des portes exécutées à chaque modification.
