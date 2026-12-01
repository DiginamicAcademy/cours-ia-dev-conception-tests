# EX-02 - Rendez cet échec comestible

**Chapitre 03 - Les portes de qualité : les capteurs de l'IA**  
**Durée : 10 min.**

## Pourquoi cet exercice

Dans une boucle de correction, le message d'échec devient la prochaine consigne donnée à l'IA. Un booléen et un « expected false to be true » signalent un rouge, mais ne disent ni la règle cassée ni l'écart à réparer : tu vas transformer ce rouge muet en diagnostic exploitable.

## Ce que tu sauras faire à la fin

- Repérer les trois informations d'un échec utile : la règle, la valeur attendue et la valeur reçue.
- Réécrire le nom d'un test pour qu'il porte le cas métier vérifié.
- Remplacer une assertion de confort par une assertion sur une valeur métier.
- Vérifier qu'un test sait rougir quand on casse volontairement la règle qu'il protège.

## Ce qu'il te faut

- Le test et sa sortie reproduits ci-dessous, ainsi que le contrat f1 rappelé dans l'énoncé. Ils suffisent pour répondre sans exécuter de code.
- Le [chapitre 03](../../03-portes-de-qualite.md), section 3.4, pour revoir la forme d'un message qui nourrit la boucle.
- Le contrat exécutable [`exemples/comptoir-pret/features/retards.feature`](../../exemples/comptoir-pret/features/retards.feature), pour vérifier les montants du contrat f1.
- Facultatif : ta copie de travail du comptoir avec Node.js, npm et Vitest si elle contient déjà `calculerFrais`, pour rejouer le test et le sabotage.

Le chemin `src/frais.test.ts` et la fonction `calculerFrais` sont des extraits pédagogiques du chapitre : ils ne sont pas fournis tels quels dans `exemples/comptoir-pret`. Ne conclus pas que ton dépôt est incomplet si tu ne les y trouves pas.

## Ce que tu fais, étape par étape

### 1. Lis le test livré et ce qu'il raconte

```ts
// src/frais.test.ts - tel que livré par l'IA
test('frais', () => {
  const f = calculerFrais({ type: 'velo', joursOuvres: 12 });
  expect(f.ok).toBe(true);
});
```

```bash
$ npx vitest run
 FAIL  src/frais.test.ts > frais
AssertionError: expected false to be true
```

Rappel du contrat f1 : **1,50 € par jour ouvré de retard, plafond 15 € par prêt.** `calculerFrais` renvoie un objet contenant notamment `penalite`, le montant dû en euros, et `ok`.

Avant de réécrire quoi que ce soit, repère ce que tu ne peux pas apprendre de cette sortie : elle dit que quelque chose est faux, mais elle ne nomme ni le contrat ni le montant en cause.

### 2. Choisis la sortie qui permet de repartir sans question

Trois façons de raconter le même échec :

- **A.** `FAIL frais - expected false to be true`
- **B.** `FAIL f1 · 12 jours ouvrés → pénalité plafonnée à 15,00 € - attendu 15.00, reçu 18.00`
- **C.** `FAIL f1 - reçu 18.00`

Laquelle permet à un agent de repartir sans te poser une seule question ? Écris en une phrase ce qu'elle contient et ce qui manque aux deux autres.

Le raisonnement à mener est simple : pour corriger, il faut savoir **quelle règle** appliquer, **quel résultat** viser et **quel écart** combler. Une information qui ne fait pas avancer l'une de ces trois questions reste du bruit.

### 3. Réécris le test en ne remplissant que trois trous

Garde exactement la même entrée que dans le test livré. Ne change rien d'autre et n'introduis aucun chiffre absent de l'énoncé.

```ts
test('________________________________', () => {
  const { penalite } = calculerFrais({ type: 'velo', joursOuvres: 12 });
  expect(penalite).toBe(______);
});
```

Les trois trous sont le nom complet du test, le montant attendu et, mentalement, la règle qui justifie ce montant. Le nom doit porter la règle et le cas : c'est lui qui apparaîtra dans le `FAIL`.

Réponds ensuite sans code : **pourquoi lit-on `penalite` plutôt que `ok` ?** Pense à ce qu'un booléen peut raconter, et à ce qu'un montant permet de comparer.

### 4. Si tu peux exécuter, prouve que le test n'est pas décoratif

Dans une copie de travail déjà équipée, lance `npx vitest run`. Retire ensuite temporairement le plafond dans `calculerFrais`, relance le même test, puis restaure le code.

Le test doit passer au rouge quand le plafond disparaît. Sinon, il ne protège pas la règle, même s'il était vert avant le sabotage. Note la sortie réelle et remets ton dépôt dans son état initial.

## Avant de rendre

- [ ] J'ai choisi une sortie et expliqué ce qu'elle contient de plus que les deux autres.
- [ ] Le nom de mon test porte la règle et le cas, pas seulement « frais ».
- [ ] La sortie contient à la fois le montant attendu et le montant reçu.
- [ ] Un collègue qui n'a pas lu le code peut dire ce qui est cassé.
- [ ] Je sais expliquer pourquoi l'assertion porte sur `penalite` plutôt que sur `ok`.
- [ ] Si je casse `calculerFrais`, par exemple en retirant le plafond, ce test vire au rouge.

## Ce que tu en retires

Un bon échec est déjà une consigne de correction : règle, attendu, reçu. Et un test n'est un capteur que s'il peut redevenir rouge quand la règle qu'il protège est cassée.
