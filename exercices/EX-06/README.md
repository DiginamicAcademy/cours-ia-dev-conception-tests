# EX-06 - Réécrire, repérer, optimiser

**Chapitre 06 - Prompt engineering pour le développement**  
**Durée : 15 min. Exercice hors salle, non noté.**

## Pourquoi cet exercice

Un bon prompt ne rend pas l'IA plus intelligente : il la branche sur des fichiers, des règles et des échecs qui existent déjà. Tu vas transformer une demande vague en consigne exploitable, puis repérer le moment où la bonne réponse n'est plus un nouveau prompt mais une règle durable dans l'environnement.

## Ce que tu sauras faire à la fin

- Structurer une demande en cinq zones : rôle, contexte, tâche, contraintes et format.
- Repérer les informations manquantes et choisir la commande qui permet à la machine de les obtenir.
- Écrire un message d'itération ciblé en quatre lignes, sans faire réécrire ce qui était déjà bon.
- Remplacer une consigne répétée par une ligne d'`AGENTS.md`, un scénario ou un capteur.

## Ce qu'il te faut

- Les demandes et extraits reproduits ci-dessous : ils suffisent pour écrire toutes les réponses sans projet exécutable.
- Le [chapitre 06](../../06-prompt-engineering-dev.md), sections 6.1 et 6.2, pour revoir les cinq zones et les quatre lignes d'une itération.
- Le contrat réel [`exemples/comptoir-pret/features/retards.feature`](../../exemples/comptoir-pret/features/retards.feature), pour vérifier la règle f1 utilisée dans la deuxième manche.
- Ton `AGENTS.md` écrit à [EX-04](../EX-04/), si tu as déjà fait cet exercice : la dernière manche peut proposer d'y ajouter une ligne.
- Facultatif : ta copie de travail avec Node.js, npm et Vitest si elle contient déjà `src/domaine/remise.ts` et `src/remise.test.ts`, pour lancer réellement la troisième manche.

Les chemins `features/remises.feature`, `src/domaine/remise.ts` et `src/remise.test.ts` cités dans les extraits appartiennent au scénario pédagogique du chapitre. Ils ne sont pas tous fournis dans `exemples/comptoir-pret` : ne déduis pas un résultat d'exécution si tu ne peux pas lancer le test.

## Ce que tu fais, étape par étape

### 1. Réécriture - 4 min, seul

Voici la demande d'un collègue, telle quelle :

```text
ajoute la remise de 20 % sur les factures, fais-le bien, et fais gaffe aux arrondis
```

Le dossier, lui, existe déjà dans le scénario du chapitre :

```ts
// src/remise.test.ts - le scénario du ch. 02 est écrit, le test est rouge
test('remise de 20 % sur 19,99 € rend 400 centimes de remise', () => {
  expect(remiseEnCents(1999, 0.2)).toBe(400);
});
```

**Réécris cette demande en cinq zones**, sans écrire aucun code :

- **Rôle** : la posture de travail attendue, sans supposer que « expert » ajoute du savoir au modèle.
- **Contexte** : les fichiers et la spec qui font foi, la convention sur les montants et l'échec déjà observé. C'est ici que tu branches la machine au lieu de la laisser deviner.
- **Tâche** : une seule action, avec un verbe et un objet précis.
- **Contraintes** : le périmètre de fichiers, les dépendances, la convention d'arrondi et ce que la fonction doit renvoyer.
- **Format** : le livrable attendu, par exemple un diff limité au fichier autorisé suivi de la sortie du test.

Relis ta demande en cherchant toute information qui ne vivrait encore que dans ta tête. Si un montant, un chemin ou un critère d'arrêt n'est ni écrit ni désigné dans un fichier, la machine devra le reconstruire.

### 2. Contexte manquant - 4 min, seul

Cette demande a la bonne forme, mais il lui manque trois choses :

```text
RÔLE        Développeur TypeScript sur le comptoir de prêt.
CONTEXTE    Le projet est en Node 24 / TypeScript strict. J'ai un bug d'arrondi.
TÂCHE       Corrige le calcul de pénalité de retard.
CONTRAINTES Ne rien casser.
FORMAT      Le code corrigé.
```

Rappel du contrat f1 : **1,50 € par jour ouvré de retard**, week-end non compté, **plafond 15 €**. Rappel de la convention projet : montants en centimes entiers.

**Nomme les trois manques** et, pour chacun, donne **la commande** que tu ajouterais pour que la machine aille chercher ou vérifie l'information elle-même.

Cherche dans trois directions :

- où se trouve le calcul et quel périmètre le diff doit respecter ;
- où sont le contrat chiffré et son cas limite, afin que l'agent ne choisisse pas une lecture plausible ;
- quel échec est réellement observé et quelle convention d'arrondi le test doit faire respecter.

Termine par cette question : pourquoi « ne rien casser » n'est-il pas une contrainte vérifiable ? Remplace ce souhait par un périmètre positif et par des commandes capables de dire non.

### 3. Challenge du moins d'itérations possible - 7 min

Cette manche, coupée de la séance en salle, reste faisable seul ou en binôme à la maison. L'IA vient de livrer ceci et la CI est rouge :

```ts
// src/domaine/remise.ts - livré après « ajoute les remises, fais-le bien »
export function remiseEnCents(prix: number, taux: number): number {
  return prix * taux;   // 1999 × 0,2 = 399,8 : un flottant, pas un nombre de centimes
}
```

```ts
// src/remise.test.ts
test('remise de 20 % sur 19,99 € rend 400 centimes de remise', () => {
  expect(remiseEnCents(1999, 0.2)).toBe(400);
});
```

Si ta copie contient ces fichiers et Vitest, lance `npx vitest run` et conserve le résultat réel. Sinon, calcule ce que la fonction renvoie pour `1999` et `0.2`, et indique clairement que ce résultat est calculé, non exécuté.

Produis **deux choses**, pas une :

1. **Le message d'itération** en quatre lignes : ce qui est bon et doit être gardé, l'écart précis et chiffré, la contrainte violée, le périmètre autorisé. Ce message évite le « non, refais » qui jette aussi ce qui était correct.
2. **La ligne d'environnement** qui rendra ce message inutile la prochaine fois : une ligne d'`AGENTS.md`, un scénario ou un capteur. Elle doit empêcher le défaut de revenir, pas seulement améliorer la phrase actuelle.

Parie ensuite à voix haute ou par écrit : combien d'itérations ton duo message + environnement demande-t-il pour atteindre le vert ? Si tu peux exécuter, rejoue et compare le pari au nombre réel. Si tu ne peux pas, justifie ton estimation par le critère d'arrêt fourni par le test.

## Avant de rendre

- [ ] Ma réécriture de la première manche tient en cinq zones et ne contient aucun code.
- [ ] Chaque montant, chemin et critère d'arrêt nécessaire est écrit ou renvoie à un fichier précis.
- [ ] Pour la deuxième manche, j'ai nommé trois manques et associé une commande à chacun.
- [ ] Je peux dire où chaque information manquante aurait dû vivre : le prompt, `AGENTS.md` ou un `.feature`.
- [ ] Mon duo de la troisième manche contient une ligne d'environnement, pas seulement une plus belle phrase.
- [ ] Je sais dire pourquoi « ne rien casser » n'est pas une contrainte et ce qui la remplace.
- [ ] Je distingue dans mes notes un résultat réellement exécuté d'un résultat seulement calculé.

## Ce que tu en retires

Le nombre d'itérations se pilote par le contexte initial et les capteurs, pas par une formule magique. Quand la même correction revient, le prochain livrable est souvent une règle d'environnement qui rend le prompt inutile.
