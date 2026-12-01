/**
 * Le calcul du comptoir - volontairement non écrit.
 *
 * C'est la pièce que la démonstration fait produire : les `.feature` disent ce qui doit
 * être vrai, ce fichier dit comment on le calcule, et tant qu'il ne renvoie rien, les
 * scénarios sont rouges. Le rouge n'est pas un accident de mise en place : c'est la preuve
 * que la spec parle avant le code.
 *
 * LE CONTRAT, tel qu'il est écrit dans les scénarios
 *
 * - la pénalité est de 1,50 € par jour ouvré de retard, week-end non compté ;
 * - les bornes sont exclues : ni la date d'échéance ni la date de rendu ne comptent ;
 * - le plafond est de 15 € par prêt, quel que soit le nombre de jours ;
 * - la caution (30 €) n'est rendue qu'une fois la pénalité réglée.
 *
 * Aucune de ces fonctions n'importe quoi que ce soit de Node : le calcul se fait sur des
 * chaînes de date ISO, et `npx tsc --noEmit` reste propre sans dépendance de types.
 */

/** Montant de la caution, en euros. */
export const CAUTION = 30;

/**
 * Nombre de jours ouvrés (lundi-vendredi) écoulés entre l'échéance et le rendu, bornes exclues.
 *
 * @param echeance date de retour attendue, au format ISO (AAAA-MM-JJ)
 * @param rendu date de retour réelle, au format ISO (AAAA-MM-JJ)
 * @returns le nombre de jours ouvrés strictement compris entre les deux dates
 */
export function joursOuvresEntre(echeance: string, rendu: string): number {
  void echeance;
  void rendu;
  return undefined as unknown as number;
}

/**
 * Pénalité due pour un nombre de jours ouvrés de retard, plafonnée.
 *
 * @param jours nombre de jours ouvrés de retard
 * @returns la pénalité en euros, jamais au-delà du plafond
 */
export function penalite(jours: number): number {
  void jours;
  return undefined as unknown as number;
}

/**
 * Montant retenu sur la caution à la restitution.
 *
 * @param jours nombre de jours ouvrés de retard
 * @param regle vrai si la pénalité a été réglée
 * @returns la retenue en euros, ou null tant que la pénalité n'est pas réglée
 */
export function retenueCaution(jours: number, regle: boolean): number | null {
  void jours;
  void regle;
  return undefined as unknown as null;
}
