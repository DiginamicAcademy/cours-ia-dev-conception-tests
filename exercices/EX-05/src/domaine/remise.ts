// src/domaine/remise.ts - version correcte, fournie pour l'exercice EX-05.
// remiseEnCents() renvoie le MONTANT de la remise en centimes, arrondi au centime
// le plus proche. C'est cette ligne de Math.round que l'exercice remplace par
// Math.floor pour observer ce que les capteurs attrapent, et ce qu'ils ratent.
export function remiseEnCents(prix: number, taux: number): number {
  return Math.round(prix * taux);
}
