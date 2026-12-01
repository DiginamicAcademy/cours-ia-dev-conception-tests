# EX-08 - Le test miroir

**Chapitre 08 - Conception, tests et documentation**  
**Durée : 15 min. Exercice hors salle, non noté.**

## Pourquoi cet exercice

Des tests générés depuis le code risquent de recopier ses bugs comme s'ils étaient le comportement attendu. Tu vas comparer deux sources de vérité - l'implémentation et le contrat - puis saboter le plafond pour mesurer ce que ta suite voit réellement, au-delà de son taux de couverture.

## Ce que tu sauras faire à la fin

- Reconnaître un test miroir dont l'oracle est le code plutôt que le besoin.
- Interpréter un mutant `SURVIVED` comme un défaut de sensibilité de la suite.
- Générer des cas et leurs valeurs attendues depuis les scénarios du contrat.
- Réécrire un calcul de jours ouvrés en respectant les week-ends et les bornes exclues.

## Ce qu'il te faut

- La fonction, les tests et les scénarios Gherkin reproduits ci-dessous. Ils constituent le matériel complet de l'exercice.
- Le [chapitre 08](../../08-conception-tests-doc.md), section 8.2, pour la distinction entre test miroir et test issu de la spec.
- Le [chapitre 02](../../02-spec-gherkin.md), pour le contrat f1 : jours ouvrés du lundi au vendredi, bornes exclues, pénalité plafonnée.
- Facultatif, pour exécuter : une copie de travail TypeScript avec Node.js, npm, Vitest et son plugin de couverture. Reproduis les extraits dans cette copie, pas dans le dossier de l'énoncé.
- Le rapport Stryker fourni plus bas : tu n'as pas besoin d'installer Stryker ni de lancer une campagne complète.

Les fichiers `src/penalite.ts` et `src/penalite.test.ts` de cet énoncé sont des extraits du chapitre. Ils ne sont pas fournis tels quels dans `exemples/comptoir-pret`, où `src/penalite.ts` est volontairement non écrit. Pour les questions de contrat, utilise les scénarios et les dates reproduits ici, sans leur substituer un autre exemple du dépôt.

## Ce que tu fais, étape par étape

### 1. Génère les tests depuis le code - 4 min

Voici la fonction de pénalité du comptoir, produite par une IA depuis la phrase du client « une pénalité par jour de retard, le week-end ne compte pas, et on ne veut pas que ça explose », puis relue à la vite :

```ts
// src/penalite.ts
export function joursOuvres(dû: Date, rendu: Date): number {
  return Math.round((rendu.getTime() - dû.getTime()) / 86_400_000);
}

export function penalite(jours: number): number {
  return Math.min(jours * 1.5, 15);
}
```

Avec le même modèle et une autre consigne, « écris des tests pour ce fichier », on obtient :

```ts
// src/penalite.test.ts - généré depuis le code
test('joursOuvres compte les jours entre deux dates', () => {
  expect(joursOuvres(new Date('2026-11-06'), new Date('2026-11-09'))).toBe(3);
});
test('pas de retard, pas de pénalité', () => {
  expect(penalite(0)).toBe(0);
});
test('un jour de retard = 1,50 €', () => {
  expect(penalite(1)).toBe(1.5);
});
test('trois jours de retard = 4,50 €', () => {
  expect(penalite(3)).toBe(4.5);
});
```

Si tu as l'environnement Vitest, lance :

```bash
npx vitest run --coverage
```

Note le nombre de tests qui passent et la couverture réellement affichée. Sinon, lis les assertions une par une et réponds sans inventer de sortie.

Réponds ensuite :

- Que renvoie la commande de l'étape 1 ?
- Que vaut, **d'après le contrat**, la première assertion du test miroir ?

Pour la deuxième question, ne calcule pas comme le code. Énumère les jours strictement compris entre le vendredi 2026-11-06 et le lundi 2026-11-09, puis ne garde que les jours ouvrés. C'est cette source extérieure au code qui permet de le contredire.

### 2. Sabote le plafond - 3 min

Change un seul caractère dans `src/penalite.ts` : le plafond `15` devient `20`. Relance la même suite :

```bash
npx vitest run
```

Pour ne pas faire tourner Stryker sur toute la classe, utilise cet extrait de rapport distribué prêt à l'emploi, obtenu par `npx stryker run --mutate src/penalite.ts` :

```text
src/penalite.ts:6:29   NumberLiteral   15 → 20   SURVIVED
  tests exécutés : penalite(0), penalite(1), penalite(3)
  mutants tués : 0/1 · couverture lignes : 100 %
```

Réponds :

- La suite est-elle encore verte ?
- Que dit `SURVIVED` **sur la suite**, plutôt que sur le code ?
- Quelle assertion précise, tirée du plafond du contrat, aurait dû tuer ce mutant ?

Pour le trouver, cherche un nombre de jours dont la pénalité non plafonnée dépasse 15 €. Les trois exemples actuels s'arrêtent bien avant : la couverture mesure les lignes touchées, pas les décisions que les assertions interdisent.

### 3. Régénère depuis la spec - 5 min

Même modèle, même effort, **autre source** : donne-lui les scénarios suivants, et non l'implémentation. Écris ou fais écrire les tests avec leurs valeurs attendues issues de ces seules lignes.

```gherkin
  Scenario: Le week-end n'est pas compté dans le retard
    Given un vélo dû le vendredi 2026-11-06
    When l'adhérent le rend le lundi 2026-11-09
    Then 0 jour de retard est compté
    And la pénalité est de 0.00 €

  Scenario Outline: Pénalité selon les jours de retard ouvrés
    Given un vélo rendu avec <jours> jours de retard ouvré
    When je calcule la pénalité
    Then la pénalité est de <montant> €

    Examples:
      | jours | montant |
      | 0     | 0.00    |
      | 1     | 1.50    |
      | 4     | 6.00    |
      | 12    | 15.00   |
```

Exécute cette nouvelle suite deux fois si ton environnement le permet :

1. avec le plafond remis à `15` ;
2. avec le sabotage `20` de nouveau en place.

Note combien de tests échouent dans chaque cas et ce que chaque échec dénonce. Le point décisif n'est pas qui a écrit les tests : c'est que leurs valeurs attendues viennent du contrat, y compris le week-end et le plafond.

### 4. Réécris le calcul des jours ouvrés

Réécris `joursOuvres` avec cette règle : un jour ouvré est un jour **lundi-vendredi écoulé entre les deux dates, les deux bornes exclues**.

Procède sans reprendre la division par `86_400_000`, qui compte les jours calendaires :

- commence au jour qui suit la date d'échéance, puisque la borne de départ est exclue ;
- avance tant que la date courante est strictement antérieure à la date de rendu, puisque la borne d'arrivée est exclue aussi ;
- n'incrémente le compteur ni pour le samedi ni pour le dimanche ;
- utilise des dates UTC de façon cohérente pour éviter qu'un changement d'heure fausse le parcours.

Vérifie au moins le vendredi 2026-11-06 au lundi 2026-11-09, puis un cas qui traverse un week-end en incluant un vendredi dans les jours écoulés. Relance enfin `npx vitest run` sans le sabotage : la correction doit passer grâce au contrat, pas parce que tu as adapté les montants au code.

## Avant de rendre

- [ ] Je sais dire en une phrase pourquoi un test généré depuis le code ne peut pas échouer le jour où on l'écrit.
- [ ] J'ai recalculé la première assertion depuis les dates et le contrat, pas depuis l'implémentation.
- [ ] Je sais expliquer ce que `SURVIVED` apprend sur la suite, pas sur le code.
- [ ] J'ai nommé l'assertion qui tue le mutant du plafond.
- [ ] Je montre, sur ce cas, pourquoi 100 % de couverture lignes ne garantit aucune assertion utile.
- [ ] J'ai comparé le nombre d'échecs de la suite issue de la spec avec et sans le sabotage.
- [ ] Si j'ai pu exécuter, j'ai vérifié ma correction avec `npx vitest run` et elle passe sans le sabotage ; sinon j'ai indiqué honnêtement que mon résultat n'a pas été exécuté.

## Ce que tu en retires

La valeur d'un test dépend de sa source de vérité, pas de son auteur : le code produit un miroir, le contrat produit un capteur. La couverture dit ce que la suite touche ; le mutation testing et les scénarios disent ce qu'elle sait contredire.
