# Syllabus : Comprendre et exploiter correctement l'IA

## 1. Fiche signalétique

| Élément | Valeur |
|---|---|
| Intitulé | Comprendre et exploiter correctement l'IA |
| Titre RNCP | RNCP40573, Expert en informatique et systèmes d'information |
| Bloc de compétences visé | Aucun bloc revendiqué |
| Durée | 1 jour, 7 heures |
| Modalité | Distanciel avec formateur |
| Outillage | 100 % gratuit |

## 2. Public visé

Apprenants du titre "Expert en informatique et systèmes d'information" (RNCP40573). Le cours est rattaché à ce titre en ancrage nominal, sans bloc de compétences revendiqué : il ne prépare pas à une certification RNCP.

## 3. Prérequis

- Git et GitHub ;
- un langage de programmation ; les laboratoires sont en JavaScript / TypeScript ;
- la ligne de commande ;
- des notions de tests unitaires et de SQL ;
- Node.js 24 au minimum ;
- opencode 1.19.5 installé ;
- aucun logiciel payant.

Les versions de Node.js et d'opencode sont vérifiées à l'ouverture de la journée.

## 4. Objectifs pédagogiques et contribution au référentiel RNCP

### Objectifs pédagogiques

À l'issue du cours, les participants sauront :

- situer les capacités et les limites d'un modèle génératif ;
- rédiger une spécification Gherkin comme contrat exécutable ;
- équiper un projet de capteurs de qualité ;
- ingénier le contexte d'un projet pour l'IA ;
- concevoir une CI qui auto-boucle l'IA avec des garde-fous ;
- construire et optimiser des prompts de développement ;
- conduire l'IA sur les étapes du métier en gardant la main ;
- évaluer de façon critique la production d'une IA : qualité des tests, sécurité, confidentialité, licences ;
- situer le cadre AI Act / RGPD / licences appliqué à leur pratique.

### Contribution au référentiel RNCP

Le cours est rattaché au titre RNCP40573 sans revendiquer de bloc de compétences. Il travaille néanmoins les compétences suivantes :

| Bloc | Compétence travaillée |
|---|---|
| BC02, Piloter des projets informatiques | Développer et intégrer des stratégies de mitigation des risques en identifiant et évaluant les menaces potentielles. |
| BC03, Concevoir et développer une application informatique | Développer des applications métiers en appliquant des pratiques de sécurité rigoureuses. |
| BC03, Concevoir et développer une application informatique | Rédiger les scénarios de tests et les exécuter pour garantir la qualité de l'application. |
| BC03, Concevoir et développer une application informatique | Concevoir et réaliser un suivi de la qualité de l'application et de son exécution, par un cycle automatisé. |
| BC06 (option), Concevoir et déployer des infrastructures DevOps automatisées | Concevoir et implémenter des pipelines CI/CD garantissant la qualité et la sécurité du code. |

Cette liste documente ce que le cours fait travailler ; elle ne vaut pas revendication d'un bloc.

## 5. Programme minuté

La journée se déroule de 09:00 à 17:00, en distanciel avec formateur. Les durées sont des repères ; les pauses et la méridienne sont comprises dans le déroulé.

| Horaire | Séquence | Durée | Contenu |
|---|---|---|---|
| 09:00-09:10 | Ouverture | 10 min | Thèse du cours, débrief du positionnement, présentation de la journée |
| 09:10-09:35 | Chapitre 01, modèle mental et EX-01 | 25 min | Capacités et limites du LLM, hallucinations, fenêtre de contexte ; classement de cinq productions d'IA |
| 09:35-10:25 | Chapitre 02, spec-first et Gherkin (TD) | 50 min | Découverte 15, correction 10, cours 15, application 10 ; la demande floue devient un contrat exécutable |
| 10:25-10:35 | Pause | 10 min | |
| 10:35-11:00 | Chapitre 03, portes de qualité et EX-02 | 25 min | Capteurs de qualité ; EX-02 : rendre un échec comestible |
| 11:00-11:40 | EX-03, équiper le dépôt nu | 40 min | Atelier intégrateur : monter le panneau de capteurs à la main (A1 20, A2 20) |
| 11:40-11:50 | Reprise | 10 min | Débrief d'EX-03 : ce qui a cassé, ce qui a marché |
| 11:50-12:00 | Pause | 10 min | |
| 12:00-13:00 | Méridienne | 60 min | |
| 13:00-13:40 | Chapitre 04, ingénierie du contexte et EX-04 | 40 min | `AGENTS.md` et fichiers d'instructions ; cours 15, écriture et test en session fraîche 25 |
| 13:40-14:10 | Chapitre 05, la boucle CI et démo guidée | 30 min | Cours 15 ; bug, rouge, log, vert 15, avec 3 min de test miroir |
| 14:10-14:35 | EX-05, casser la boucle | 25 min | Bug vicieux, puis spec rendue ambiguë ; ce que la CI attrape et ce qu'elle ne voit pas |
| 14:35-14:45 | Pause | 10 min | |
| 14:45-15:05 | Chapitre 06, prompt engineering | 20 min | Structure d'une demande, anti-patterns, prompt vs spec |
| 15:05-15:20 | Chapitre 07, agents et leur laisse | 15 min | Modes, mode plan, modèle de menace (injection indirecte, MCP), laisse et deny list |
| 15:20-15:45 | Chapitre 08, conception, tests et documentation | 25 min | Options et ADR, MCD, test miroir, documentation vérifiée |
| 15:45-15:55 | Pause | 10 min | |
| 15:55-16:15 | Chapitre 09, réglementation IA | 20 min | AI Act, RGPD, licences, responsabilité |
| 16:15-16:35 | QCM sommatif | 20 min | 20 questions, sans IA, sur Moodle |
| 16:35-16:40 | Clôture | 5 min | Présentation du TP-01, facultatif et non noté |
| 16:40-17:00 | Marge | 20 min | Absorbe les finissants tardifs ; fin à 17:00 |

## 6. Méthodes pédagogiques

- Distanciel avec formateur, en binômes pour les exercices.
- Alternance d'apports courts, de TD, d'exercices et de démonstrations guidées.
- TD du chapitre 02 en quatre étapes : découverte sans la partie cours, correction collective, cours, application individuelle.
- Atelier intégrateur EX-03 : équiper un dépôt nu à la main.
- EX-05 : casser la boucle exprès pour voir ce que la CI attrape et ce qu'elle ne voit pas.
- Tous les chapitres sont travaillés en salle, le jour même ; aucun chapitre n'est supposé lu d'avance.
- Un questionnaire de positionnement est envoyé avant la journée pour calibrer le rythme et composer les binômes.
- QCM sommatif final sans IA ; aucun exercice n'est noté.

## 7. Moyens

- Un poste par participant avec Git, Node.js 24 au minimum et opencode 1.19.5.
- Le dépôt de travail "Comptoir de prêt" et son dépôt nu pour EX-03.
- Outillage 100 % gratuit : Vitest, `@cucumber/cucumber`, ESLint, Prettier, `tsc`, gitleaks, `npm audit`, Semgrep, husky, lint-staged, GitHub Actions.
- Moodle pour les QCM formatifs et le QCM sommatif.
- Supports : chapitres Markdown du dépôt public, PDF assemblé, glossaire.
- Un formateur en distanciel.

## 8. Modalités d'évaluation

| Instrument | Moment | IA | Statut |
|---|---|---|---|
| Positionnement, 8 questions | Avant la journée, débriefé à l'ouverture | Non applicable | Non noté, diagnostique |
| Formatifs, un QCM par chapitre, 5 à 7 questions | En marge de la journée et après elle | Avec IA | Non noté |
| Sommatif, 20 questions, 20 min | Fin de journée, sur Moodle | Sans IA | La note du cours, sur 20 |
| TP-01, extension facultative | Hors du temps de cours | Avec IA | Non noté, auto-évaluation |

- La note du cours est celle du QCM sommatif : 20 questions à choix unique, un point par question, sur 20.
- Aucun exercice n'est noté. Les exercices servent à apprendre et à se tromper sans coût.
- Le TP-01 est facultatif et non noté ; sa grille sur 100 sert à l'auto-évaluation.
- En cas de QCM manqué (absence, panne), une session de rattrapage sur la même structure d'épreuve et le même barème est organisée à une date fixée par le formateur.

## 9. Accessibilité

Le cours se déroule à distance avec formateur, ce qui évite un déplacement. Les supports sont publiés en Markdown dans le dépôt du cours et assemblés en PDF ; le glossaire est fourni. Le QCM sommatif se passe sur Moodle.

## 10. Ressources

- [Sommaire du cours](Readme.md)
- [Chapitre 01, modèle mental](01-modele-mental.md)
- [Chapitre 02, spec-first et Gherkin](02-spec-gherkin.md)
- [Chapitre 03, portes de qualité](03-portes-de-qualite.md)
- [Chapitre 04, ingénierie du contexte](04-contexte-projet.md)
- [Chapitre 05, la boucle CI](05-boucle-ci.md)
- [Chapitre 06, prompt engineering](06-prompt-engineering-dev.md)
- [Chapitre 07, agents et leur laisse](07-agents-et-leur-laisse.md)
- [Chapitre 08, conception, tests et documentation](08-conception-tests-doc.md)
- [Chapitre 09, réglementation IA](09-reglementation-ia.md)
- [Glossaire et ressources](A-Glossaire-et-ressources.md)
- [TP-01 "Le comptoir de prêt"](tp/TP-01-enonce.md)
- QCM formatifs sur Moodle, avec leurs réponses.
- Dépôt public du cours : <https://github.com/DiginamicAcademy/cours-comprendre-exploiter-ia>
- [Fiche France Compétences RNCP40573](https://www.francecompetences.fr/recherche/rncp/40573/)
- Textes abordés au chapitre 09 : AI Act (règlement (UE) 2024/1689), RGPD, licences et droit d'auteur.

## 11. Mise à jour

- Dernière mise à jour : 2026-12-04.
- Version du cours : v1.0.9.
- Référentiel RNCP consulté le 2026-12-04 : [fiche RNCP40573](https://www.francecompetences.fr/recherche/rncp/40573/).
