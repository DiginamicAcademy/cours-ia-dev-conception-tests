<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/Logo-diginamic-color-blk.png">
    <img src="assets/Logo-diginamic-color.svg" alt="Diginamic Formation" width="358">
  </picture>
</p>

# Comprendre et exploiter correctement l'IA

> **Support en production.** Les neuf chapitres sont rédigés. Les durées ci-dessous sont des repères, pas des engagements à la minute.

**Une journée, le 2 décembre · distanciel avec formateur · outillage 100 % gratuit.** Cours hors référentiel RNCP, porté par la direction pour préparer les développeurs à la pratique assistée par IA, et conforme à l'obligation de « culture IA » de l'AI Act.

## L'idée qui tient tout le cours

> **Une IA qui code de mieux en mieux, mais qui ne se souvient de rien et ne connaît rien à votre projet. La vraie compétence, ce n'est pas le prompt magique : c'est de construire un environnement où elle travaille bien - spécifications explicites, capteurs de qualité, boucle automatique, garde-fous humains - dans un cadre légal qu'on connaît.**

La métaphore filée, reprise à chaque chapitre : **l'IA est un développeur junior d'une énergie infinie et d'une mémoire de poisson rouge.** On la manage avec les outils inventés pour les juniors : specs claires, tests, CI, revue, documentation lisible, et un contrat de responsabilité.

## Objectifs pédagogiques

À l'issue du cours, vous saurez : situer les capacités et limites d'un modèle génératif ; rédiger une spécification Gherkin comme contrat exécutable ; équiper un projet de capteurs de qualité ; ingénier le contexte d'un projet pour l'IA ; concevoir une CI qui auto-boucle l'IA avec des garde-fous ; construire et optimiser vos prompts de développement ; conduire l'IA sur toutes les étapes du métier en gardant la main ; évaluer de façon critique la production d'une IA (qualité des tests, sécurité, confidentialité, licences) ; situer le cadre AI Act / RGPD / licences appliqué à votre pratique.

## Prérequis

Git et GitHub ; un langage de programmation (les laboratoires sont en **JavaScript / TypeScript**) ; ligne de commande ; notions de tests unitaires et de SQL. Aucune licence payante n'est requise : la liste des outils gratuits est donnée à l'ouverture.

## Checklist pré-vol

- **Node 24 au minimum sur votre poste, obligatoire.** Le dépôt de travail s'appuie sur `node:sqlite`, qui n'existe pas avant la 24 : sous Node 20, rien ne démarre, et l'erreur est `TypeError [ERR_UNKNOWN_FILE_EXTENSION]: Unknown file extension ".ts"` - elle ne parle pas de Node, donc on vérifie **avant** la journée, pas pendant.
- **`opencode` 1.19.5 par poste** (`npm i -g opencode-ai`). D'autres canaux en distribuent une v2 dont les messages diffèrent, et la laisse d'agent du cours est écrite pour la 1.19.5.
- **Ces deux vérifications se tapent au générique de la journée**, en salle : `node --version` et `opencode --version`.

## La journée en grandes lignes

Quatre mouvements, un seul fil : le **Comptoir de prêt**, un petit service Node/TypeScript qu'on équipe, qu'on casse et qu'on répare ensemble.

1. **Comprendre la bête, et ce qu'elle rate.** Un questionnaire de positionnement pour calibrer la salle, puis le modèle mental : ce qu'un LLM sait faire, ce qu'il invente, pourquoi un test vert peut ne rien prouver. On y classe cinq productions d'IA, dont certaines sont fausses avec beaucoup d'assurance.
2. **Lui donner un contrat et des capteurs.** La demande floue du client devient une spec Gherkin exécutable, puis on monte les portes de qualité qui parlent le langage de l'IA : compilation, tests chiffrés, secrets, agrégat. C'est l'atelier intégrateur de la journée : on équipe un dépôt nu, à la main.
3. **Rendre le projet lisible, puis laisser la boucle travailler.** `AGENTS.md` et consorts pour qu'un agent frais sache où écrire et ce qui est interdit ; puis la CI qui rejoue l'échec comme prompt suivant, avec ses garde-fous. On casse la boucle exprès pour voir ce qu'elle attrape et ce qu'elle ne voit pas.
4. **Garder la main, et rester dans le cadre.** Prompts bien construits, agents et leur laisse, conception et tests où l'IA propose et où un capteur dispose, et le cadre AI Act / RGPD / licences appliqué à ce qu'on vient de faire toute la journée.

La journée se termine par **un QCM**, puis par la présentation d'un module d'extension facultatif pour ceux qui veulent refaire tout le parcours seuls.

> **Tous les chapitres se travaillent en salle, le jour même.** Le QCM de fin de journée porte sur ce qui a été vu et manipulé ensemble : rien n'est supposé lu d'avance.
>
> **Avant la journée :** un [auto-questionnaire de positionnement](00-positionnement.md) (non noté, cinq minutes) sert à composer les binômes et à calibrer le rythme de la journée.

L'ordre de la journée : **00** - **01** - **02** - **03** - **EX-03** - **04** - **05** - **06** - **07** - **08** - **09**, puis le QCM.

### D'abord - Construire un environnement où l'IA travaille bien

| # | Chapitre | Repère | Ce qu'on y fait |
|---|---|---|---|
| [01](01-modele-mental.md) | Modèle mental | 25 min | capacités/limites du LLM, fenêtre de contexte, hallucinations, « environnement > prompt » |
| [02](02-spec-gherkin.md) | Spec-first : Gherkin | 50 min | la demande floue devient un contrat exécutable ; le TD complet est dans le chapitre, en quatre étapes (15 - 10 - 15 - 10), avec sa correction |
| [03](03-portes-de-qualite.md) | Les portes de qualité | 25 min | les capteurs qui parlent le langage de l'IA, puis **EX-03** (40 min) : équiper le dépôt nu, l'atelier intégrateur de la journée |
| [04](04-contexte-projet.md) | Ingénierie du contexte | 40 min | AGENTS.md et consorts : rendre le projet lisible |

### Ensuite - La boucle : CI, agents, prompt, réglementation

| # | Chapitre | Repère | Ce qu'on y fait |
|---|---|---|---|
| [05](05-boucle-ci.md) | La CI qui autoboucle l'IA | 30 + 25 min | le log d'échec comme prompt suivant, les garde-fous ; puis on casse la boucle (EX-05) |
| [06](06-prompt-engineering-dev.md) | Prompt engineering pour le dev | 20 min | structure d'une demande, anti-patterns, prompt vs spec |
| [07](07-agents-et-leur-laisse.md) | Agents IA et leur laisse | 15 min | modes, mode plan, modèle de menace (injection, MCP), déclarer l'usage |
| [08](08-conception-tests-doc.md) | Conception, tests & documentation | 25 min | l'IA propose, l'humain ou un capteur dispose ; le test miroir |
| [09](09-reglementation-ia.md) | Réglementation IA | 20 min | AI Act, RGPD, licences, responsabilité |
| [A](A-Glossaire-et-ressources.md) | Glossaire et ressources | — | un glossaire par cours |

## Évaluation

**Un seul QCM, en fin de journée : 20 questions, 20 minutes, sans IA, sur Moodle. C'est la note du cours, pour tous.**

**Aucun exercice n'est noté.** Ils servent à apprendre et à se tromper sans coût : vous pouvez casser, recommencer, demander. Les « Vérifiez vos acquis » en fin de chapitre sont des QCM formatifs, non notés, avec réponses dépliables.

## Le module d'extension - TP-01 « Le comptoir de prêt »

Un projet intégrateur **facultatif et non noté**, hors du temps de cours : voir [tp/](tp/README.md). Le même Comptoir, mené seul de bout en bout sur votre propre machine, avec une grille d'auto-évaluation pour vous relire. Il est présenté en fin de journée à ceux qui veulent aller plus loin ; rien dans la journée n'en dépend.

## Organisation de ce dépôt

Chapitres à la racine (assemblés en PDF par le workflow), positionnement dans `00-positionnement.md`, structure de diapositives dans `slides.md` (une structure, pas un livrable : le support de cours est le PDF assemblé depuis les chapitres), visuels dans `assets/slides/`, environnements d'exercices dans `exercices/`, module d'extension dans `tp/`. La conception, les corrigés et le QCM de fin de journée (importable dans Moodle) vivent dans le dépôt privé [`cours-comprendre-exploiter-ia-Peda`](https://github.com/DiginamicAcademy/cours-comprendre-exploiter-ia-Peda).

## Les exercices, dans l'ordre de la journée

Chaque exercice est écrit dans son chapitre, avec sa correction dépliable juste après : c'est ce qui part dans le PDF du cours. Les dossiers `exercices/` ne contiennent que les environnements, le dépôt nu d'EX-03 et les fichiers d'EX-05.

Chaque exercice a son dossier, avec l'énoncé, le pourquoi, les étapes et la checklist. On n'a besoin d'aucune diapositive pour les faire : la projection sert à la correction.

Dans l'ordre où ils arrivent :

| Dossier | Exercice | Ce qu'on y construit |
|---|---|---|
| [EX-01](01-modele-mental.md) | Cinq productions d'IA à classer | l'œil qui repère une sortie fausse |
| [TD-02](02-spec-gherkin.md) | La spec du comptoir en Gherkin | une phrase floue devenue contrat |
| [EX-02](03-portes-de-qualite.md) | Un échec rendu comestible | un capteur qui dit la règle et les montants |
| [EX-03](03-portes-de-qualite.md) | Équiper le dépôt nu | le panneau de capteurs, monté à la main ; dépôt nu dans `exercices/EX-03/` |
| [EX-04](04-contexte-projet.md) | L'`AGENTS.md` du comptoir | vos règles données à l'agent |
| [EX-05](05-boucle-ci.md) | Casser la boucle | ce que la CI attrape, et ce qu'elle ne voit pas ; fichiers dans `exercices/EX-05/` |

Et deux exercices restés hors salle, non notés : [EX-06](06-prompt-engineering-dev.md) et [EX-08](08-conception-tests-doc.md).

Le comptoir des démonstrations, lui, vit dans [`exemples/comptoir-pret`](exemples/comptoir-pret/) : c'est le même fil, d'un autre côté - celui qu'on regarde tourner plutôt que celui qu'on construit.
