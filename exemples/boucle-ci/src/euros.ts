// src/euros.ts - le correctif « évident » proposé par une IA, et son bug.
// C'est volontairement cette version fautive qui est livrée : la démo du chapitre 05
// consiste à regarder la boucle CI la corriger, pas à la corriger soi-même.
export function eurosVersCents(euros: number): number {
  return Math.floor(euros * 100); // 19.99 -> 1998, alors que le contrat attend 1999
}
