# Le second contrat : le prêt de matériel contre caution.
#
# Même règle de pénalité, mais une décision de plus - la caution n'est rendue qu'une fois la
# pénalité réglée - donc un scénario négatif et un cas limite.

Feature: Caution sur le prêt de matériel

  Scenario Outline: Retenue sur caution selon les jours de retard ouvré
    Given un matériel rendu avec <jours> jours de retard ouvré
    When je liquide la caution
    Then <retenue> € sont retenus

    Examples:
      | jours | retenue |
      | 0     | 0.00    |
      | 1     | 1.50    |
      | 4     | 6.00    |
      | 12    | 15.00   |

  Scenario: La caution n'est pas rendue tant que la pénalité court
    Given un matériel rendu avec 2 jours de retard ouvré non réglés
    When je tente de restituer la caution
    Then la caution n'est pas rendue
    And la pénalité due est de 3.00 €

  # Le cas limite : du vendredi au lundi, seuls samedi et dimanche se sont écoulés.
  @cas-limite
  Scenario: Un week-end écoulé ne retient rien
    Given un matériel dû le 2026-11-06
    When l'adhérent le rend le 2026-11-09
    Then 0 jour de retard est compté
    And 30.00 € sont restitués
