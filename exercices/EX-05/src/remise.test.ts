// src/remise.test.ts - le seul cas fourni au départ de l'exercice EX-05.
// Il passe avec Math.round comme avec Math.floor : c'est précisément le problème.
// L'étape 1 de l'exercice ajoute le cas du panier à 19,99 €, qui les distingue.
import { describe, expect, it } from 'vitest';
import { remiseEnCents } from './domaine/remise.js';

describe('remiseEnCents', () => {
  it('applique 20 % sur un panier de 100,00 €', () => {
    expect(remiseEnCents(10000, 0.2)).toBe(2000);
  });
});
