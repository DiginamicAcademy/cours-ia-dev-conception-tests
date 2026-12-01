# Le premier contrat du comptoir : la pénalité de retard.
#
# Trois scénarios, trois décisions du contrat tenues par un chiffre. C'est ce fichier que
# le client pourrait lire, et c'est lui qui dit quand le code a fini.

Feature: Pénalité de retard au comptoir de prêt

  Scenario: Un jour de retard en semaine coûte 1,50 €
    Given un vélo dû le 2026-11-02
    When l'adhérent le rend le 2026-11-04
    Then 1 jour de retard est compté
    And la pénalité est de 1.50 €

  Scenario: Le week-end n'est pas compté dans le retard
    Given un vélo dû le 2026-11-05
    When l'adhérent le rend le 2026-11-09
    Then 1 jour de retard est compté
    And la pénalité est de 1.50 €

  # Le plafond est une décision du contrat, pas un détail d'implémentation : sans ce
  # scénario, l'IA peut plafonner à 12 € ou à 20 € sans que rien ne bronche.
  Scenario: Au-delà de dix jours ouvrés, le plafond de 15 € tient
    Given un vélo dû le 2026-11-02
    When l'adhérent le rend le 2026-11-23
    Then 14 jours de retard sont comptés
    And la pénalité est de 15.00 €
