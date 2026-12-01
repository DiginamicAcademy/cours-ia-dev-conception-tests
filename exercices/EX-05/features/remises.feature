# features/remises.feature - le contrat de la remise, fourni pour l'exercice EX-05.
# Il sert de référence au test Vitest (src/remise.test.ts) et aux exemples de prompt
# du chapitre 06, qui citent ces deux montants. Il n'est volontairement pas câblé en
# step definitions dans cet exercice : c'est le contrat lu par l'humain et par l'IA,
# pas un scénario à faire passer ici.
Feature: Remise de 20 % sur une facture
  En tant qu'adhérent du comptoir, je veux que la remise soit calculée au centime
  le plus proche, pour que la facture soit juste.

  Scenario: remise de 20 % sur 19,99 €
    Given une facture de 1999 centimes
    When la remise de 20 % est appliquée
    Then la remise est de 400 centimes
    And le montant à payer est de 1599 centimes
