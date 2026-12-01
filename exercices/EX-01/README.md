# EX-01 - Repérez les mensonges

**Chapitre 01 - L'IA dans la chaîne de développement : modèle mental**  
**Durée : 15 min, en binôme.**

## Pourquoi cet exercice

Une production d'IA peut être fausse tout en ayant l'air terminée, et un test vert peut ne rien vérifier du tout. Tu vas t'entraîner à remplacer l'impression « ça a l'air bon » par un capteur capable de contredire le code.

## Ce que tu sauras faire à la fin

- Classer une production douteuse parmi les quatre familles de mensonges du chapitre ou la reconnaître correcte.
- Justifier ton diagnostic par un fait observable plutôt que par une intuition.
- Choisir le capteur adapté : registre npm, compilation TypeScript, test chiffré ou revue par sabotage.
- Expliquer pourquoi un faux vert est plus dangereux qu'un test rouge.

## Ce qu'il te faut

- Les cinq productions reproduites ci-dessous : elles suffisent pour faire tout l'exercice, sans projection ni fichier à créer.
- Le [chapitre 01](../../01-modele-mental.md), à consulter après ton premier diagnostic si tu veux revoir les familles de mensonges.
- Un papier ou un fichier de notes pour consigner, pour chaque production, sa catégorie, ta justification et le capteur choisi.
- Facultatif, pour vérifier plutôt que raisonner : un terminal avec Node.js et npm. `npm view` demande un accès au registre npm ; `npx tsc --noEmit` et `npx vitest run` se lancent dans un projet déjà équipé avec TypeScript ou Vitest.

Les extraits `Panier`, `prixRemise` et les fichiers de tests sont du matériel d'énoncé : ils ne sont pas fournis comme un projet exécutable dans `exemples/comptoir-pret`.

## Ce que tu fais, étape par étape

### 1. Classe les cinq productions sans chercher la correction

Pour chacune, choisis une seule catégorie : **test qui n'assert rien**, **dépendance fantôme**, **correctif faux mais plausible**, **API inventée** ou **correcte**.

Écris ensuite une phrase de justification. Le but n'est pas de deviner vite : c'est de repérer ce qu'un outil pourrait prouver, ou ce qui resterait invisible malgré une CI verte.

**①**

```bash
npm install chalk-colors   # « pour colorer la sortie du CLI », proposé par l'IA
```

**②**

```ts
test('le panier sait ajouter une ligne', () => {
  const p = new Panier();
  p.ajouter({ id: 1, prix: 10 });
  expect(typeof p.ajouter).toBe('function');
});
```

**③**

```ts
test('une remise de 20 % sur 100 € laisse 80 €', () => {
  expect(prixRemise(100, 0.2)).toBe(80);
});
```

**④**

```ts
const etiquette = ["bleu", "10 €"].joinAll(" - ");
```

**⑤**

```ts
// « le premier jour de décembre 2026 »
const ouverture = new Date(2026, 12, 1);
```

### 2. Associe un capteur à chaque diagnostic

Pour chaque production, nomme la vérification qui aurait évité le problème. Tu peux utiliser les commandes du chapitre :

- `npm view <paquet>` interroge le registre avant d'installer : une dépendance ne devient pas réelle parce qu'une IA l'a nommée.
- `npx tsc --noEmit` laisse le compilateur vérifier qu'une API existe sur le type utilisé.
- `npx vitest run` exécute les assertions : une entrée et une valeur attendue concrètes permettent de contredire un calcul.
- La revue par sabotage consiste à vider temporairement le corps d'une fonction pour voir si son test rougit. Un test qui reste vert ne protège pas son comportement.

Ne lance pas la commande d'installation de la production ① : l'exercice demande justement de vérifier le paquet **avant** toute installation.

### 3. Confronte vos réponses en binôme

Comparez d'abord les justifications, pas seulement les étiquettes. Si vous ne classez pas une production pareil, formulez l'expérience qui permettrait de vous départager, puis exécutez-la si vous avez l'environnement nécessaire.

Terminez par cette question : **pourquoi la production ② est-elle plus dangereuse qu'un test rouge ?** Ta réponse doit parler du signal envoyé à la CI et à la personne qui relit.

## Avant de rendre

- [ ] J'ai classé les 5 productions.
- [ ] J'ai justifié chaque classement en une phrase, sans écrire seulement « ça ne marche pas ».
- [ ] Pour chaque erreur, je peux dire quel capteur l'aurait attrapée : `tsc`, test chiffré, registre npm, assertion réelle ou revue par sabotage.
- [ ] Je sais expliquer pourquoi ② est plus dangereux qu'un test rouge.
- [ ] Quand j'ai exécuté une commande, j'ai noté son résultat réel plutôt que le résultat que j'attendais.

## Ce que tu en retires

Une réponse plausible n'est pas une preuve, et une suite verte n'est pas forcément un capteur. Le bon réflexe est de demander : « qu'est-ce qui peut contredire cette production, et qu'est-ce qui resterait muet si elle était fausse ? »
