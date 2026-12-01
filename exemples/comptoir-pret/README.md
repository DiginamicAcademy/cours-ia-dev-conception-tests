# Le comptoir de prêt, exécutable

Les scénarios du [chapitre 02](../../02-spec-gherkin.md) ne sont pas des exemples de syntaxe : ce sont des programmes. Ce dossier contient le comptoir du cours, prêt à tourner, pour qu'on puisse le montrer en salle plutôt que le raconter.

Deux contrats, neuf scénarios :

- `features/retards.feature` - la pénalité de retard : 1,50 € par jour ouvré, week-end non compté, plafond 15 € ;
- `features/caution.feature` - le prêt de matériel contre caution de 30 €, avec son scénario négatif et son cas limite.

## Ce qu'il faut

Node et npm. Vérifié avec Node 20.19.2 et npm 9.2.0 ; Node 24 reste la version du cours.

```bash
cd exemples/comptoir-pret
npm install
npm test
```

## Ce qu'on voit au premier lancement

**Tout est rouge, et c'est voulu.** Le dossier contient les scénarios, les *step definitions* qui les traduisent en appels de code, et **le calcul n'est pas écrit** : `src/penalite.ts` ne renvoie rien. C'est la démonstration du chapitre : la spec parle avant le code, et elle dit toute seule quand le code a fini.

L'état vert est dans [`SOLUTION.md`](SOLUTION.md), avec la sortie réelle mesurée : il sert de filet si la démonstration en direct part de travers, pas de corrigé distribué d'avance.

## Le script de démonstration

1. **Montrer le `.feature`** : `features/retards.feature` à l'écran. C'est du texte qu'un responsable de comptoir pourrait lire et contredire.
2. **Lancer `npm test` ou `npm run bdd`** : rouge. La ligne utile n'est pas « failed », c'est le message - la valeur attendue par la spec contre celle que le code rend.
3. **Demander le code à l'IA** : coller le `.feature` et laisser produire `joursOuvresEntre` et `penalite`. Sans rien préciser d'autre.
4. **Relancer la même commande** : vert, ou pas. Si c'est vert du premier coup, remplacer `if (!regle) return null;` par `if (!regle) return 0;` dans `src/penalite.ts` et relancer : seul le scénario `La caution n'est pas rendue tant que la pénalité court` repasse au rouge. Les casses du plafond et du week-end touchent plusieurs scénarios, comme le détaille `SOLUTION.md`.
5. **Montrer le scénario qui tranche** : `caution.feature`, le cas limite du vendredi au lundi. C'est celui qui attrape la lecture fausse de « le week-end ne compte pas ».
6. **Conclure sur ce qu'on vient de voir** : le même prompt, deux codes plausibles, et c'est la spec - pas l'œil - qui a arbitré.

## Ce qui est où

| Fichier | Rôle |
|---|---|
| `features/*.feature` | la spec, en clair, exécutable |
| `step_definitions/comptoir.ts` | la traduction phrase -> appel de code |
| `src/penalite.ts` | le calcul, à écrire pendant la démonstration |
| `cucumber.mjs` | la configuration : formats, chemins |
| `SOLUTION.md` | l'état vert et sa sortie mesurée |
| `DEMO.md` | l'aide-mémoire formateur, avec les sorties mesurées |

Les *step definitions* sont en TypeScript, chargées par `tsx` : aucune compilation à lancer, `npm test` et `npm run bdd` suffisent. `npx cucumber-js` seul ne charge pas `tsx`.
