// src/euros.test.ts - le test chiffré qui accuse le bug, déjà écrit.
// Il ne faut jamais le modifier pour obtenir le vert : c'est la règle d'or de la
// boucle (le code se corrige, le contrat ne se négocie pas par celui qui code).
import { describe, expect, it } from 'vitest';
import { eurosVersCents } from './euros.js';

describe('eurosVersCents', () => {
  it('convertit 19,99 € en 1999 centimes', () => {
    expect(eurosVersCents(19.99)).toBe(1999);
  });
});

