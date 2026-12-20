-- Schéma GalerieApp. Idempotent : sûr de relancer à chaque démarrage.

CREATE TABLE IF NOT EXISTS artistes (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  nom                 TEXT NOT NULL,
  prenom              TEXT,
  type                TEXT,
  prefixe_inventaire  TEXT,
  citation            TEXT,
  biographie          TEXT,
  demarche            TEXT,
  curriculum          TEXT,
  -- Versions anglaises, alimentées par la traduction assistée (relue et
  -- corrigée avant enregistrement). Vides tant que personne ne les a produites :
  -- les documents anglais retombent alors sur le français.
  citation_en         TEXT,
  biographie_en       TEXT,
  demarche_en         TEXT,
  curriculum_en       TEXT,
  photo_path          TEXT,
  photo_originale_path TEXT,
  courriel            TEXT,
  telephone           TEXT,
  adresse             TEXT,
  province            TEXT,
  pays                TEXT,
  langue              TEXT,
  percoit_taxes       INTEGER NOT NULL DEFAULT 0
                      CHECK (percoit_taxes IN (0, 1)),
  numeros_taxes       TEXT,
  notes               TEXT,
  instructions_ia     TEXT,
  lien_chatgpt        TEXT,
  cotes               TEXT,
  presentation_path   TEXT,
  presentation_sig    TEXT,
  -- Nom que l'artiste porte SUR LE SITE, quand ce n'est pas celui d'ici (nom
  -- d'artiste : « PAMCOMEAU (Pamela Comeau) » pour « Pam Comeau »). Le
  -- comparateur rapproche par ce nom d'abord, par le nom complet ensuite : la
  -- galerie garde son nom, le site garde le sien, et la paire tient. Vide dans
  -- l'immense majorité des cas.
  nom_site            TEXT,
  -- Dernier certificat délivré à cet artiste (le NNN de {inventaire}-NNN-{Sage}).
  -- Les artistes ont presque tous des certificats papier d'avant l'app : on
  -- inscrit ici le dernier, et Galeria continue au suivant. Plancher, jamais
  -- compteur — voir sequenceCertificatsArtiste (requetes.js).
  certificat_dernier  INTEGER,
  archive             INTEGER NOT NULL DEFAULT 0
                      CHECK (archive IN (0, 1)),
  cree_le             TEXT NOT NULL DEFAULT (datetime('now')),
  modifie_le          TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS oeuvres (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  artiste_id             INTEGER NOT NULL REFERENCES artistes(id) ON DELETE RESTRICT,
  titre                  TEXT NOT NULL,
  type                   TEXT,
  numero_inventaire      TEXT,
  numero_delivrance      TEXT,
  dimensions             TEXT,
  hauteur                REAL,
  largeur                REAL,
  profondeur             REAL,
  medium                 TEXT,
  support                TEXT,
  annee                  INTEGER,
  prix                   REAL,
  frais_production       REAL,           -- reproductions : frais récupérés par la galerie avant le partage
  statut                 TEXT NOT NULL DEFAULT 'disponible'
                         CHECK (statut IN ('disponible', 'reserve', 'vendu', 'pretee', 'exposee')),
  -- Date où l'œuvre a été marquée « vendue » DANS Galeria (voir majVendueLe).
  -- Vide pour les centaines d'œuvres vendues avant Galeria, importées avec
  -- leur historique : c'est ce qui distingue une vente à saisir d'un passé
  -- qui ne réclame rien.
  vendue_le              TEXT,
  format                 TEXT,
  orientation            TEXT,
  style                  TEXT,
  sujets                 TEXT,
  emplacement_signature  TEXT,
  particularite          TEXT,
  description            TEXT,
  description_en         TEXT,
  image_path             TEXT,
  emplacement            TEXT,
  exposition_actuelle    TEXT,
  url_site               TEXT,
  cote_hors_normes       INTEGER NOT NULL DEFAULT 0
                         CHECK (cote_hors_normes IN (0, 1)),
  sage_cree              INTEGER NOT NULL DEFAULT 0
                         CHECK (sage_cree IN (0, 1)),
  sage_cree_date         TEXT,
  stock_fait             INTEGER NOT NULL DEFAULT 0
                         CHECK (stock_fait IN (0, 1)),
  stock_fait_date        TEXT,
  site_publie            INTEGER NOT NULL DEFAULT 0
                         CHECK (site_publie IN (0, 1)),
  site_publie_date       TEXT,
  -- Préparation complétée qui attend d'être retirée du Suivi (voir
  -- majClassementPreparation). ⚠ Absente de COLONNES_OEUVRE.
  preparation_a_classer  INTEGER NOT NULL DEFAULT 0,
  archive                INTEGER NOT NULL DEFAULT 0
                         CHECK (archive IN (0, 1)),
  retrait_date           TEXT,
  retrait_motif          TEXT,
  reservation_client_id  INTEGER REFERENCES clients(id) ON DELETE SET NULL,
  reservation_date       TEXT,
  reservation_echeance   TEXT,
  reservation_notes      TEXT,
  cree_le                TEXT NOT NULL DEFAULT (datetime('now')),
  modifie_le             TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS clients (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  nom                   TEXT NOT NULL,
  prenom                TEXT,
  numero_civique        TEXT,
  rue                   TEXT,
  appartement           TEXT,
  ville                 TEXT,
  province              TEXT,
  code_postal           TEXT,
  pays                  TEXT,
  adresse               TEXT,
  courriel              TEXT,
  telephone             TEXT,
  consentement_courriel INTEGER NOT NULL DEFAULT 0
                        CHECK (consentement_courriel IN (0, 1)),
  consentement_date     TEXT,
  notes                 TEXT,
  archive               INTEGER NOT NULL DEFAULT 0
                        CHECK (archive IN (0, 1)),
  cree_le               TEXT NOT NULL DEFAULT (datetime('now')),
  modifie_le            TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ventes (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  oeuvre_id            INTEGER NOT NULL REFERENCES oeuvres(id) ON DELETE RESTRICT,
  client_id            INTEGER NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
  date_vente           TEXT NOT NULL,
  prix_vente           REAL NOT NULL,
  rabais_artiste       REAL NOT NULL DEFAULT 0,
  rabais_galerie       REAL NOT NULL DEFAULT 0,
  tps                  REAL NOT NULL DEFAULT 0,
  tvq                  REAL NOT NULL DEFAULT 0,
  mode_paiement        TEXT,
  numero_facture       TEXT,
  numero_facture_artiste TEXT,
  numero_facture_sage  TEXT,
  certificat_path      TEXT,
  facture_artiste_path TEXT,
  facture_client_path  TEXT,
  lettre_path          TEXT,
  type_achat           TEXT,
  est_cadeau           INTEGER NOT NULL DEFAULT 0,
  langue               TEXT,
  exporte_sage         INTEGER NOT NULL DEFAULT 0
                       CHECK (exporte_sage IN (0, 1)),
  exporte_sage_date    TEXT,
  paiement_statut      TEXT,        -- 'en_attente' | 'partiel' | 'recu' | NULL
  paiement_date        TEXT,
  -- Certificat d'authenticité produit (2026-12, demande de Joanne) : étape du
  -- client, entre le paiement et l'emballage. Posée seule quand Galeria produit
  -- un certificat pour la vente (creerCertificat), cochable à la main pour un
  -- certificat fait sur papier. ⚠ Absente de COLONNES_VENTE, comme les tâches
  -- de la galerie : elle ne passe que par majCycleVente().
  certificat_date      TEXT,
  emballage_date       TEXT,
  envoi_date           TEXT,
  livraison_date       TEXT,
  -- Tâches de la GALERIE après la vente (2026-09-10) : elles défont ce que la
  -- préparation avait fait (créée dans Sage → rendue inactive ; publiée → retirée
  -- de la synchronisation Google) et règlent l'artiste. Une vente n'est terminée
  -- que lorsqu'elles sont faites aussi.
  -- ⚠ Absentes de COLONNES_VENTE : le formulaire complet de la vente ne les
  -- connaît pas et les effacerait. Elles ne passent que par majCycleVente().
  sage_inactif_date    TEXT,
  google_retire_date   TEXT,
  artiste_paye_date    TEXT,
  -- Commande complétée qui attend d'être classée dans « Complétées » (voir
  -- majClassementVente). ⚠ Absente de COLONNES_VENTE.
  a_classer            INTEGER NOT NULL DEFAULT 0,
  notes                TEXT,
  cree_le              TEXT NOT NULL DEFAULT (datetime('now')),
  modifie_le           TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS certificats (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  oeuvre_id          INTEGER NOT NULL REFERENCES oeuvres(id) ON DELETE RESTRICT,
  vente_id           INTEGER REFERENCES ventes(id) ON DELETE SET NULL,
  numero_delivrance  TEXT NOT NULL,
  date_delivrance    TEXT NOT NULL,
  valeur             REAL,
  signataire         TEXT,
  particularite      TEXT,
  pdf_path           TEXT,
  -- Nouveau format de numéro : {n° inventaire}-{année}-{seq artiste}-{n° Sage}.
  -- seq_artiste = compteur par artiste ; numero_sage = n° de facture Sage requis.
  seq_artiste        INTEGER,
  numero_sage        TEXT,
  -- Langue du certificat : 'FR' (défaut) ou 'EN'. Choisie à la création ;
  -- conservée pour qu'une régénération du PDF reste dans la même langue.
  langue             TEXT NOT NULL DEFAULT 'FR'
                     CHECK (langue IN ('FR', 'EN')),
  cree_le            TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS annexes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  artiste_id  INTEGER NOT NULL REFERENCES artistes(id) ON DELETE CASCADE,
  type        TEXT NOT NULL,            -- 'depot' | 'retrait'
  numero      TEXT NOT NULL,            -- ex. 'A-CLB-001'
  seq         INTEGER NOT NULL,         -- séquence par artiste
  date        TEXT NOT NULL,            -- date du document (ISO)
  oeuvre_ids  TEXT,                     -- JSON : ids des œuvres listées
  pdf_path    TEXT,
  cree_le     TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Table clé/valeur. `catalogue_id` = identifiant du catalogue livré avec un
-- build, pour proposer le chargement d'un nouveau catalogue (voir database.js).
CREATE TABLE IF NOT EXISTS meta (
  cle     TEXT PRIMARY KEY,
  valeur  TEXT
);

-- Synchro site (Phase 5) : différences « déjà réglées ». Quand l'utilisateur
-- choisit de GARDER la version de l'app pour un champ, on mémorise la clé de la
-- valeur du site alors présentée (`site_cle`). À la synchro suivante, tant que le
-- site montre la même valeur, la différence n'est plus reproposée. Si le site
-- change, la clé diffère et la différence réapparaît.
CREATE TABLE IF NOT EXISTS web_sync_ignore (
  oeuvre_id INTEGER NOT NULL REFERENCES oeuvres(id) ON DELETE CASCADE,
  champ     TEXT NOT NULL,               -- 'titre' | 'description' | 'prix' | 'statut'
  site_cle  TEXT NOT NULL,               -- clé normalisée de la valeur du site gardée
  cree_le   TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (oeuvre_id, champ)
);

-- Même mécanisme « déjà réglé » pour la synchro des ARTISTES (type site `portfolio`).
CREATE TABLE IF NOT EXISTS web_sync_ignore_artiste (
  artiste_id INTEGER NOT NULL REFERENCES artistes(id) ON DELETE CASCADE,
  champ      TEXT NOT NULL,              -- 'biographie' | 'demarche' | 'curriculum' | 'photo'
  site_cle   TEXT NOT NULL,
  cree_le    TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (artiste_id, champ)
);

-- Expositions : une sortie d'œuvres hors de la galerie (salon, exposition
-- ailleurs, prêt). Les œuvres concernées passent au statut 'exposee' et sont
-- rendues à leur état d'origine à la fin.
CREATE TABLE IF NOT EXISTS expositions (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  nom              TEXT NOT NULL,
  lieu             TEXT,
  date_debut       TEXT,
  date_fin_prevue  TEXT,
  date_fin_reelle  TEXT,            -- rempli à la clôture
  statut           TEXT NOT NULL DEFAULT 'en_cours'
                   CHECK (statut IN ('en_cours', 'terminee')),
  notes            TEXT,
  cree_le          TEXT NOT NULL DEFAULT (datetime('now')),
  modifie_le       TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Œuvres d'une exposition. `statut_avant` mémorise l'état de l'œuvre au moment
-- du départ ('disponible', 'reserve', …) pour la lui rendre à la clôture au
-- lieu de tout basculer sur 'disponible'. `retire_le` marque une œuvre revenue
-- avant la fin (ou vendue pendant).
CREATE TABLE IF NOT EXISTS exposition_oeuvres (
  exposition_id  INTEGER NOT NULL REFERENCES expositions(id) ON DELETE CASCADE,
  oeuvre_id      INTEGER NOT NULL REFERENCES oeuvres(id) ON DELETE CASCADE,
  statut_avant   TEXT,
  ajoute_le      TEXT NOT NULL DEFAULT (datetime('now')),
  retire_le      TEXT,
  PRIMARY KEY (exposition_id, oeuvre_id)
);

CREATE INDEX IF NOT EXISTS idx_artistes_nom         ON artistes(nom);
CREATE INDEX IF NOT EXISTS idx_oeuvres_artiste      ON oeuvres(artiste_id);
CREATE INDEX IF NOT EXISTS idx_oeuvres_statut       ON oeuvres(statut);
CREATE INDEX IF NOT EXISTS idx_oeuvres_inv          ON oeuvres(numero_inventaire);
CREATE INDEX IF NOT EXISTS idx_ventes_oeuvre        ON ventes(oeuvre_id);
CREATE INDEX IF NOT EXISTS idx_ventes_client        ON ventes(client_id);
CREATE INDEX IF NOT EXISTS idx_ventes_date          ON ventes(date_vente);
CREATE INDEX IF NOT EXISTS idx_certificats_oeuvre   ON certificats(oeuvre_id);
CREATE INDEX IF NOT EXISTS idx_certificats_vente    ON certificats(vente_id);
CREATE INDEX IF NOT EXISTS idx_expositions_statut  ON expositions(statut);
CREATE INDEX IF NOT EXISTS idx_expo_oeuvres_oeuvre ON exposition_oeuvres(oeuvre_id);
