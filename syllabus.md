# Syllabus : Comprendre et exploiter correctement l'IA

## 1. Fiche signalétique

| Élément | Valeur |
|---|---|
| Intitulé | Comprendre et exploiter correctement l'IA |
| Titre RNCP | RNCP40573, Expert en informatique et systèmes d'information, niveau 7, délivré par 3W ACADEMY |
| Bloc de compétences visé | Aucun bloc revendiqué : le cours est rattaché au titre en ancrage nominal |
| Durée | 1 jour, 7 heures |
| Modalité | Présentiel, distanciel ou mixte ; le formateur ou la formatrice peut intervenir en présentiel ou à distance |
| Outillage | 100 % gratuit |

## 2. Public visé

Apprenants du titre "Expert en informatique et systèmes d'information" (RNCP40573). Le cours est rattaché à ce titre en ancrage nominal, sans bloc de compétences revendiqué : il ne prépare pas à une certification RNCP.

## 3. Prérequis

- Git et GitHub.
- Un langage de programmation ; les laboratoires sont en JavaScript / TypeScript.
- La ligne de commande.
- Des notions de tests unitaires et de SQL.
- Node.js 24 au minimum.
- opencode 1.19.5 installé.
- Aucun logiciel payant.

Les versions de Node.js et d'opencode sont vérifiées à l'ouverture de la journée.

## 4. Objectifs pédagogiques et contribution au référentiel RNCP

### Objectifs pédagogiques

À l'issue du cours, les participants sauront :

- O1. Situer les capacités et les limites d'un modèle génératif.
- O2. Rédiger une spécification Gherkin comme contrat exécutable.
- O3. Équiper un projet de capteurs de qualité.
- O4. Ingénier le contexte d'un projet pour l'IA.
- O5. Concevoir une CI qui auto-boucle l'IA avec des garde-fous.
- O6. Construire et optimiser des prompts de développement.
- O7. Conduire l'IA sur les étapes du métier en gardant la main.
- O8. Évaluer de façon critique la production d'une IA : qualité des tests, sécurité, confidentialité, licences.
- O9. Situer le cadre AI Act / RGPD / licences appliqué à leur pratique.

### Contribution au référentiel RNCP

Le cours est rattaché au titre RNCP40573 sans revendiquer de bloc de compétences. Il travaille néanmoins les compétences suivantes :

| Bloc | Compétence travaillée |
|---|---|
| BC02, Piloter des projets informatiques | Développer et intégrer des stratégies de mitigation des risques en identifiant et évaluant les menaces potentielles afin de gérer la sécurité du projet. |
| BC03, Concevoir et développer une application informatique | Développer des applications métiers en appliquant des pratiques de sécurité rigoureuses, afin de protéger les données et les systèmes. |
| BC03, Concevoir et développer une application informatique | Rédiger les scénarios de tests et les exécuter afin de détecter les erreurs et les corriger pour garantir la qualité de l'application. |
| BC03, Concevoir et développer une application informatique | Concevoir et réaliser un suivi de la qualité de l'application et de son exécution, par un cycle automatisé. |
| BC06 (option), Concevoir et déployer des infrastructures DevOps automatisées | Concevoir et implémenter des pipelines CI/CD afin d'optimiser le cycle de développement tout en garantissant la qualité et la sécurité du code. |

Cette liste documente ce que le cours fait travailler ; elle ne vaut pas revendication d'un bloc.

## 5. Programme minuté

La journée se déroule de 9h00 à 12h30 et de 13h30 à 17h00, avec une pause déjeuner de 12h30 à 13h30. Les durées sont des repères ; les pauses et les marges sont comprises dans le déroulé.

| Horaire | Séquence | Durée | Contenu |
|---|---|---|---|
| 9h00-9h10 | Ouverture | 10 min | Thèse du cours, débrief du positionnement, présentation de la journée. |
| 9h10-9h35 | Chapitre 01, modèle mental et EX-01 | 25 min | Capacités et limites du LLM, hallucinations, fenêtre de contexte ; classement de cinq productions d'IA. |
| 9h35-10h25 | Chapitre 02, spec-first et Gherkin (TD) | 50 min | Découverte 15, correction 10, cours 15, application 10 ; la demande floue devient un contrat exécutable. |
| 10h25-10h35 | Pause | 10 min | |
| 10h35-11h00 | Chapitre 03, portes de qualité et EX-02 | 25 min | Capteurs de qualité ; EX-02 : rendre un échec comestible. |
| 11h00-11h40 | EX-03, équiper le dépôt nu | 40 min | Atelier intégrateur : monter le panneau de capteurs à la main (A1 20, A2 20). |
| 11h40-11h50 | Reprise | 10 min | Débrief d'EX-03 : ce qui a cassé, ce qui a marché. |
| 11h50-12h00 | Pause | 10 min | |
| 12h00-12h30 | Marge | 30 min | Absorbe les décalages avant la pause déjeuner. |
| 12h30-13h30 | Pause déjeuner | 60 min | |
| 13h30-14h10 | Chapitre 04, ingénierie du contexte et EX-04 | 40 min | `AGENTS.md` et fichiers d'instructions ; cours 15, écriture et test en session fraîche 25. |
| 14h10-14h40 | Chapitre 05, la boucle CI et démo guidée | 30 min | Cours 15 ; bug, rouge, log, vert 15, avec 3 min de test miroir. |
| 14h40-15h05 | EX-05, casser la boucle | 25 min | Bug vicieux, puis spec rendue ambiguë ; ce que la CI attrape et ce qu'elle ne voit pas. |
| 15h05-15h15 | Pause | 10 min | |
| 15h15-15h35 | Chapitre 06, prompt engineering | 20 min | Structure d'une demande, anti-patterns, prompt contre spec. |
| 15h35-15h50 | Chapitre 07, agents et leur laisse | 15 min | Modes, mode plan, modèle de menace (injection indirecte, MCP), laisse et deny list. |
| 15h50-16h15 | Chapitre 08, conception, tests et documentation | 25 min | Options et ADR, MCD, test miroir, documentation vérifiée. |
| 16h15-16h35 | Chapitre 09, réglementation IA | 20 min | AI Act, RGPD, licences, responsabilité. |
| 16h35-16h40 | Annonce du TP-01 | 5 min | Présentation de l'extension facultative et non notée. |
| 16h40-17h00 | QCM sommatif | 20 min | 20 questions, sans IA, sur l'outil d'évaluation en ligne. |

## 6. Méthodes pédagogiques

- La formation peut se dérouler en présentiel, en distanciel ou en mode mixte ; le formateur ou la formatrice peut intervenir en présentiel ou à distance.
- Alternance d'apports courts, de TD, d'exercices et de démonstrations guidées, en binômes pour les exercices.
- Le TD du chapitre 02 se déroule en quatre étapes : découverte sans la partie cours, correction collective, cours, application individuelle.
- L'atelier intégrateur EX-03 consiste à équiper un dépôt nu à la main.
- EX-05 casse la boucle exprès pour montrer ce que la CI attrape et ce qu'elle ne voit pas.
- Tous les chapitres sont travaillés en salle, le jour même ; aucun chapitre n'est supposé lu d'avance.
- Un questionnaire de positionnement est envoyé avant la journée pour calibrer le rythme et composer les binômes.
- Le QCM sommatif final se passe sans IA ; aucun exercice n'est noté.

## 7. Moyens

- Un poste par participant avec Git, Node.js 24 au minimum et opencode 1.19.5.
- Le dépôt de travail "Comptoir de prêt" et son dépôt nu pour EX-03.
- Outillage 100 % gratuit : Vitest, @cucumber/cucumber, ESLint, Prettier, tsc, gitleaks, npm audit, Semgrep, husky, lint-staged, GitHub Actions.
- Un outil d'évaluation en ligne / LMS pour les QCM formatifs et le QCM sommatif.
- Supports : chapitres Markdown du dépôt public, PDF assemblé, glossaire.
- Un formateur ou une formatrice, en présentiel ou à distance ; la formation peut se dérouler en présentiel, en distanciel ou en mode mixte.

## 8. Modalités d'évaluation

| Instrument | Moment | IA | Statut |
|---|---|---|---|
| Positionnement, 8 questions | Avant la journée, débriefé à l'ouverture | Non applicable | Non noté, diagnostique |
| Formatifs, un QCM par chapitre, 5 à 7 questions | En marge de la journée et après elle | Avec IA | Non noté |
| Sommatif, 20 questions, 20 min | Fin de journée, sur l'outil d'évaluation en ligne | Sans IA | La note du cours, sur 20 |
| TP-01, extension facultative | Hors du temps de cours | Avec IA | Non noté, auto-évaluation |

- La note du cours est celle du QCM sommatif : 20 questions à choix unique, un point par question, sur 20.
- Aucun exercice n'est noté. Les exercices servent à apprendre et à se tromper sans coût.
- Le TP-01 est facultatif et non noté ; sa grille sur 100 sert à l'auto-évaluation.
- En cas de QCM manqué (absence, panne), une session de rattrapage sur la même structure d'épreuve et le même barème est organisée à une date fixée par le formateur ou la formatrice.

## 9. Accessibilité

La formation peut se dérouler en présentiel, en distanciel ou en mode mixte, et le formateur ou la formatrice peut intervenir en présentiel ou à distance. Le distanciel évite un déplacement. Les supports sont publiés en Markdown et assemblés en PDF ; un glossaire est fourni. Le QCM sommatif se passe sur un outil d'évaluation en ligne / LMS.

## 10. Ressources

- **Chapitre 01, L'IA dans la chaîne de développement : modèle mental.** Résumé : il distingue les trois familles d'outils d'IA, ce qu'un LLM fait bien et mal, la fenêtre de contexte et les hallucinations, puis fait classer cinq productions d'IA dans EX-01. Portée : il fonde O1 et prépare O3, O5 et O8 en installant le réflexe de vérification par un capteur.
- **Chapitre 02, Spec-first : Gherkin comme interface avec l'IA.** Résumé : le TD en quatre étapes transforme une demande floue en scénarios Gherkin exécutables, avec chiffres, cas négatif et step definitions. Portée : il porte O2 et fournit à O5 le critère d'arrêt de la boucle, ainsi qu'à O6 la frontière entre prompt et spec.
- **Chapitre 03, Les portes de qualité : les capteurs de l'IA.** Résumé : il définit la porte de qualité comme un capteur exécutable doublé d'un message d'échec lisible, passe en revue sept capteurs JavaScript / TypeScript et fait écrire un échec utile dans EX-02. Portée : il porte O3, nourrit O5 par les messages d'échec et O8 par la distinction entre vert crédible et vert décoratif.
- **Chapitre 04, Ingénierie du contexte : rendre le projet lisible par l'IA.** Résumé : il explique comment écrire un `AGENTS.md` d'une page, alléger le contexte et exclure secrets et données personnelles, puis fait écrire et tester le fichier en session fraîche dans EX-04. Portée : il porte O4 et sert O7 en donnant à l'agent un cadre lisible et des interdits vérifiables.
- **Chapitre 05, La CI qui autoboucle l'IA.** Résumé : il montre comment la CI devient le capteur de la boucle de correction, comment structurer un pipeline IA-ready, borner les itérations et repérer un faux vert, avec une démo guidée et EX-05. Portée : il porte O5, mobilise O3 et O8, et prépare O7 par la conduite d'un agent jusqu'au vert.
- **Chapitre 06, Prompt engineering pour le développement.** Résumé : il présente les cinq zones d'une demande, l'itération ciblée, l'optimisation du contexte et les anti-patterns, puis montre quand arrêter de prompter au profit d'une spec ou d'un capteur. Portée : il porte O6 et relie O2 et O4 en faisant du prompt un révélateur de spec manquante.
- **Chapitre 07, Agents IA et leur laisse.** Résumé : il distingue les modes d'usage d'une IA, décrit le mode plan, le modèle de menace de l'agent (injection indirecte, tool poisoning, exfiltration) et la configuration d'une laisse allow / ask / deny. Portée : il porte O7 et O8 en donnant des garde-fous testables et une règle de déclaration de l'usage de l'IA.
- **Chapitre 08, L'IA pour la conception, les tests et la documentation.** Résumé : il fait produire plusieurs options de conception, trace la décision dans un ADR, critique MCD et maquettes, écrit les tests depuis le contrat et vérifie la documentation produite par l'IA. Portée : il porte O7 et O8, et consolide O3 par le test miroir et la revue des témoins.
- **Chapitre 09, Réglementation IA : AI Act, RGPD, licences, responsabilité.** Résumé : il situe un usage dans la pyramide des risques de l'AI Act, distingue fournisseur et déployeur, traite le RGPD des prompts, les licences et la responsabilité. Portée : il porte O9 et prolonge O8 par l'évaluation critique des données, des sources et des productions de l'IA.
- **Annexe A, Glossaire et ressources.** Résumé : elle rassemble les sigles, le vocabulaire du cours et des ressources externes, avec le chapitre où chaque notion est travaillée. Portée : elle soutient tous les objectifs, en particulier O1 et O9, en donnant un vocabulaire commun et des points de vérification.
- **TP-01, Le comptoir de prêt.** Résumé : projet intégrateur facultatif et non noté, il reprend le Comptoir de prêt de bout en bout, des trois demandes floues à un livrable, avec un ruban E0 à E6, des traces de processus et une grille d'auto-évaluation. Portée : il synthétise O1 à O9, en particulier O2 à O8, et fait passer chaque geste du cours dans une pratique autonome.

Ressources externes :

- Dépôt public du cours : https://github.com/DiginamicAcademy/cours-comprendre-exploiter-ia
- Fiche France Compétences RNCP40573 : https://www.francecompetences.fr/recherche/rncp/40573/
- Textes abordés au chapitre 09 : AI Act (règlement (UE) 2024/1689), RGPD, licences et droit d'auteur.

## 11. Mise à jour

- Dernière mise à jour : 4 décembre 2026.
- Version du cours : v1.0.10.
- Référentiel RNCP consulté le 4 décembre 2026 : fiche RNCP40573, https://www.francecompetences.fr/recherche/rncp/40573/.
