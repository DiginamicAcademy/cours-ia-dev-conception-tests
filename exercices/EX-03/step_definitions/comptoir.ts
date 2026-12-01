/**
 * Les step definitions du comptoir.
 *
 * Une step definition ne teste rien : elle traduit une phrase du `.feature` en un appel de
 * code, et c'est `assert` qui juge. C'est ce fichier qui fait du `.feature` un programme.
 *
 * Tout ce qui est métier (le calcul des jours ouvrés, la pénalité, la caution) vit dans
 * `src/domaine/penalite.ts` et n'est pas écrit au départ : c'est l'exercice de la démonstration.
 */

import { Before, Given, Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';

import { CAUTION, joursOuvresEntre, penalite, retenueCaution } from '../src/domaine/penalite.js';

/** Ce qu'un scénario accumule d'une phrase à l'autre. Remis à zéro avant chacun. */
type Etat = {
  echeance?: string;
  rendu?: string;
  jours?: number;
  penaliteCalculee?: number;
  retenue?: number | null;
};

let etat: Etat = {};

Before(() => {
  etat = {};
});

// --- Le temps

Given(/^un vélo dû le (\d{4}-\d{2}-\d{2})$/, (date: string) => {
  etat.echeance = date;
});

Given(/^un matériel dû le (\d{4}-\d{2}-\d{2})$/, (date: string) => {
  etat.echeance = date;
});

When(/^l'adhérent le rend le (\d{4}-\d{2}-\d{2})$/, (date: string) => {
  const echeance = etat.echeance;
  assert.ok(echeance, 'aucune échéance posée avant le rendu');
  etat.rendu = date;
  etat.jours = joursOuvresEntre(echeance, date);
  etat.penaliteCalculee = penalite(etat.jours);
});

Then(/^(\d+) jours? de retard (?:est|sont) comptés?$/, (nombre: string) => {
  assert.equal(etat.jours, Number(nombre));
});

Then(/^la pénalité est de ([\d.]+) €$/, (montant: string) => {
  assert.equal(etat.penaliteCalculee, Number(montant));
});

// --- La caution

Given(/^un matériel rendu avec (\d+) jours? de retard ouvré( non réglés)?$/, (nombre: string, nonRegles?: string) => {
  etat.jours = Number(nombre);
  etat.retenue = retenueCaution(etat.jours, !nonRegles);
});

When(/^je liquide la caution$/, () => {
  // La retenue a déjà été calculée à la pose de la situation ; rien à faire de plus.
  assert.ok(etat.jours !== undefined, 'aucun retard posé avant la liquidation');
});

When(/^je tente de restituer la caution$/, () => {
  assert.ok(etat.jours !== undefined, 'aucun retard posé avant la restitution');
});

Then(/^([\d.]+) € sont retenus$/, (montant: string) => {
  assert.equal(etat.retenue, Number(montant));
});

Then(/^la caution n'est pas rendue$/, () => {
  assert.equal(etat.retenue, null);
});

Then(/^la pénalité due est de ([\d.]+) €$/, (montant: string) => {
  const jours = etat.jours;
  assert.ok(jours !== undefined, 'aucun retard posé avant le calcul de la pénalité');
  assert.equal(penalite(jours), Number(montant));
});

Then(/^([\d.]+) € sont restitués$/, (montant: string) => {
  assert.equal(CAUTION - Number(etat.retenue ?? 0), Number(montant));
});
