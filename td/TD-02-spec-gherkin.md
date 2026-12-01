[← Chapitre précédent](../01-modele-mental.md) · [Sommaire](../Readme.md) · [Chapitre suivant →](../03-portes-de-qualite.md)

# TD 02 - Écrire la spec que la machine vérifiera

> **Chapitre 02, en salle.** Quatre étapes, 50 minutes en tout : découverte 15, correction 10, cours 15, application 10.
>
> Ce fichier porte **tout ce qu'il y a à faire**. Les diapositives ne servent qu'à la correction : on y reprend votre travail, étape par étape, et c'est là que les mots arrivent.

## Ce que vous saurez faire à la fin

- Transformer une demande de client en une liste d'étapes qu'un ordinateur pourrait exécuter, sans vous relancer ;
- nommer ce que vous avez écrit : **Given / When / Then**, et savoir pourquoi cette forme-là ;
- écrire un scénario où l'IA ne peut pas tricher : chiffres concrets, résultat explicite, et au moins un cas négatif ;
- reconnaître le moment où une phrase de client contient **deux lectures** défendables, et trancher par un scénario plutôt que par un avis.

## Le contexte des deux exercices

Un **comptoir de prêt municipal** prête des vélos et du matériel. Le responsable vous envoie sa règle de retard en trois phrases, sans avoir rien décidé de précis. Tout le TD se fait sur ce comptoir, et vous n'avez besoin d'aucun autre document.

Le comptoir existe aussi en code : le dossier [`exemples/comptoir-pret`](../exemples/comptoir-pret/README.md) porte les deux contrats en `.feature`, leurs *step definitions*, et le calcul laissé à écrire. `npm install` puis `npm test` : on voit rouge avant de voir vert.

---

## Étape 1 - Découverte (15 min, en binômes, sans ouvrir le chapitre)

La demande, telle qu'elle est arrivée :

> « Quand quelqu'un rend un vélo en retard, il doit payer une pénalité. Mais le week-end, ça ne compte pas. Et on ne veut pas que ça explose. »

**À faire.** Écrivez la liste des étapes qu'un ordinateur pourrait exécuter, sans vous relancer, pour vérifier ce comportement. Assez précises pour les confier à une machine - et à quelqu'un que vous ne verrez jamais.

**Les règles du jeu.**

- En binômes, une seule feuille (ou un seul fichier) par binôme.
- **Sans ouvrir le chapitre**, sans IA : c'est votre liste à vous, dans vos mots.
- Ne cherchez pas la forme juste, cherchez l'exhaustivité : ce qui doit être vrai au départ, ce qui déclenche, ce qui doit être vrai à la fin.

**Le réflexe à avoir.** Un mot qui peut vouloir dire deux choses est un flou, et un flou est une décision que personne n'a encore prise. Notez chaque flou avec la question qu'il pose. Vous en trouverez plus que vous ne croyez.

**Avant de rendre, cochez :**

- [ ] Ma liste se lit sans avoir à me reposer une question.
- [ ] J'ai noté, à côté, les décisions que j'ai prises « pour trancher » (et que le client devrait confirmer).
- [ ] Je pourrais confier cette liste à quelqu'un que je ne vois jamais.

---

## Étape 2 - Correction (10 min, collectif)

On projette, on compare, on nomme. Vous n'avez rien à écrire : vos listes se ressemblent, et c'est leur forme qui va être nommée.

Ce que vous devez repérer dans la correction :

- les **trois sortes de lignes** que contient toute vérification, et le mot que Gherkin leur donne ;
- ce que deviennent les décisions que vous avez notées « pour trancher » : elles sont le contrat, pas une annexe.

---

## Étape 3 - Le cours (15 min)

Le cours proprement dit, projeté : le contrat chiffré du comptoir, un premier `feature` complet, les mots du fichier (`Feature`, `Scenario`, `Background`, `And`, tags), le `Scenario Outline` et ses `Examples`, puis la chaîne jusqu'à l'exécution par `@cucumber/cucumber`.

À lire ensuite, au calme : [chapitre 02](../02-spec-gherkin.md).

---

## Étape 4 - Application (10 min, seul)

Second contrat du même comptoir, à transformer en scénarios.

> **Contrat (f2 - prêt de matériel avec caution).**
> - Un matériel est prêté contre une **caution de 30 €** ; rendu à l'heure, la caution est rendue.
> - En cas de retard, la pénalité (même règle que le premier contrat : **1,50 € par jour ouvré**, week-end non compté, **plafond 15 €**) est retenue sur la caution.
> - La caution **n'est rendue qu'une fois la pénalité réglée**.

**À écrire.**

1. Un **Scenario Outline chiffré** : le montant retenu selon les jours de retard ouvré, avec au moins 0, 1, 4 jours et un cas qui touche le plafond.
2. Un **scénario négatif** : retard non réglé, donc caution non rendue.
3. Le **cas limite** : matériel dû le vendredi 2026-11-06, rendu le lundi 2026-11-09 - seul le week-end s'est écoulé.

**Avant de rendre, cochez :**

- [ ] Mon Outline a des montants calculés depuis le contrat, pas inventés.
- [ ] J'ai au moins un scénario négatif (un « ne doit pas »).
- [ ] Mon cas limite week-end dit explicitement combien de jours sont comptés.

---

## Auto-évaluation

À remplir à la fin du TD, sans aide. Une case cochée veut dire « je saurais le refaire seul, sur un autre cas ».

- [ ] Je sais dire ce qui manque à une phrase de client pour qu'un ordinateur puisse l'exécuter.
- [ ] Je sais nommer les trois parties d'un scénario et dire à quoi chacune sert.
- [ ] Je sais écrire un scénario dont les chiffres viennent du contrat et non de mon imagination.
- [ ] Je sais repérer une phrase qui admet deux lectures, et écrire le scénario qui tranche.
- [ ] Je sais pourquoi un scénario négatif est obligatoire.

Si une case reste vide, la section correspondante est dans le [chapitre 02](../02-spec-gherkin.md) : relisez-la avant la suite du parcours.

## Ce qui vient après

Le chapitre 03 prend ces scénarios et en fait des **portes** : les capteurs qui les exécutent à chaque modification, et l'atelier qui équipe le dépôt nu.
