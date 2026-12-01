-- Le schéma du comptoir. Fourni : on ne le réécrit pas pendant l'atelier.
-- Une base :memory:, donc rien à installer et rien à vider entre deux essais.

CREATE TABLE IF NOT EXISTS adherent (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS materiel (
  id INTEGER PRIMARY KEY,
  type TEXT NOT NULL,           -- 'velo' ou 'materiel'
  reference TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS pret (
  id INTEGER PRIMARY KEY,
  adherent_id INTEGER NOT NULL REFERENCES adherent(id),
  materiel_id INTEGER NOT NULL REFERENCES materiel(id),
  echeance TEXT NOT NULL,       -- date ISO AAAA-MM-JJ du retour attendu
  rendu TEXT,                   -- date ISO du retour réel, NULL tant que le prêt court
  caution REAL NOT NULL DEFAULT 30.0,
  penalite_reglee INTEGER NOT NULL DEFAULT 0
);
