# État du projet Galeria — Sauvegarde de session

> Document à lire en début de nouvelle conversation, après `CLAUDE.md`, pour reprendre le projet là où il en est.
> Date de cette sauvegarde : 2026-12-26 (**0.33.0 publiée le 2026-12-26** : les demandes n° 7, 8 et 9 de Joanne — étape « Certificat » dans le Suivi, numéro de l'œuvre, papier sans cadre, réservée « en galerie seulement »).
>
> **Tableau de bord du chantier** (signalements des parents + étapes restantes) :
> <https://claude.ai/artifact/2fBkxU3MEnkZwQHj5Vv2Kz>. Les signalements y arrivent seuls
> depuis Gmail quand Dave ouvre la page ; **c'est à Claude de tenir les étapes et les statuts
> à jour** (outil `ArtifactData`) à chaque session qui livre ou décide quelque chose.
>
> **Voir aussi** : `CHANGELOG.md` (historique versionné détaillé) et `A-VALIDER.md` (questions ouvertes avec les parents).

---

## ▶ Reprise — par où commencer (préparé le 2026-12-26)

**✅ Dernière version PUBLIÉE : v0.33.0 (2026-12-26).** Tag `v0.33.0` = `b57c76e`, suivi du
seul commit de documentation qui écrit ces lignes. Publiée sur GitHub Releases avec `latest.yml`
— auto-update actif. Vérifié après coup : l'empreinte de `latest.yml` est celle de l'installateur
construit ; le paquet a été comparé au tag (108 fichiers, aucun écart, aucun fichier étranger —
la copie de secours `splash-galeria BU.png` de la 0.32.0 n'y est plus) ; la base vide embarquée
a bien la colonne `ventes.certificat_date`. Cinq diapos attendent les parents à l'ouverture, plus
celles des versions qu'ils n'ont pas encore ouvertes. Depuis un worktree,
`npm --prefix F:/Galerie/Automatisation/GalerieApp run release` lance la publication dans le dossier
principal, le seul qui a `node_modules`, sur `master` déjà avancé et poussé.

**À faire essayer chez les parents (rien de tout ça n'a pu être vérifié ici) :** dans Site web →
Comparer, une œuvre réservée « Disponible en galerie seulement » ne doit plus sortir (lecture
avec clés, API v3) ; le rapport imprimé avec la colonne « Certificat » ; une œuvre sur papier dont
le champ Support est vide n'est pas reconnue comme telle (le remplir) ; au premier lancement, les
ventes déjà emballées, envoyées ou terminées doivent avoir l'étape Certificat cochée.

### 🟦 PAR OÙ COMMENCER — au 2026-12-26

Les demandes viennent du tableau de bord du chantier (lien en tête de ce fichier), où chaque
demande a son étape. Les n° 7, 8 et 9 sont publiées dans la 0.33.0 ; la n° 4 est mise de côté ;
**aucune demande n'est en attente**. Pistes notées, non demandées : les boutons de la fiche
d'exposition (Supprimer rouge encore en vue) et le bloc « Aperçu du catalogue » qui déborde à
1180 px :

| # | Demande | Qui | Pourquoi cet ordre |
|---|---|---|---|
| 1 | **Cadrage des toiles verticales** à la création d'une fiche depuis le site (16 oct., ex. HEL2260 et HEL2258) — **publié, 0.29.0** | Claude | Fait |
| 2 | **Trier et filtrer les clients** (30 oct.), page Clients et choix d'un client dans une vente — **publié, 0.29.0** (`demos/clients-tri-filtres.html`) | Claude | Fait |
| 3 | **Suivi : demander avant de classer** un item terminé (30 oct.) — **publié, 0.30.0** (`demos/suivi-classer.html`) | Claude | Fait |
| 4 | **Galeria sur plusieurs ordinateurs ?** (8 oct.) — **mise de côté par Dave le 12 nov.** | Dave | Recommandation laissée : Galeria seulement sur le portable |
| 5 | **Cote « prix fixe »** (1er nov., fiche de Pamela Comeau) — **publiée, 0.31.0** (`demos/cote-fixe.html`) | Claude | Fait |
| 6 | **Réservée en rouge, vendues repérables, « M.A.J. site »** (Joanne, 25 nov.) — **publiée, 0.32.0** (`demos/pastille-reservee.html`, `demos/oeuvres-vendues.html`, `demos/artiste-entete.html`, `demos/artiste-actions.html`, `demos/oeuvre-actions.html`) | Claude | Fait |
| 7 | **Réservée « en galerie seulement » hors comparaison ; pas de cadre pour les œuvres sur papier** (Joanne, 28 nov.) — **publiée, 0.33.0** | Claude | Fait |
| 8 | **Suivi : étape « Certificat »** entre Paiement et Emballage, tuiles d'expédition dans l'ordre (Joanne, 5 déc.) — **publiée, 0.33.0** (`demos/suivi-certificat.html`) | Claude | Fait |
| 9 | **Suivi : numéro de l'œuvre** sur les commandes (Joanne, 10 déc.) — **publiée, 0.33.0** (variante B de Dave : devant l'artiste) | Claude | Fait |

**7, 8, 9 — ce qui est FAIT (codé le 2026-12-19, commit `1f85d7b`, publié dans la 0.33.0) et comment c'est vérifié :**

- **Vérifié** : règle du cadre, 109 contrôles (les deux fichiers miroirs comparés au texte ; quatre
  sabotages détectés) ; comparaison, 25 contrôles sur le vrai `comparerSiteEtApp` extrait de
  `main.js` (trois sabotages détectés) ; contre la vraie boutique publique, lecture seule : 38
  produits « en galerie seulement » reconnus, et les 16 œuvres des types papier/fusain/aquarelle
  du site présentes dans la base sont toutes reconnues sans cadre, aucune fiche « Tableaux »
  prise à tort. Au banc, vraie app sur une copie isolée avec neuf ventes fictives semées dans
  l'ANCIEN schéma : reprise (7 ventes datées sur 9, non rejouée au second lancement, aucune
  vente classée revenue), 17 contrôles d'écriture par `window.api`, clics dans le Suivi, fiche
  de vente (suppression d'un certificat par son bouton), accueil et rapport, de 1024 à 1920 px.
- ⚠ **Pas vérifié** : la lecture des attributs par l'API **v3** (avec clés) contre la vraie
  boutique — Dave n'a pas de clés ; la forme v3 (`attributes[].options`) est celle de la
  documentation WooCommerce, la forme publique (`terms[].name`) est celle essayée. Le rapport
  **imprimé** (PDF) n'a pas été produit. La **base des parents** : une œuvre sur papier dont le
  support est vide ne sera pas reconnue.
- **Ajouté en chemin, non demandé** : l'accueil débordait (voir plus bas) ; les deux rangées de
  ronds côte à côte en page étroite ; `.suivi-ico.artistes`.
- ⚠ **Changement de comportement, dit à Dave le 19 déc. et parti dans la 0.33.0 sans objection** : le calculateur n'ajoute plus les 2 $ à une
  sculpture ni à une reproduction quand une cote ordinaire s'applique (`calculerPrixSuggere` ne
  regardait `estEncadrable` que pour la cote « fixe » ; la facture ne retirait déjà rien).

**Le détail des décisions :**

- **7-A, comparaison** : le site marque ces œuvres par l'attribut de produit « Disponibilité =
  Disponible en galerie seulement » (37 produits le 17 déc. ; en stock, mais non achetables en
  ligne : `is_purchasable: false` dans l'API publique `wc/store/v1`). `comparerSiteEtApp` ne lit
  aujourd'hui que `stock_status` ; l'API v3 ne demande pas les attributs (`CHAMPS_PRODUIT_V3`).
  Règle : réservée + « en galerie seulement » = en ordre ; réservée + achetable en ligne = écart.
- **7-B, cadre** : les types nommés par Joanne (Œuvre sur papier, Reproduction sur papier, Fusain,
  Aquarelle) sont ceux DU SITE. Dans Galeria, `type` ne vaut que Peinture (478), Sculpture (35) ou
  Reproduction (24) : `TYPES_SITE` range le papier, le fusain et l'aquarelle sous « Peinture ».
  Règle acceptée : pas de supplément quand le **support** contient « papier » ou que le **médium**
  est Fusain ou Aquarelle, dans `estEncadrable` des DEUX fichiers miroirs (`src/prix-cadre.js`,
  facture artiste, et `src/app/calcul-prix.js`, calculateur) — sinon le calculateur ajouterait un
  cadre que la facture ne retire plus. Dans la base de Dave, aucune œuvre sur papier n'a de cote
  applicable : la règle ne change aucun montant existant chez lui ; **à vérifier chez les parents**.
- **8, étape Certificat** : nouvelle colonne `ventes.certificat_date`, posée seule quand un
  certificat est produit pour la vente (`daterEtapeCertificat`, `mutations.js`), cochable à la
  main ; supprimer le dernier certificat la remet à faire. Reprise `1g` de `migrations.js` : les
  ventes déjà emballées, envoyées ou terminées reçoivent la date, pour qu'aucune ne revienne en
  cours. ⚠ Marquée dans `meta` (`reprise_certificat_date`), PAS par `PRAGMA user_version` : ce
  compteur est partagé avec `migrer-photos.js` (version 4), qui tourne après. ⚠ `clientServi`
  (`commun.js`) et `VENTE_EN_COURS_SQL` (`requetes.js`) doivent changer ENSEMBLE. Tuiles : chacune
  attend les étapes d'avant (« À expédier » = payée, certifiée, emballée), plus « Certificats à
  produire ». Touche aussi la fiche de vente, l'accueil, le rapport imprimé, le tutoriel et l'aide.
- **8, mise en page** (mesurée dans la démo, à la largeur réelle de la page : fenêtre − 250 px de
  barre − 96 px de marges) : cinq ronds font 420 px. À 1366 px de fenêtre il reste 174 px au titre
  et 124 px au client → facture et date sur DEUX lignes. À 1024 px, les ronds passent sous le
  titre (colonne de fin `minmax(156px, auto)`, sinon les clients ne s'alignent plus). La règle
  étroite devient une requête de conteneur (`container: suivi`, seuil 930 px) et remplace le
  `@media (max-width: 1200px)` de la section Suivi.
- **Accueil** (trouvé au banc) : la carte « Commandes non complétées » ne laisse que 165 à
  300 px aux ronds entre 1101 et 1540 px de fenêtre ; à 60 px l'étape, cinq étapes débordaient
  (quatre aussi sous 1360 px). `.commande-stepper-cycle` : étapes souples, libellé entier, puis
  9,5 px, puis abrégé (`lbl-court`). ⚠ Dans le bloc `@container`, garder le même poids de
  sélecteur que la règle qui cache `.lbl-court`, sinon les abrégés ne s'affichent jamais.
- **Au passage** : `.suivi-ico.artistes` n'a jamais été stylée (tuile « Artistes à payer » sans
  carré de couleur) — corrigée.
- ⚠ **Piège d'outillage** : Electron 42 quitte sans un mot (code 127) quand un argument de la
  ligne de commande a la forme d'une adresse (`file://…`, `about:blank`). Les scripts de capture
  reçoivent un CHEMIN et appellent `loadFile`.

**6. Réservée en rouge — ce qui est fait (2026-11-27, publié en 0.32.0) :**

- **Pastilles** : variante B de Dave. Réservée en rouge clair (`#F7C6C3` / `#900001`), Vendue en gris
  chaud. L'ancien beige reste pour ce qui avertit sans parler de réservation (`--avertissement-*` :
  tâche Sage de la fiche d'œuvre, bandeau « Annuler » du site web).
- **Vendues sur la page Œuvres** : variante 3 de Dave. Le bas de la carte se grise et la pastille
  devient pleine, en grille comme en liste. **La photo ne change jamais** : la mère de Dave se sert
  de la page pour montrer le travail d'un artiste. Le pied de carte est poussé en bas.
- **Comparaison avec le site** (`comparerSiteEtApp`, `main.js`) : réservée + en stock = écart
  (jeton `reservee-en-vente`, consigne « marquez-la épuisée sur le site », pas de changement de
  statut proposé) ; réservée + épuisée = en ordre (avant : on proposait « Vendue »). « Réservée »
  retirée du choix de statut de la comparaison (une réservation demande un client).
- **« Retirée de Google » → « M.A.J. site »** (`ETAPES_GALERIE`, tuile du Suivi, rapport, aide,
  tutoriel). Clé et colonne `google_retire` inchangées.
- **Vérifié** dans la vraie app isolée (copie de la base de Dave, deux œuvres passées réservées, une
  vente fictive, faux site local) : grille, liste, Suivi, fiche de vente, accueil, fiche d'artiste,
  comparaison page et fiche. Fonction de comparaison : 9 contrôles, 0 échec ; l'ancien code en
  échoue 3. ⚠ **Pas essayé** contre la vraie boutique ni sur la base des parents.
- **En-tête de la fiche d'artiste refait** dans la foulée (Dave, variante A de
  `demos/artiste-entete.html`) : deux groupes « À la galerie » / « Historique », chiffres
  cliquables vers la page Œuvres filtrée (`params.statut`, `params.retirees`), « En exposition » en
  violet (jetons `--badge-exposee-*`). Vérifié au banc : clics réservées → 2 œuvres « Filtres :
  Réservée » ; retirée → 1 œuvre, « Retirées seulement » décochable ; zéros grisés et inertes ;
  quatre largeurs (1024, 1180, 1300, 1600 px), sans débordement de la carte. ⚠ Vu au banc à 1180 px,
  **sans lien avec ce changement** : le bloc « Aperçu du catalogue » sous l'en-tête dépasse à droite
  (barre de défilement horizontale).
- **Boutons de la fiche d'artiste hiérarchisés** (Dave, variante B de `demos/artiste-actions.html` ;
  ⚠ `demos/artiste-boutons.html` est la démo de JUILLET sur le menu Documents, ne pas l'écraser) :
  Modifier seul en avant, Documents et Comparer en `.btn-discret`, Archiver/Supprimer dans « ⋯ ».
  Vérifié au banc : Supprimer refusé avec son message (53 œuvres), Archiver → « Désarchiver » dans
  la barre et « ⋯ » ne garde que Supprimer, un seul menu ouvert à la fois, Échap referme.
- **Même règle étendue aux fiches client, vente et œuvre** (Dave ; œuvre = variante 2 de
  `demos/oeuvre-actions.html`), menu « ⋯ » partagé dans `commun.js`, et **confirmation avant
  Vendre / Enregistrer la vente** avec la sortie « Modifier la fiche ». Vérifié au banc : les cinq
  états d'une œuvre (disponible, réservée, vendue à saisir, vendue, retirée), les trois réponses de
  la confirmation, les refus/confirmations de suppression client et vente, archiver/désarchiver un
  client. ⚠ Une œuvre retirée n'offre plus « Vendre » (changement de comportement, signalé à Dave).
  Pas touchée : la fiche d'exposition (« Modifier les informations » + Supprimer rouge).

**1. Cadrage vertical — diagnostic refait au banc le 2026-10-30** (le précédent, tiré de la
seule lecture du code, passait à côté de l'essentiel) :

- Les deux exemples **n'existent pas dans la base de Dave** : ces œuvres ont été créées chez
  les parents depuis le site. Leurs images publiques font **784 × 1600** et **783 × 1600** px.
- **Vrai défaut n° 1, corrigé dans cette branche (non commité) : le cadre tombait à côté de
  l'image.** Il se plaçait par rapport à la ZONE, or l'image y est centrée et la zone fait au
  moins 388 px de large (le texte d'aide). Toute image affichée plus étroite décalait le
  cadre : −47 px à 1600 × 1000, −87 px à 1366 × 728, et sur HEL2063 (249 × 1600) il ne touchait
  **plus du tout** l'image. Correctif : `.toile-recadrage`, qui épouse l'image. Il sert aussi
  aux portraits d'artistes (même fenêtre). Banc : vrai module et vraie feuille de style dans
  Electron, écran comparé au fichier produit, 30 cas sur 5 tailles de fenêtre, 0 échec ;
  le même banc échouait avant le correctif.
- **Vrai défaut n° 2, tranché par Dave le 2026-10-30 : l'image reste ENTIÈRE (fait dans cette
  branche, non commité).** La création depuis le site était le SEUL chemin qui forçait une
  œuvre en carré : **52 % de la toile perdue** sur un format 1:2, signature comprise, et sans
  retour, car `TABLES.oeuvres.colonneOriginale` vaut `null` et l'original était **jeté sans un
  mot**. `modalCreerFiche` (`web-sync.js`) enregistre désormais l'image telle quelle, comme une
  œuvre ajoutée à la main. `recadrerCarre` ne sert plus qu'aux portraits d'artistes.
- **La crainte notée ici auparavant (« toucherait les vignettes partout ») ne tient pas.** Sur
  les 538 photos d'œuvres du poste de Dave, **2 seulement** font 800 × 800 ; **200** sont
  verticales, dont 51 plus hautes que 1:1,5 (HEL2067, 787 × 1600, a la même proportion que
  HEL2260). Les gabarits et la fiche sont en `contain`, les cartes recadrent à l'affichage sans
  toucher au fichier : tout le reste de l'app vit déjà avec ces proportions.
- **Réparer les fiches déjà coupées : une ligne « Image » dans « Comparer avec le site »**, depuis
  la fiche seulement (`ecartImageOeuvre`, `main.js`) : il faut télécharger l'image du site pour
  en juger, impensable pour 500 produits. Elle paraît si la fiche n'a pas d'image, ou si son
  image fait exactement 800 × 800 (la signature de l'ancien cadrage) alors que celle du site
  n'est pas carrée. ⚠ **À faire chez les parents** : reprendre l'image de
  HEL2260, HEL2258 et de toute fiche créée depuis le site. Aucune réparation automatique :
  remplacer une photo reste leur geste.
- **Vérifié** : la vraie application isolée face à un faux site local, 24 contrôles, 0 échec. Le
  même banc sur l'ancien code : 10 échecs sur 12 avant de bloquer. ⚠ **Pas essayé contre la vraie
  boutique avec les clés.**
- **Quatre pièges de ce banc**, à connaître avant le prochain : ① un code copié hors du projet
  ne trouve pas `electron-updater`, et l'erreur s'affiche en fenêtre sur l'écran de Dave.
  `NODE_PATH` n'a pas suffi ; une amorce qui complète `Module._nodeModulePaths` règle la chose.
  ② Au-delà de 260 caractères de chemin, Chromium ne lit plus les photos, alors que `fs` y
  arrive : garder le dossier de données court. ③ Au premier lancement, le tutoriel est ouvert et
  Échap le referme, ce qui renvoie à l'accueil : le fermer d'abord. ④ Après une navigation, la
  fiche précédente reste un instant à l'écran : retirer son bouton avant d'attendre le nouveau,
  sinon on la compare elle, et le « À jour » obtenu ne prouve rien.

**2. Trier et filtrer les clients** : Dave a élargi le signalement (« Mettre les clients par
ordre alphabétique ») le 2026-10-30 au tri et au filtrage, sur la page Clients ET au choix d'un
client dans une vente. Maquette validée « telle quelle » par Dave le 2026-10-30 :
`demos/clients-tri-filtres.html`. Outils communs aux deux écrans dans `src/app/clients-tri.js`.
Le tableau de bord n'affiche aucune liste alphabétique de clients : la page d'où vient le
signalement n'indique donc rien. Trois défauts expliquaient l'impression de désordre, tous réglés :

- **Trié sur le nom, affiché prénom d'abord** (`listerClients`, `nomComplet`) : l'ordre était juste
  mais se lisait Z puis A. Le nom s'écrit maintenant « Nom, Prénom ».
- **`COLLATE NOCASE` ne connaît pas les accents** (mesuré sur SQLite) : `Élie` et `Émond` passaient
  après `Zuniga`, `Cyr` avant `Côté`. Trié en JavaScript avec `Intl.Collator('fr')`, aussi dans
  `voisinsClient`. ⚠ Les autres `ORDER BY ... COLLATE NOCASE` de `requetes.js` (voisins d'artiste
  et d'œuvre, entre autres) gardent ce défaut : hors de cette demande.
- **La vente coupait à 30 clients** (`vente-fiche.js`, `slice(0, 30)`) : sans recherche, les
  suivants étaient invisibles, et rien ne le disait.

- **Ajouts à la maquette, imposés par le vrai code** : un client sans prénom (une entreprise) se
  classe à son nom dans le tri par prénom ; la recherche compare mot à mot, sinon « Bouchard, Zoé »
  tel qu'affiché ne se retrouvait plus ; un filtre de ville ou d'artiste devenu sans objet quand on
  décoche les archivés est retiré ; le montant est celui de la fiche du client, taxes comprises,
  arrondi au dollar ; dans le formulaire de vente, la barre arrête `input` et `change`, sinon trier
  marquait la vente comme modifiée.
- **Vérifié** : la vraie application isolée, 49 clients fictifs, 78 contrôles, 0 échec, ordre
  attendu écrit à la main. Le même banc sur l'ancien code : 16 échecs sur 21. Une copie sabotée
  de 6 façons fait tomber 8 contrôles, dont chacun surveille un sabotage.
- ⚠ **Non mesuré** : la base de Dave ne compte qu'un client et celle des parents n'est pas ici. On
  ignore donc combien de fiches ont une ville, et l'utilité réelle du filtre Ville en dépend.
- ⚠ **Défauts d'avant, vus au banc, laissés tels quels** : le champ de recherche du client paraît
  grisé dans une vente (`.ligne-dossier input` l'emporte sur `.rech-inline`) ; `formaterPrix` écrit
  « 14 256,9 $ », avec une seule décimale, sur la fiche du client ; `pluriel` écrit « 0 clients ».

**3. Suivi, classer un item — publié dans la 0.30.0, le 2026-10-31.** Maquette validée
« telle quelle » par Dave : `demos/suivi-classer.html`. Une invite (« Classer » ou « Retirer du
suivi » / « Pas encore ») s'ouvre quand la dernière étape est cochée dans le Suivi. Depuis une fiche
ou le formulaire, rien n'est demandé : la ligne attend dans le Suivi, avec son bouton.

- **Écart assumé avec le plan** : pas de date de classement ni de reprise des données. Un simple
  drapeau, `ventes.a_classer` et `oeuvres.preparation_a_classer`, défaut 0, levé seulement sur un vrai
  passage « incomplète → complète » (`majClassementVente`, `majClassementPreparation`). Ce qui est
  déjà complet ne peut donc pas revenir, sans `user_version`, et un catalogue rechargé, une
  importation ou une œuvre créée complète n'envahissent pas le Suivi. En contrepartie, un nouveau
  chemin d'écriture de ces étapes doit appeler ces fonctions, sinon la ligne repart sans question.
- ⚠ Colonnes hors de `COLONNES_VENTE` et `COLONNES_OEUVRE` : le formulaire effacerait le drapeau.
- `oeuvresAPreparer({ avecAClasser: true })` pour la seule page Suivi : l'accueil et le rapport ne
  listent que ce qui reste à faire. `VENTE_EN_COURS_SQL` ne change pas, et il est exporté pour que
  les mutations appliquent la même règle.
- **Vu au banc, absent de la maquette** (elle n'a pas de barre latérale) : à 1024 px, la largeur
  minimale de la fenêtre, la colonne du bouton désalignait les étapes des œuvres. Les lignes de
  commande débordaient déjà dans la 0.29.0 et poussaient le bouton hors de vue. Réglé : à moins de
  1200 px, la fin de ligne passe sous les étapes, et les colonnes de texte en `minmax(0, …)` mettent
  un long titre en points de suspension. Le bandeau de tuiles ne dépasse plus non plus.
- L'invite qui paraissait translucide dans mes captures de la maquette était son fondu d'apparition,
  figé par une fenêtre cachée : mesurée opaque une fois le fondu terminé, et vue sans défaut dans
  une vraie fenêtre.
- **Vérifié** : une base créée par la vraie 0.29.0 puis ouverte par le nouveau code, dans la vraie
  application isolée, données fictives, 89 contrôles, 0 échec, de 1600 à 1024 px, réouverture
  comprise. Le même banc sur la 0.29.0 : 21 échecs sur 31 avant de bloquer. Onze sabotages, dont deux
  repris seuls parce que leurs voisins les masquaient, font tous tomber le contrôle qui les surveille.
  Limite de ce banc : les clics passent par `.click()`, pas par une vraie souris. Le paquet publié
  a été comparé au tag : 89 fichiers de `src` sur 89 identiques. La fenêtre « Quoi de neuf » depuis
  la 0.29.0 : 9 contrôles, 0 échec.
- ⚠ **Non vérifié** : la base des parents n'est pas ici, et personne n'a encore essayé l'invite.
  L'installation de la mise à jour elle-même n'a pas été essayée chez eux.

**4. Plusieurs ordinateurs — mis de côté le 2026-11-12.** Le besoin, précisé par Dave le
31 octobre : utiliser Galeria **en voyage**, pendant que des bénévoles gèrent la galerie sans y
toucher, et aussi aux entrées d'œuvres ou chez les artistes. Un seul ordinateur sert donc à la
fois, avec tout Galeria (ventes et clients compris). Partage réseau et OneDrive écartés (pas de
réseau chez un artiste ; SQLite en WAL ne marche pas sur un dossier partagé).

- **Recommandation laissée** : Galeria **seulement sur le portable** ; rien ne reste sur
  l'ordinateur de la galerie, donc rien que les bénévoles puissent ouvrir. Autre voie : un relais
  entre les deux ordinateurs (plus de code, un oubli laisse des données périmées en voyage).
- **À faire dans les deux cas** : (1) réparer les liens PDF — la base garde le chemin **complet**
  des PDF, et un banc du 2026-10-31 a montré qu'après une copie du dossier **ou** le bouton existant
  « Déplacer le dossier », **tous** les liens sont morts et des documents paraissent en double
  (photos, fiches et compteurs suivent) ; (2) une copie complète (base, photos, documents,
  réglages) avec reprise sur un autre ordinateur — les sauvegardes actuelles ne copient que la base.
- À régler avec les parents : Sage reste à la galerie (une vente exige « Créée dans Sage », un
  certificat le numéro de facture Sage) ; disque chiffré et verrou sur le portable ; les clés du
  site sont liées à la session Windows (d'après le code, non essayé).

**5. Cote « prix fixe » — publiée dans la 0.31.0, le 2026-11-12.** Une troisième unité dans les cotes
(`unite: 'fixe'`, `prix_pref: null`), pour l'artiste qui donne son prix œuvre par œuvre. Sur la
fiche de l'œuvre, on tape le prix de l'artiste ; Galeria ajoute 2 $ × (H + L) et remplit le prix
courant (même règle d'auto-application). **Le prix de l'artiste n'est pas stocké** : c'est le prix
courant moins le cadre, la règle même de `prixRegulierPreferentiel` (facture artiste), qui
retire maintenant ce cadre pour ces artistes. Annexe A et calculateur des Outils suivent ; pas de
cadre pour une sculpture ou une reproduction (`estEncadrable`, désormais en miroir dans
`calcul-prix.js`).

- ⚠ **Piège vu sur la première maquette** : redessiner la zone de prix pendant la frappe remettait
  le curseur au début (1234 → 4321). La zone du formulaire est construite une fois, puis seuls ses
  textes changent ; dans les Outils, la case vit hors de la zone de résultat.
- ⚠ Les œuvres déjà au catalogue d'un artiste passé en prix fixe montrent comme prix de l'artiste
  le prix courant moins le cadre : à vérifier une à une chez les parents (dit dans le résumé).
- **Vérifié** dans la vraie application isolée, données fictives : 34 contrôles, 0 échec — fiche
  d'artiste (lecture, éditeur, enregistrement de deux cotes fixes), fiche d'œuvre (frappes
  clavier réelles par CDP dans le prix de l'artiste, le prix et les dimensions ; Réappliquer ;
  sculpture ; nouvelle œuvre), un artiste au pouce linéaire inchangé, annexe A, calculateur des
  Outils, « Masquer le prix préférentiel », et la règle de la facture sur les lignes de la base.
  Le banc a trouvé un vrai défaut, corrigé : la case des Outils restait affichée pour un artiste au
  pouce linéaire. Cinq sabotages (zone redessinée, facture, Outils, annexe sans type, filtre de la
  fiche d'artiste) font tous tomber leur contrôle ; la copie intacte passe. Limites : les clics
  passent par `.click()` ; la base des parents et les œuvres de Pamela Comeau ne sont pas ici.

Neuf versions depuis la 0.22.0 :

| Version | Date | Contenu |
|---|---|---|
| 0.23.0 | 2026-09-21 | Courriel de la facture artiste (brouillon Outlook, PDF joint) + son message modifiable dans les Réglages |
| 0.24.0 | 2026-09-28 | N'importe quel numéro de taxes s'enregistre ; facture artiste au tarif préférentiel |
| 0.25.0 | 2026-09-28 | Une œuvre réservée a sa place sur la fiche de l'artiste |
| 0.26.0 | 2026-10-01 | Prix préférentiel masquable sur les fiches d'œuvre ; brouillons du site ignorés à la comparaison |
| 0.27.0 | 2026-10-02 | Comparaison : confirmer avant, annuler après |
| 0.28.0 | 2026-10-12 | Marquer vendue puis saisir la vente plus tard (file « Ventes à enregistrer ») ; pastille de statut devenue menu |
| 0.29.0 | 2026-10-30 | Trier et filtrer les clients, sur la page et dans une vente ; toiles verticales gardées entières à la création depuis le site |
| 0.30.0 | 2026-10-31 | Le Suivi demande avant de classer ce qui est terminé ; plus de débordement à 1024 px |
| 0.31.0 | 2026-11-12 | Cote « Prix fixe » : prix de l'artiste plus 2 $ par pouce linéaire de cadre |

**Ce qui attend quelqu'un d'autre que le code :**

- ⚠ **L'ouverture réelle dans Outlook n'a jamais été essayée** (Outlook sans profil chez
  Dave) : le premier envoi chez les parents est le vrai test. Repli `.eml` si Outlook ne
  répond pas.
- ⚠ **À regarder au premier lancement de la 0.28.0 chez les parents** : la file **Ventes à
  enregistrer** du Suivi doit être **vide**. Si elle affiche des dizaines d'œuvres, c'est que
  `vendue_le` ne s'est pas comportée comme prévu sur leur base (elle doit rester vide pour
  les 190 œuvres vendues avant Galeria) — à corriger aussitôt.
- ⚠ **La pastille de statut est à voir sur leur écran** : deux défauts d'affichage y ont
  échappé aux bancs le 2026-10-12 (voir plus bas).
- ⚠ **Non vérifié faute de clés** : que `wc/v3/products?sku=A,B,C` accepte la liste
  (comparaison d'un seul artiste). Une sonde de repli couvre le cas contraire.
- **À faire chez les parents** : remplir « Dernier certificat délivré » pour chaque artiste
  qui a des certificats papier ; cocher les trois tâches « côté galerie » des ventes déjà
  livrées. **Chez Dave** : les citations de Pinochet, Smith et Langlais sont recopiées dans
  leur biographie, à corriger à la main.

Le libellé de l'étape Google du suivi est **confirmé tel quel** par Dave (2026-09-11) : ne
plus le lui redemander. Le signalement du 2026-09-24 (affichage du prix préférentiel) s'est
refermé **sans appel** : leur note du 30 septembre disait ce qu'ils voulaient — un réglage
pour le masquer, livré dans la 0.26.0.

> ### ✅ PUBLIÉ DANS LA 0.28.0 — marquer vendue, saisir la vente plus tard (2026-10-12)
>
> Demande des parents. Enregistrer une vente n'exige plus que l'œuvre soit « disponible » :
> le garde-fou de `creerVente` / `modifierVente` regarde maintenant une **vente déjà
> enregistrée** pour cette œuvre, pas l'étiquette de statut. La double vente reste
> impossible.
>
> **Suivi → « Ventes à enregistrer »** : file en tête de l'onglet Actif (+ sa tuile), avec la
> date de mise en vendue et un bouton qui ouvre le formulaire, l'œuvre déjà choisie ; même
> bouton sur la fiche de l'œuvre ; le choix d'œuvre d'une vente les propose
> (`oeuvresListe({ vendables: true })`).
>
> ⚠ **Colonne `oeuvres.vendue_le`** (migration additive), posée par `majVendueLe` à chaque
> passage à « vendu » DANS l'app et effacée en sortant. Sans elle, la file aurait listé les
> **190 œuvres vendues avant Galeria** (catalogue importé avec son historique) au lieu de la
> poignée à saisir — le premier banc l'a montré. ⚠ Volontairement ABSENTE de
> `COLONNES_OEUVRE`, comme `nom_site` : le formulaire l'effacerait à chaque enregistrement.
>
> **La pastille de statut est devenue un MENU** sur la fiche (IPC `oeuvres:maj-statut`,
> `majStatutOeuvre` : `vendue_le` suit, et les photos changent de dossier). Elle reste une
> simple étiquette, infobulle à l'appui, quand une vente est enregistrée ou quand l'œuvre est
> réservée. « Réservée » n'est pas au menu : réserver demande un client.
>
> ### 🟥 DEUX DÉFAUTS D'AFFICHAGE QUE LES BANCS N'ONT PAS VUS (2026-10-12)
>
> Dave a signalé coup sur coup deux défauts du menu de la pastille, tous deux invisibles pour
> mes premiers bancs. À retenir avant d'écrire le prochain :
>
> 1. **Clic sur le chevron** : l'écouteur de fermeture comparait `e.target !== bouton`, or le
>    clic tombe sur le chevron, un **enfant** du bouton — il fermait (phase de capture) puis
>    la bascule du bouton rouvrait. Toujours `bouton.contains(e.target)`.
> 2. **`display: flex` écrase `[hidden]`** : le menu restait affiché en permanence. Il faut
>    `.X[hidden] { display: none; }` — le piège est déjà commenté ailleurs dans `styles.css`.
>
> ⚠ **Leçon de banc** : mesurer ce que l'ÉCRAN montre — `getComputedStyle(el).display` et
> `offsetParent` — jamais l'attribut `hidden`, qui changeait sagement pendant que l'écran ne
> bougeait pas. Et **vérifier le banc en retirant le correctif** : sans la règle CSS, il doit
> tomber en échec (5 échecs sur 6 ici). Un banc qui ne teste que l'ouverture ne prouve rien
> sur la fermeture.
>
> ### ✅ PUBLIÉ DANS LA 0.27.0 — confirmer avant, annuler après (2026-10-02)
>
> Demande des parents relayée par Dave : « une option pour annuler quand on choisit une
> option » dans les comparaisons. Dave a choisi **les deux filets**.
>
> **Avant** : reprendre un prix (tout champ sans fenêtre d'édition) et changer un statut
> demandent confirmation, en montrant « Galeria : … / Site : … ». Le titre et la description
> gardent leur **seule** fenêtre d'édition — elle sert déjà de confirmation, en demander deux
> ferait cliquer sans lire.
>
> **Après** : un bandeau doré (`.sw-annuler`) annonce le dernier geste et offre **Annuler**,
> qui remet la valeur d'avant **et** fait réapparaître la différence dans la liste. Vaut pour
> une valeur seule, un **lot**, un **changement de statut**, sur les deux onglets. Pas de
> minuterie : il tient jusqu'au geste suivant ou jusqu'à la prochaine comparaison.
>
> ⚠ **Un seul geste en mémoire** (`dernierGeste`, dans `web-sync.js` et
> `web-sync-artistes.js`) : assez pour rattraper un clic de travers, sans promettre un
> historique qu'on ne tiendrait pas.
>
> ⚠ **Pas de « Annuler » quand la citation reprise a été retirée de la biographie** (onglet
> Artistes) : remettre la citation ne remettrait pas la biographie. Mieux vaut ne rien offrir
> qu'un retour en arrière incomplet.
>
> ⚠ **`dernierGeste` doit être déclaré AVANT le premier `charger()`** de l'initialisation :
> plus bas dans la fonction, il serait encore dans sa zone morte (`let`) et la vue planterait
> au chargement. Le piège s'est présenté dans `web-sync-artistes.js`.
>
> Bancs : 19 contrôles côté Œuvres (écarts de prix et de statut provoqués exprès, lot de
> 38 valeurs annulé d'un coup), 9 côté Fiches d'artistes.
>
> ### ✅ PUBLIÉ DANS LA 0.26.0 — prix préférentiel masquable, brouillons ignorés (2026-10-01)
>
> Deux demandes des parents (2026-09-30).
>
> **Masquer le prix préférentiel** : Réglages → Application → Affichage
> (`affichage.masquer_prix_preferentiel`). Un écran de galerie est souvent vu par le client
> qui est devant. Coché, la fiche d'œuvre n'affiche que le prix courant — en lecture, dans le
> bloc de prix suggéré, formule comprise, **et sans la mention « (cote courante = préf + 2
> $) »** qui laisserait le déduire de tête. Le calculateur des Outils le montre toujours : on
> y va exprès. Portée choisie par Dave parmi trois options.
>
> **Brouillons du site ignorés** : seuls les produits `status === 'publish'` sont comparés.
> Un brouillon encombrait « Seulement sur le site » et, s'il portait le numéro d'inventaire
> d'une œuvre, la « reliait » en inventant des écarts. La ligne d'information dit combien ont
> été écartés.
>
> ⚠ **Banc utile** : la boutique publique ne sert jamais de brouillon. Le faux serveur relaie
> le vrai site et **injecte** deux produits en brouillon — le seul moyen d'en avoir un à
> comparer.

> ### ✅ PUBLIÉ DANS LA 0.25.0 — les œuvres réservées sur la fiche d'artiste (2026-09-28)
>
> Signalement des parents du 2026-09-27. Réserver une toile la faisait quitter les
> **Disponibles** sans la faire apparaître ailleurs : elle ne restait que dans « Au
> catalogue ». Désormais une case **Réservées** dans l'en-tête (toujours affichée, comme « En
> exposition »), et dans la section Photos la vignette porte l'étiquette **Réservée** avec
> « dont N réservée(s) » au titre du groupe.
>
> ⚠ **Le fichier ne bouge pas de dossier** : `STATUT_VERS_DOSSIER` range toujours `reserve`
> dans `disponible` (`photos-chemins.js`) — la toile est encore à la galerie, et ce
> classement par dossier est la méthode des parents. L'écran dit donc les deux vérités :
> celle du dossier et celle du statut. Un vrai dossier « réservé » serait un autre chantier,
> à leur soumettre d'abord.
>
> Banc sur copie de la base (10 contrôles) : +1 aux réservées, −1 aux disponibles, catalogue
> inchangé, étiquette et mention présentes, retour exact à l'état de départ après « Libérer ».
>
> ### ✅ PUBLIÉ DANS LA 0.24.0 — facture artiste au tarif préférentiel (2026-09-28)
>
> Signalement du 2026-09-16, règle tranchée par Dave le 2026-09-28. Le prix affiché en
> galerie est le prix *courant* : la cote de l'artiste **+ 2 $ par unité** (encadrement).
> L'encadrement étant le travail de la galerie, ce supplément — `2 $ × base`, base = `H + L`
> ou `H × L` selon l'unité de la cote — est **retiré du prix régulier** avant la commission,
> **sans ligne visible** sur le document (choix de Dave parmi trois options).
>
> Nouveau module `src/prix-cadre.js`, ⚠ **copie miroir partielle de `src/app/calcul-prix.js`**
> (même cote applicable, même base) : toute modification de la formule va dans les DEUX.
>
> Jamais déduit : sculptures et reproductions, œuvres sans dimensions, artistes sans cote —
> et garde-fou, quand le supplément atteindrait le prix lui-même (prix saisi à la main, cote
> changée depuis). Le prix de vente sert alors tel quel.
>
> ⚠ **Banc utile** : les montants sont lus **dans le gabarit pendant le rendu** (la fenêtre de
> `genererPdf` est inspectable par CDP le temps de l'impression) — donc exactement ceux qui
> s'impriment, pas une valeur intermédiaire. 16 contrôles du module, 12 dans l'app.
>
> ### ✅ PUBLIÉ DANS LA 0.24.0 — n'importe quel numéro de taxes (2026-09-28)
>
> Demande de Dave : le format canadien exigé (`9 chiffres RT 0001` / `10 chiffres TQ 0001`)
> **empêchait d'enregistrer la fiche**, donc de produire la facture, dès que le numéro venait
> d'ailleurs, d'un ancien régime ou d'une société. La fenêtre de refus disparaît ; il reste
> une **remarque en doré** pendant la saisie (liseré + note sous les champs), jamais un
> blocage. Tout numéro s'imprime tel quel.
>
> ### ✅ PUBLIÉ DANS LA 0.23.0 — le courriel de la facture artiste (2026-09-21)
>
> Lot 6 des demandes du 2026-09-08, puis son prolongement. Après la production d'une facture
> artiste, Galeria propose de **préparer le courriel** ; bouton « Envoyer par courriel… » sur
> la ligne de la facture. **Un brouillon, jamais un envoi** : aucun mot de passe, aucun
> serveur de courriel. Outlook **classique** piloté par COM (script PowerShell, données
> passées par un fichier JSON), repli **`.eml` X-Unsent** (`src/courriel.js`).
>
> Le **message se modifie dans l'app** : Réglages → Documents → « Courriel à l'artiste »,
> objet + message en FR et EN, jetons `{prénom}` `{titre}` `{date}` `{numéro}` (accents et
> casse ignorés, pastilles d'insertion), **aperçu en direct** rendu par `src/courriel.js` sur
> la dernière facture produite, mot inconnu surligné en rouge. Le dialogue commun accepte
> maintenant un `lien` (sortie de côté, résout `'lien'`) : « Modifier le message de base… ».
>
> ⚠ **Un texte resté identique à l'original est enregistré VIDE** : ainsi une amélioration
> future du texte de base profite aux galeries qui n'y ont pas touché. Ne pas « corriger » en
> enregistrant la valeur affichée.
>
> ⚠ **L'ouverture réelle dans Outlook reste à essayer chez les parents.**

> ### ✅ PUBLIÉ DANS LA 0.22.0 — relier un artiste du site (2026-09-07)
>
> **« Relier à une fiche existante »** dans Site web → Artistes : nouvelle colonne `nom_site`
> sur `artistes`, le nom que l'artiste porte **sur le site**. Le rapprochement l'essaie avant
> le nom complet, si bien qu'un artiste qui signe d'un nom d'artiste ne produit plus de fiche
> en double. Renommage facultatif dans le même geste ; lien réversible depuis la fiche.
>
> ⚠ **`nom_site` doit rester ABSENTE de `COLONNES_ARTISTE`** (`mutations.js`) : `modifierArtiste`
> réécrit toutes les colonnes qu'il connaît et effacerait le lien à chaque enregistrement d'une
> fiche. Un banc le vérifie ; ne pas « compléter » la liste.
>
> Vérifié sur une copie de la vraie base et en montant la vraie vue dans un Chromium (douze
> contrôles). Maquette : `demos/relier-artiste-site.html`.
>
> ### ✅ PUBLIÉ DANS LA 0.22.0 — « Dernier certificat délivré » (2026-09-11)
>
> Lot 5 des demandes du 2026-09-08. Colonne `artistes.certificat_dernier` (carte Identité du
> formulaire) : le séquentiel NNN de `{inventaire}-NNN-{Sage}` suit le plus grand entre ce
> champ et les certificats produits ici. **Plancher, jamais compteur.** Règle unique :
> `sequenceCertificatsArtiste` (`requetes.js`). Libellé choisi par Dave : « Dernier certificat
> délivré », **sans** « avant Galeria » — le champ affiche donc le vrai dernier numéro.
>
> ⚠ **Contrairement à `nom_site`, `certificat_dernier` EST dans `COLONNES_ARTISTE`** : le
> formulaire le montre et le renvoie. Tout autre appelant de `modifierArtiste` devra le
> transmettre, sinon il l'effacera (sans dommage pour les numéros déjà produits, mais le
> plancher papier serait perdu). Aujourd'hui, le formulaire est le seul appelant.
>
> ⚠ **La pochette crée le certificat sans fenêtre** : elle pose la question avant le premier
> certificat d'un artiste à la fiche vierge (`premierCertificatAccepte`, `vente-fiche.js`).
>
> **À faire chez les parents** : remplir le champ pour chaque artiste qui a des certificats
> papier, **avant** son premier certificat dans Galeria.
>
> ### ✅ PUBLIÉ DANS LA 0.22.0 — Site web remis en ordre (2026-09-11)
>
> Plus de menu Outils : « Récupérer les adresses » et « Séparer les citations » sont RETIRÉS,
> leur travail se fait seul (adresses à chaque comparaison et avant les cartels ; citation
> retirée de la biographie quand on la reprend du site). À faire à la main : Humberto
> Pinochet, Justina Smith et Isabelle Langlais ont leur citation aussi dans la biographie —
> pour deux d'entre eux, elle ressemble à la première phrase de la bio (extrait du site).
>
> Quatre rangées : en-tête (pastille de connexion) → barre [Œuvres | Fiches
> d'artistes] · Artiste [▾] · Comparer → trois tuiles qui sont les onglets → filtres.
> Pièces communes aux deux onglets dans `web-sync.js` (`enteteSiteWebHtml`,
> `brancherEnteteSiteWeb`, `tuilesHtml`, `barreSelectionHtml`) ; styles `.sw-*`. Maquette :
> `demos/site-web-hierarchie.html`.
>
> ### ✅ PUBLIÉ DANS LA 0.22.0 — comparer un seul artiste (2026-09-11)
>
> Site web → Œuvres : choix « Comparer » (toutes les œuvres / un artiste) + champ Chercher ;
> le même choix sur l'onglet Artistes (filtre d'affichage, sans relecture), qui suit d'un
> onglet à l'autre par `params.artiste_id` ;
> fiche artiste : menu « Comparer avec le site » (Sa fiche / Ses œuvres). Lecture ciblée dans
> `lireProduitsArtiste` (`main.js`) : SKU de ses œuvres, puis la catégorie que portent ces
> produits. Banc : les 23 artistes donnent exactement la part de la comparaison complète.
>
> ⚠ **Non vérifié faute de clés** (elles sont chiffrées dans le profil de Dave, on n'y touche
> pas) : que `wc/v3/products?sku=A,B,C` accepte la liste. Le banc passait par un relais vers
> l'API publique, qui l'accepte. La sonde de repli couvre le cas contraire, en plus lent. **À
> essayer par Dave** : comparer un artiste — si le bandeau annonce ses œuvres reliées, c'est bon.
>
> **Liste du 2026-09-08 close** : le lot 6 (courriel de la facture artiste, puis son message
> modifiable dans les Réglages) est publié dans la 0.23.0 — voir le haut de ce fichier.
> Libellé de l'étape Google : confirmé tel quel par Dave le 2026-09-11.
>
> ### 🟨 TROIS ARTISTES RENOMMÉS À LA MAIN — décision de Dave (2026-09-07)
>
> Avant que la liaison n'existe, les fiches ont été renommées pour épouser le site. La base
> contient donc :
>
> | id | prénom | nom |
> |---|---|---|
> | 16 | *(vide)* | `LO (Laurent Torregrossa)` |
> | 17 | `PAMCOMEAU` | `(Pamela Comeau)` |
> | 18 | `SOFIA` | `(Sophie Lebeuf)` |
>
> **Dave a choisi de les laisser ainsi** (2026-09-07) ; la liaison ne servira qu'aux prochains
> cas. Deux conséquences assumées, à ne pas « corriger » sans le lui demander :
>
> — les listes trient par `nom`, donc `(Pamela Comeau)` et `(Sophie Lebeuf)` se rangent **avant
>   toutes les lettres**, en tête de chaque liste d'artistes ;
> — `Photos\Pam Comeau\` subsiste, orphelin, avec une photo (PAC1645) dont une copie a atterri
>   dans le nouveau dossier sous « … (2).jpg ». Rien n'est perdu.
>
> Pour y revenir un jour : renommer la fiche dans l'app, puis « Relier à une fiche existante »
> à l'écran de synchronisation. Les deux gestes sont nécessaires, dans cet ordre.
>
> ### 🟥 UN PIÈGE À CONNAÎTRE — `currentTarget` après un `await` (2026-09-07)
>
> `e.currentTarget` est remis à `null` dès la fin de la propagation de l'événement :
> **après le moindre `await`, il ne vaut plus rien.** Dans `sync-fiche.js`, « Reprendre la
> valeur du site » ouvrait la fenêtre d'édition du texte (`await`) puis touchait
> `e.currentTarget.disabled` — le geste échouait **avant** l'appel d'import, et le texte que
> les parents venaient de relire était **perdu en silence** derrière « Erreur imprévue ».
> Corrigé en 0.21.1, confirmé par Dave sur son poste.
>
> **Règle : capturer le bouton avant tout `await`**, sans exception. Deux commentaires le
> disaient déjà dans `web-sync.js` et `web-sync-artistes.js` ; il manquait dans
> `sync-fiche.js`. Le reste du renderer a été audité — c'était le seul cas.
>
> **Ce défaut était indétectable à distance** : le filet global du renderer n'écrivait que
> dans la console de développement, donc un signalement de problème ne contenait rien.
> La 0.21.1 fait remonter ces erreurs dans `erreurs.log` (pile + écran en cours), et le
> rapport de « Signaler un problème » les emporte désormais.
>
> ⚠ **Banc utile** : on peut lancer la VRAIE application isolée — `electron .
> --user-data-dir=<temp>` plus un `emplacement.json` dans ce dossier pointant vers un dossier
> de données temporaire — et la piloter par `--remote-debugging-port` + CDP. La base réelle
> n'est pas touchée. Deux précautions apprises à la dure : la première fenêtre inspectable est
> le **splash** (pas de pont `window.api`, faux négatif garanti), et **jamais de
> `taskkill /IM Galeria.exe`** dans un banc — ce nom est celui de l'application installée,
> pas du banc, qui tourne sous `electron.exe`.

> ### ✅ CE QUE LA 0.21.0 A LIVRÉ (2026-09-07)
>
> Quatre ajustements demandés par Dave après avoir vu les cartels de la 0.20.0 :
>
> 1. **L'orientation de la feuille suit le nombre par page.** 10 → portrait (inchangé) ;
>    4, 6 et 8 → **paysage**. Un cartel est large et bas ; en portrait, moins il y en a par
>    page, plus le vide s'accumule en haut et en bas. La case passe de 96 × 85 à
>    **128 × 64 mm** à six par page.
> 2. **La vignette prend la hauteur du texte** (largeur fixe selon le format). Elle grandit
>    donc avec le texte et se retrouve d'aplomb en face de lui — ce qui règle du même coup le
>    **centrage vertical** que Dave avait signalé juste avant.
>
> ⚠ **Deux endroits doivent rester d'accord sur l'orientation** : la règle `@page` que le
> gabarit se pose lui-même dans `remplir()` — elle ne peut pas être conditionnée par une classe
> CSS — et le drapeau `paysage` passé à `printToPDF` par `genererCartelsPdf`. S'ils divergent,
> la feuille et son contenu tournent l'un sans l'autre. Les deux appliquent la même règle
> « format ≠ 10 → paysage ».
>
> L'invariant de la 0.20.0 tient : l'image est en **position absolue** dans sa case, elle ne
> compte pour rien dans le calcul des hauteurs. Vérifié en produisant de **vrais PDF** sur les
> huit combinaisons format × photo (pages exactes, `MediaBox` conforme au sens attendu, écart
> vignette/texte de 0,00 mm, zéro débordement). Maquette : `demos/cartels-paysage.html`.
>
> S'y ajoutent deux ajouts demandés le même jour :
>
> 3. **« Vendues » dans l'en-tête d'un artiste**, et « Ventes » renommée **« Ventes saisies »**.
>    ⚠ Ce sont deux nombres différents : au 2026-09-07 la base compte **165 œuvres au statut
>    « vendu » pour 2 lignes dans `ventes`** (catalogue importé avec son historique). Ne jamais
>    les présenter sous des libellés qui se ressemblent.
> 4. **Bandeau de statistiques en tête de la liste des œuvres**, recalculé sur ce qui est
>    affiché (filtres + recherche), valeur masquée par défaut. Il est dérivé de la liste que
>    `dessiner()` vient de filtrer : pas de requête, pas de recomptage parallèle, donc pas de
>    désynchronisation possible avec ce qu'on voit. Maquette :
>    `demos/entete-stats-oeuvres.html`.
>
> Vérifiés en **montant la vraie vue** dans un Chromium avec les vraies feuilles de style :
> sur cinq combinaisons de filtres, somme des cases = nombre affiché = nombre de cartes
> rendues, et la valeur reste masquée tant qu'on ne clique pas. L'en-tête d'artiste à sept
> cases passe à deux rangées sous 1540 px de fenêtre (contre 1400 px avec six) : c'est la
> case « Valeur dispo » qui descend seule, ce qui reste lisible.

> ### 🟨 CE QUE LE PREMIER SIGNALEMENT DES PARENTS A APPRIS (2026-09-06)
>
> Les outils de soutien de la 0.19.0 ont payé leur écriture **dès leur première
> utilisation**. Le message des parents décrivait un problème ; il en contenait **deux**, dont
> un qu'ils ne voyaient pas.
>
> 1. **Les cartels avec photo s'étalaient sur quatre feuilles.** `flex: 1 1 auto` laissait
>    l'image imposer sa taille naturelle **à l'impression** (pas à l'écran). Corrigé en
>    0.19.1, puis rendu impossible en 0.20.0 : la photo est devenue une **vignette à taille
>    fixe**, aucune image ne peut plus influencer la hauteur d'un cartel.
> 2. **La migration des photos refusait de s'exécuter à chaque démarrage**, en silence — une
>    ligne dans `erreurs.log`, que personne ne lit. Leur base référence des portraits absents
>    du disque, et mon garde-fou bloquait tout. ⚠ Il confondait deux choses : une
>    **collision** (deux photos pour un même chemin) fait perdre une photo et reste
>    bloquante ; un **fichier absent** est un état déjà cassé, désormais sauté et compté.
>
> ⚠ **Il reste des portraits d'artistes absents du disque chez les parents** (au moins
> quatre). La migration les saute, mais les fichiers manquent toujours : à renvoyer, ou à
> nettoyer en base. **Cause non élucidée.**
>
> ⚠ **LEÇON : un gabarit PDF se teste en produisant un VRAI PDF** (Electron + `printToPDF`).
> Le navigateur rend en média « screen » ; le défaut n'existait qu'en média « print ». Banc de
> référence : voir le commit `72794a0`.
>
> La migration des photos a tourné chez Dave (ses chemins sont dans la nouvelle arborescence),
> mais **pas encore chez les parents** — la 0.20.0 sera son premier vrai passage là-bas.
>
> ⚠ **`npm run release`, jamais `node scripts/release.js`** : lancé directement, le script
> échoue sur *« electron-builder is not recognized »* — npm est ce qui met `node_modules/.bin`
> dans le chemin.
>
> Six versions sont sorties du 4 au 6 septembre : la **0.16.0** en a livré trois d'un coup
> (0.14.0 retours d'usage, 0.15.0 Expositions + certificat EN, 0.16.0 catalogue bilingue,
> ordre des numéros, quatre ajustements), puis la **0.17.0** (documents en anglais) et la
> **0.18.0** (photos rangées par artiste) et la **0.19.0** (outils de soutien). Les tags
> intermédiaires n'existent pas, c'est voulu.
>
> **Le chantier bilingue est REFERMÉ** : certificat (0.15.0) → fiches et import des textes
> anglais du site (0.16.0) → présentation, catalogue et pochette de vente (0.17.0).
>
> **Deux vérifications sur PAPIER n'ont toujours pas été faites** et ne peuvent l'être que
> par Dave : une page de **cartels avec photos** imprimée et découpée (l'image tient-elle à
> six par page ? les QR se scannent-ils à 20 mm ?), et un **certificat estampé** (les 4 mm
> gagnés suffisent-ils ?). Les deux sont chez les parents depuis la 0.16.0.

> ### ▶ Où en est le plan de `CLAUDE.md`
>
> | Phase | État |
> |---|---|
> | 1 — Fondations | ✅ en service |
> | 2 — Catalogue | ✅ en service |
> | 3 — Ventes et documents | ✅ en service (sauf la **facture au client**, sans gabarit) |
> | 4 — **Sage 50** | ❌ **jamais commencée** — la seule phase entière qui reste |
> | 5 — Site web | ✅ depuis la 0.13.0, étendue à l'import des textes anglais |
>
> Hors plan, nés de l'usage : les **expositions** et tout le **bilingue**.
>
> **Recommandation pour la suite : le chantier des PHOTOS** — dernier vrai manque au
> quotidien, et le plus risqué (voir plus bas). À faire à tête reposée, pas en fin de
> session.

### Les outils de soutien (0.19.0) — ce qu'il faut savoir pour y revenir

**Le besoin de Dave, dans ses mots (2026-08-24) :** « me synchroniser sur leur DB, pour
troubleshooter et voir ce qu'ils voient, mais de chez moi » et « un bouton sur la page, qui
permet de m'envoyer une demande concernant un problème à cet endroit ».

**⚠ Décisions à ne pas défaire :**
- **Une copie ponctuelle, PAS une synchronisation.** Un lien permanent ferait sortir des
  données en continu, sans que les parents sachent quand. Ici, c'est un geste conscient, à
  leur initiative, dont ils voient le contenu avant l'envoi.
- **Pas d'envoi automatique par courriel.** Ça exigerait d'embarquer un mot de passe dans
  l'installateur, extractible par quiconque a le `.exe`. Refusé, et Dave l'a accepté.
- **Pas d'écran « Signalements reçus » dans Galeria** : Dave **n'utilise pas l'application**.
  Une première conception le prévoyait — abandonnée pour cette raison.
- Piste écartée mais valable si le courriel déçoit : un **dossier partagé** (OneDrive est
  actif sur les deux machines). L'app n'écrirait que dans un chemin configuré — aucun secret,
  aucun serveur. Elle demanderait d'assouplir `CLAUDE.md` §3, ce qui se défend : la ligne
  réelle du projet est « aucune donnée PERSONNELLE ne sort », comme pour la synchro du site
  et l'API Claude.

**Copie pour le soutien** (`src/db/copie-soutien.js`, *Réglages → Données*). Trois garde-fous,
tous éprouvés : ⚠ une **table non classée fait échouer la copie** (`verifierCouverture`) —
sans lui, une table ajoutée plus tard partirait par défaut ; les **clés étrangères restent
actives** (elles ont attrapé un ordre de suppression erroné de ma part — voir
`ORDRE_SUPPRESSION`, les enfants d'abord) ; et un **`VACUUM` + contrôle du fichier produit**,
sans quoi les lignes supprimées resteraient **lisibles dans les pages libérées**.
Vérifié par **témoins** : des chaînes uniques plantées dans un client et une vente, absentes
des octets du fichier produit — avec un contrôle qu'elles étaient bien présentes à la source.

**Signalement** (`src/soutien-rapport.js`, `src/app/aide.js`). Le bouton **?** déplie deux
choix (variante B, choisie par Dave). La **configuration n'est pas jointe du tout** : plus sûr
qu'une liste d'exclusions qu'un ajout futur rendrait incomplète. Rapport ≈ 350 caractères,
sous la limite d'un `mailto`. Filets : texte systématiquement dans le presse-papier, bouton
« Enregistrer le fichier », troncature annoncée au-delà de 1800 caractères.

**⚠ LEÇON DE MÉTHODE.** Le menu du bouton **?** est sorti déplié en permanence :
`display: flex` écrasait la règle `[hidden]` du navigateur. Mon banc ne l'avait pas vu parce
qu'il définissait **sa propre feuille de styles** (`[hidden]{display:none!important}`) au lieu
de charger celle de l'app. **Un banc d'interface doit charger `theme.css` et `styles.css` et
mesurer `getComputedStyle`**, pas l'état d'une propriété JavaScript.

**Maquettes** : `demos/outils-soutien.html`, `demos/bouton-aide-deux-choix.html`.

### Le chantier photos (0.18.0) — ce qu'il faut savoir pour y revenir

**⚠ LE CONSTAT QUI A TOUT CHANGÉ.** La note de reprise disait « tout est à plat » : **c'était
faux**. Les photos d'œuvres étaient déjà classées par artiste, et base et disque se
répondaient parfaitement (506 œuvres, 506 photos, 0 manquante, 2 orphelins). **Mesurer avant
de concevoir** a évité de bâtir une migration pour un problème inexistant.

**⚠ POURQUOI LE CLASSEMENT PAR STATUT EST NON NÉGOCIABLE.** J'avais recommandé de ne PAS
classer sur le disque (coût d'entretien : chaque vente déplace un fichier). Dave a tranché :
**la méthode de suivi actuelle des parents repose sur l'emplacement des photos** — un fichier
rangé dans « vendu » est leur façon de savoir qu'une toile est vendue. Ce n'est pas
décoratif. Ne pas « simplifier » ça un jour.

**Arborescence** (`src/photos-chemins.js`, source unique de la règle) :
`Photos\<Artiste>\Oeuvres\<disponible|en exposition|vendu|retiré>\`, `\Portraits\originaux\`,
`\Divers\`, plus `Photos\_non-rattachés\`. Un seul dossier par artiste — Dave a explicitement
refusé les deux racines `artistes\` + `oeuvres\` (« il y a des doublons »).

**Décisions de Dave :** « réservé » va dans `disponible` (la toile est encore là) ; `retiré`
(archive) l'emporte sur le statut ; **`Divers` n'est pas un fourre-tout pour orphelins** mais
un endroit où déposer d'autres photos de l'artiste (vernissage, atelier) — créé pour tous,
même vide ; les sept sous-dossiers sont créés même vides.

**Migration** (`src/db/migrer-photos.js`, `user_version = 4`) : plan calculé avant toute
modification → copie → vérification SHA-256 → suppression → **base réécrite en dernier**, en
une transaction → journal `photos-migration-<ts>.json` + `annulerMigrationPhotos()`.
Éprouvée sur copie : 542 fichiers, 0 perdu, 0 altéré, **aller et retour**.

**⚠ RÉCONCILIATION, PAS CROCHETS** (`src/db/photos-ranger.js`) : le statut change à
**quatorze endroits**. Plutôt que d'en brancher quatorze — en oublier un ne se verrait
jamais —, on compare l'emplacement réel à l'emplacement attendu. Lancé **à chaque démarrage**
(filet) et après chaque action (immédiateté). Appelé depuis les **gestionnaires** de
`main.js`, donc **hors transaction** : un déplacement n'est pas annulable par un `ROLLBACK`.
**Jamais bloquant** : un fichier verrouillé ne doit pas faire échouer une vente.

**Section Photos** (`src/photos-artiste.js` + `artiste-fiche.js`) : lister, ajouter dans
Divers, copier dans le presse-papier (`nativeImage`, pas le chemin), enregistrer ailleurs,
ouvrir le dossier. **Pas de suppression** — Dave n'en a pas demandé, et un bouton destructeur
à côté d'un bouton de copie sur des vignettes identiques est une mauvaise idée.

**Maquette** : `demos/photos-organisation.html` — ⚠ elle porte un bandeau de correction :
sa recommandation initiale (option B) a été écartée.

### Les documents en anglais (0.17.0) — ce qu'il faut savoir pour y revenir

**Décisions de Dave (2026-09-04) :** prix au format québécois **dans les deux langues**
(`2 400 $`), pour la cohérence entre documents ; **annexes A en français** (consignation
signée avec des artistes québécois) ; **guide de l'acheteur déjà rédigé bilingue**, donc un
seul fichier dont seul le nom suit la langue.

- **Où se choisit la langue** : bascule FR/EN en tête du menu *Documents* de la fiche
  d'artiste (présentation + catalogue seulement), et **fenêtre de choix** à la production
  d'une pochette de vente, préréglée sur la langue de la vente. La bascule du menu **revient
  au français à chaque ouverture** ; le choix de la pochette **ne modifie pas la vente**.
- **Dictionnaires** dans `src/pdf.js` : `LIB_DOC` (libellés), `MEDIUMS_EN`, `SUPPORTS_EN`,
  `traduireTerme`, `dimensionsSelonLangue`, `titreDArtiste(type, langue)`.
  ⚠ **Correspondance sur la chaîne ENTIÈRE, jamais mot à mot** : les valeurs sont saisies à
  la main et composées (« Bauxite/acrylique et coke (charbon) »). Sans correspondance, le
  français est conservé. Mesuré : **supports 409/409 (100 %), médiums 477/495 (96 %)**.
- **Repli** : une section sans version anglaise sort en français ;
  `preparerDonneesPresentation` remonte la liste dans `replis`, affichée après coup.
- ⚠ **Piège du cache** : `presentation_path` / `presentation_sig` ne concernent QUE le
  français. La version anglaise produit toujours un fichier distinct et n'y touche jamais,
  sinon la prochaine présentation « française » ressortirait le PDF anglais.
- ⚠ **Piège des noms de fichiers** : `nomFichierPochette()` sert **à la fois** à écrire les
  fichiers et à les retrouver (`cheminPochetteSiExiste`). Les deux côtés doivent toujours
  passer par elle avec la même langue, sinon le lien « ouvrir la présentation de la
  pochette » se casse. Les pochettes anglaises produites avant gardent les anciens noms
  français : les régénérer suffit.
- **La pochette n'était anglaise qu'à moitié** (corrigé) : le certificat était créé sans
  langue, la présentation toujours produite en français, et la fiche de l'œuvre (page 2 de
  la lettre) gardait ses libellés français sous le titre *The artwork*.

> **⚠ Piège de publication, vécu le 2026-09-04.** `npm run release` lancé depuis un
> worktree `.claude/worktrees/` échoue avec *« Cannot compute electron version from
> installed node modules »* : le worktree n'a pas de `node_modules`. Pire, son
> `package.json` est resté à une vieille version — on aurait publié un code périmé si le
> build avait abouti. **Toujours `cd F:\Galerie\Automatisation\GalerieApp` d'abord.**
>
> **`npm run release` ne bump pas la version** : il lit `package.json` et pose le tag
> correspondant. La séquence complète est `npm version minor --no-git-tag-version` →
> `git commit -am "chore(release): vX.Y.0"` → `git push origin master` → `npm run release`.

### Le catalogue bilingue (→ 0.16.0) — ce qu'il faut savoir pour y revenir

**Décisions de Dave (2026-09-04) :** bascule FR/EN, **pas** de côte-à-côte ; les œuvres sans anglais restent **vides** avec le bouton de traduction ; on **garde `claude-opus-5`** pour la traduction.

- **Colonnes** : `artistes.citation_en / biographie_en / demarche_en / curriculum_en`, `oeuvres.description_en`. Ajout additif via `COLONNES_ATTENDUES` (`migrations.js`), pas de reconstruction de table.
- **Importation depuis le site** — `web:importer-anglais` (`main.js`), bouton dans l'écran de synchro des œuvres. Lit le site en `?lang=en` par l'**API Store publique + `wp/v2/portfolio`**, donc **sans clé REST**. Artistes rapprochés par nom, œuvres par SKU = n° d'inventaire. **Ne remplit que ce qui est vide**, ne touche jamais au français, ne remonte rien vers le site. `decouperSectionsArtiste` reconnaît les intitulés anglais (*Biography*, *Artist's statement*, *C.V.*) — **testé sur le site réel : 21/21 artistes, 3 sections, 2 langues ; 510 produits anglais lus.**
- **Bascule FR/EN** — dans la barre d'onglets de la carte *Présentation* (fiche d'artiste) et à côté du titre du bloc *Description* (fiche d'œuvre). Pastille dorée = une version anglaise existe ; EN pâli = aucune, mais cliquable. Le bouton « ⤢ » suit la langue.
- **⚠ PIÈGE MAJEUR, corrigé — ne pas le réintroduire.** `modifierArtiste` et `modifierOeuvre` réécrivent **toutes** les colonnes depuis le `FormData`. Les champs de la langue masquée doivent donc **rester dans le formulaire** (`display:none`, jamais retirés du DOM), sinon enregistrer en anglais vide le français. **Vérifié au banc : un `<textarea>` masqué en CSS part bien avec le `FormData`.**
- **Traduction assistée** — `src/app/traduction.js` (module partagé), `ia:traduire` → `traduireVersAnglais()` dans `src/ia.js`. Modèle isolé dans **`MODELE_TRADUCTION = 'claude-opus-5'`**, `effort: 'low'`. Elle **propose** : remplit le champ, ne l'enregistre pas ; confirme avant d'écraser un texte anglais existant. Clé chiffrée dans le coffre Windows. Coût mesuré : **1 à 2 ¢ par texte**, ~1-2 $ pour tout ce qui manque au catalogue. ⚠ `claude-haiku-4-5` refuserait le paramètre `effort` s'il fallait descendre un jour.

### La fonction Exposition (0.15.0) — ce qu'il faut savoir pour y revenir

- **Nouveau statut `exposee`.** Son ajout a demandé une **reconstruction de la table `oeuvres`** (SQLite ne modifie pas un `CHECK`). Voir `ajouterStatutExposee()` dans `migrations.js` : part du `CREATE TABLE` réel, ne remplace que la contrainte de statut, compare les lignes et vérifie les clés étrangères avant de valider, annule sinon. Garde `user_version = 3`. **Testée sur une base reconstituée de 40 œuvres / 43 colonnes : 8 mesures identiques avant/après.**
- **Tables `expositions` et `exposition_oeuvres`.** La colonne **`statut_avant`** est le cœur : elle mémorise l'état de l'œuvre au départ pour le lui rendre à la clôture. ⚠ Ne pas simplifier en « tout remettre à disponible ».
- **Règle non négociable :** une œuvre **vendue** pendant l'exposition n'est jamais ramenée en arrière (`rendreOeuvres()` dans `mutations.js`). Idem si son statut a été changé à la main : on respecte.
- **Cartels** : `gabarit-cartels.html` + `genererCartelsPdf()` dans `pdf.js`. 10 par page par défaut. Le code QR vient de `url_site` via `src/qr.js` (`qrcode-generator`, JS pur, zéro dépendance, SVG vectoriel, hors ligne).
- **`url_site` se remplit** par « Récupérer les adresses du site » (écran de synchro des œuvres) : rapproche par numéro d'inventaire = SKU via l'**API Store publique de WooCommerce**, donc **sans clé REST**. 510 produits lus sur le site réel lors du test.

> **Où travailler :** dossier principal `F:\Galerie\Automatisation\GalerieApp`, sur `master`. Seul endroit avec `node_modules` : l'app ne démarre pas depuis un worktree `.claude/worktrees/` et `npm run release` y échoue.

> **Règle de publication (2026-08-27) : la fenêtre « Quoi de neuf » est OBLIGATOIRE à chaque version.** Les diapos sont rangées **par version** dans `VERSIONS` (`src/app/nouveautes.js`), la plus récente en tête ; on **n'efface jamais** les anciennes — elles servent à qui a sauté une mise à jour, les nouveautés s'empilent alors dans l'ordre chronologique. `npm run release` **refuse de publier** si la version en tête ne correspond pas à `package.json`. Voir `CLAUDE.md` §13.

### ▶ Prochaine étape

0. **LANCER L'APP — le plus urgent.** Le premier démarrage exécute la migration des photos (539 fichiers), déjà publiée chez les parents. Puis, dans l'ordre : vérifier dans l'Explorateur qu'une **vente déplace bien la photo** de `disponible\` vers `vendu\` ; essayer la **section Photos** (ajouter dans Divers, copier, enregistrer) ; cliquer sur le bouton **?** pour voir le menu à deux choix ; produire une **copie pour le soutien** (Réglages → Données) et vérifier le bilan affiché.
1. **Vérifications sur PAPIER, pas encore faites** : une page de **cartels avec photos** imprimée et découpée (l'image tient-elle à six par page ? les QR se scannent-ils à 20 mm ?) et un **certificat estampé** (les 4 mm gagnés suffisent-ils ?). Claude ne peut ni l'un ni l'autre.
2. ~~**La présentation et le catalogue en anglais**~~ — **FAIT et PUBLIÉ dans la 0.17.0.** Le **chantier bilingue est refermé** : le certificat (0.15.0), les fiches et l'import (0.16.0), la présentation, le catalogue et toute la pochette (0.17.0). Voir la section dédiée plus haut. Maquette : `demos/documents-en-anglais.html`.
3. **Reste de la liste de retours des parents du 2026-08-25** :
   - ~~**Photos**~~ — **FAIT et PUBLIÉ dans la 0.18.0**, mais **jamais lancé sur des données réelles**. Voir « Le chantier photos » ci-dessous.
   - ~~**Copie expurgée**~~ — **FAIT et PUBLIÉ dans la 0.19.0.** Voir « Les outils de soutien » ci-dessous.
   - ~~**Bouton « Signaler un problème »**~~ — **FAIT et PUBLIÉ dans la 0.19.0.** ✅ **La liste de retours des parents du 2026-08-25 est ENTIÈREMENT LIVRÉE.**
   - ~~**Filtrer par numéro**~~ — **CLARIFIÉ ET FAIT (2026-09-04).** La demande n'était pas un filtre mais un **ordre d'affichage** : voir les toiles d'un artiste dans l'ordre de leurs numéros d'inventaire, pour suivre une liste facilement. Voir le point 4 ci-dessous.
4. **Ordre naturel des numéros d'inventaire — FAIT et PUBLIÉ dans la 0.16.0.** Les numéros mêlent lettres et chiffres de longueur variable (`CLB565`, `CLB1236`, `HUP99`, `HUP1069`) ; un tri de texte plaçait `CLB565` **après** `CLB1236`. **Mesuré : 6 artistes sur 20 avaient une liste mal ordonnée.** SQLite ne sait pas trier ainsi (`COLLATE NOCASE` reste alphabétique) → tri en JavaScript après la requête, via `Intl.Collator(numeric:true)`.
   - `trierParInventaire()` + `comparerInventaire()` dans `requetes.js`, appliqués aux **5 requêtes** qui prétendaient trier par numéro : catalogue imprimé, Annexe A (par artiste et par ids), œuvres d'une exposition (donc **l'ordre des cartels**), œuvres éligibles à une exposition.
   - Nouveau choix **« N° d'inventaire »** dans le menu *Trier par* de la liste des œuvres (`oeuvres-liste.js`), artiste d'abord puis numéro.
   - ⚠ **Le comparateur existe en double** (`requetes.js` côté principal, `oeuvres-liste.js` côté interface) : les processus ne partagent pas de module. Commentaires croisés en place — **les modifier ensemble**.
   - Une œuvre **sans numéro** passe en fin de liste (fiche à compléter, pas début de série).
5. **Ajustements demandés le 2026-09-04 — FAITS.** Maquette : `demos/ajouts-photos-et-cadre.html`.
   - **Photo sur les cartels** (case à cocher) + **code QR optionnel**. Cocher « photo » **refait la liste des formats** : 8 et 10 disparaissent (96 × 51 mm ne contient pas d'image lisible), il reste 2/4/6 avec **6 par défaut**. Disposition **verticale** — photo en haut, texte et QR dessous ; l'horizontale a été écartée (24 mm d'image, titre cassé en trois lignes). Le QR et la photo ne sont calculés que s'ils sont imprimés. Rendu vérifié sur 7 vraies œuvres, 8 cas mesurés.
   - **Compteur « En exposition »** dans l'en-tête de la fiche d'artiste (`stats.exposees`), en rouge, toujours affiché même à zéro.
   - **Photo sur la facture artiste**, à gauche du bloc de calcul — un espace déjà vide. **Mesuré : le bloc de calcul ne bouge pas d'un pixel** avec ou sans photo, donc aucune facture ne passe sur une 2ᵉ page.
   - **Cadre du certificat** : marge du papier 12 → **8 mm** (l'estampe se pose **en bas à droite** et mordait sur le filet). Mesuré à 8 mm sur les trois côtés, sans débordement. ⚠ Ne jamais descendre sous 6 mm.
6. **Cote « hors normes » : une collision de vocabulaire subsiste.** La case `cote_hors_normes` (« prix saisi à la main, aucune cote ») coexiste avec la taille de cote « Hors normes » (0.14.0). Dave n'avait pas de préférence ; renommer la case en « Prix fixé à la main (aucune cote) » **n'a pas été fait**.
7. Feuille de route : **Phase 4 — Sage 50**, **cadre de tests** (dette technique), **chiffrement** (PARQUÉ, reco = BitLocker d'abord).

### ✅ v0.12.0 PUBLIÉE (2026-08-09) — trois corrections d'usage

Publiée sur GitHub Releases (tag `v0.12.0`), poussée sur `origin/master`, auto-update actif pour les parents. **Trois corrections issues de l'usage, codées et confirmées par Dave dans l'app.** Détail dans `CHANGELOG.md` (entrée `0.12.0`).

### ✅ v0.13.0 PUBLIÉE (2026-08-10) — Phase 5, synchronisation avec le site web

Gros chantier **fonctionnellement complet**, publié sur GitHub Releases (tag `v0.13.0`), poussé sur `origin/master`, auto-update actif pour les parents. Détail complet dans `CHANGELOG.md` (entrée `0.13.0`). **À confirmer par Dave dans l'app** (Claude ne capte pas la fenêtre Electron). En résumé :

- **Site du client = WooCommerce + WordPress** (`galerievieuxstjean.com`). Accès **lecture seule**. Clés REST WooCommerce chiffrées dans le coffre Windows (Réglages → Site web). Les **artistes** sont un type WordPress **`portfolio`**, lus par l'**API publique `wp/v2/portfolio` (sans clé)** ; le **`gvsj/v1`** (plugin maison) ne sert pas.
- **Œuvres** : rapprochement par SKU = n° d'inventaire ; comparaison titre/description/prix/statut ; reprendre (édition avant remplacement) / garder (mémorisé, tables `web_sync_ignore*`) ; filtres, lot ; onglets (Différences / Seulement app / Seulement site) ; créer fiche depuis le site, corriger SKU, retirer/vendre/supprimer.
- **Artistes** : rapprochement par nom ; comparaison **citation / bio / démarche / C.V. / photo** ; contenu du site **découpé par sections** (`decouperSectionsArtiste`), **C.V. tableau → « année — description »**. Nouveau **champ `citation`** (colonne + fiche) et bouton **« Séparer les citations »** (transition automatique depuis le site). Modale d'aperçu artiste/œuvre. Bouton **« Comparer avec le site »** sur chaque fiche (module `src/app/sync-fiche.js`).
- **À-côtés** : fenêtre d'ouverture 900→1000 px, icône « Site web » dans Réglages, module **« Quoi de neuf »** à l'ouverture (`src/app/nouveautes.js`), **aide** enrichie (catégorie « Site web & synchronisation »).
- **Pièges/décisions notés** : `e.currentTarget` devient `null` après un `await` (capturer le bouton avant) ; les bancs d'essai de lecture publique du site sont dans le scratchpad (non commités). Fichiers clés : `src/web/woocommerce.js`, `src/app/vues/web-sync.js` + `web-sync-artistes.js`, `src/app/sync-fiche.js`.

**Reste à confirmer par Dave dans l'app** (Claude ne capte pas la fenêtre Electron) puis livrer. **Bloc `#4` de la feuille de route (« tirer depuis le site ») est donc réalisé** — et même au-delà (deux sens de comparaison, artistes, fiches individuelles).

1. **Clic droit — Couper / Copier / Coller / Tout sélectionner** partout dans l'app + l'éditeur de document. Corrige l'impossibilité de coller à la souris (le menu applicatif est désactivé en prod, ce qui avait supprimé « Coller »). Nouveau module partagé `src/menu-contextuel.js` branché sur `main.js` et `pdf.js`.
2. **N° d'inventaire sur les cartes d'œuvres** (vue grille), en petit sous l'artiste. `oeuvres-liste.js` (`carteGrille`) + `.oeuvre-carte-inv` dans `styles.css`. Démo `demos/oeuvre-carte-inventaire.html`.
3. **Annexe A de retrait → retire réellement les œuvres**, avec confirmation. La modale d'annexe de la fiche artiste (`ouvrirAnnexeModale`, type `retrait`) appelait le PDF sans retirer les œuvres ; elle propose désormais le retrait (`oeuvresRetraitLot`, vendues ignorées, réversible) puis rafraîchit la fiche. `src/app/annexe.js` + `artiste-fiche.js`. Le retrait **en lot** depuis la liste était déjà correct.

**Reste sur la même demande — #4 « tirer les infos depuis le site » : NON commencé, bloqué hors code.** C'est le début de la **Phase 5 (Web)** et il faut d'abord les **clés REST WooCommerce** de la personne qui gère `galerievieuxstjean.com` + confirmer la plateforme. Sens « tirer » (lecture seule) d'abord, à la demande de Dave. Prochaine action possible : maquette de l'écran « comparer/tirer depuis le site » pour fixer les zones concernées (titre, description, prix, image, statut). Voir `A-VALIDER.md` (« Intégrations externes »).

### Ce qui est fait (livré en 0.11.0)

- **Sécurité — verrou léger** (`141f41f`, `6009cab`, `0c75244`) : code 4–6 chiffres (empreinte scrypt, jamais en clair), écran de déverrouillage à pavé numérique, inactivité/blur, **question de secours** pour un code oublié. Correctif du pavé numérique (NumLock). **Confirmé.** *Le volet chiffrement reste PARQUÉ* (voir la section ③ Sécurité plus bas — décision de Dave, défaut de fond du plan d'origine).
- **Retours d'usage** (voir la section dédiée plus bas pour le détail) : lettre de remerciement remaniée (logo, date à gauche/bas, signature à droite avec espace manuscrit, site web, pied allégé), compteur d'accueil = **œuvres disponibles**, menu **Documents** sur la fiche artiste, **Réglages** en barre latérale (7 catégories, profil galerie fondu dedans, catégorie **Finances**, sélecteur de logo), **édition des documents** (bouton « Modifier ce document… », **saut de page** dans l'éditeur, Démarche/Curriculum sur pages neuves, certificat non écrasé, édition depuis la section Documents), **barre latérale** aussi pour **Documents** (par type) et **Outils** (2 calculateurs), et **typographie française** (espaces insécables) sur **tous** les gabarits.
- **#1 Dossier de données — choisir et déplacer l'emplacement (dernier lot du chantier, LIVRÉ 2026-07-24, confirmé par Dave)** : commits `42988fd` (Pas A, papier d'adresse dans `userData`), `db3c509` (Pas B, moteur `src/db/deplacer-donnees.js`), `6db2c69` (Pas C-1, branchement démarrage + IPC), `e3aa8f8` (Pas C-2, écran Réglages → Données), `7581a99` (défaut = dossier personnel). Carte « Dossier de données Galeria », avertissement OneDrive + suggestion locale, « Déplacer le dossier… » (sauvegarde d'abord → déplacement au redémarrage base fermée, renommage même disque / copie vérifiée autre disque) et lien « Indiquer à Galeria où les retrouver ». Détails dans la section « Retours d'usage » plus bas.
- **Outils complémentaires (page Outils) — 4 calculatrices (LIVRÉ 2026-07-25, confirmé par Dave)** : commits `014ced2` (Taxes), `60a8020` + `cd14433` (Conversion + correctif fetch), `0c77956` (Plan de versements), `40eacb4` (Expédition). Barre latérale groupée (« Liés au catalogue » / « Calculatrices rapides »). **Taxes** (ajouter/retirer, province ; Québec = Réglages, autres = `config.outils.taxes_provinces`). **Conversion** (longueur/poids/devise ; taux **Banque du Canada** via `src/taux-change.js`, repli hors-ligne, `config.outils.taux_change_*` ; EUR inclus). **Plan de versements** (échéancier, dernier versement ajusté, bouton copier via IPC `outils:copier-texte`). **Expédition** (poids estimé, facteurs `config.outils.expedition`, avertissement « à calibrer »). Tout en direct, aucune écriture base, aucun PDF. Réutilise les styles existants + `.cat-groupe`. Démo `demos/outils-complementaires.html`. Aussi : `442c611` corrige l'avertissement Node 24 DEP0190 dans `scripts/release.js`.

### ▶ Prochaine étape (contexte du 2026-07-25 — PÉRIMÉ, voir le bloc Reprise en tête)

> **Note (2026-08-10) :** cette section date d'avant la Phase 5. **La Phase 5 (Web) est faite et publiée en v0.13.0.** Se fier au bloc « ▶ Prochaine étape » en **tête du document**. Conservé ci-dessous pour l'historique.

La 0.11.0 clôt la séquence **reproductions → robustesse → sécurité (verrou) → retours d'usage → dossier de données → outils**. Rien n'est en cours. Options pour la suite, dans l'ordre de la feuille de route :

1. **Phase 5 — Web (WooCommerce)** *(prochaine sur la feuille de route)* : publier une œuvre vers la boutique depuis l'app, la marquer vendue/retirée au moment de la vente, sans ressaisie. Décision déjà prise : seules des infos publiques de catalogue traversent (titre, description, prix, image, statut) ; **aucune donnée client/vente ne sort**. **À confirmer avant de bâtir** : plateforme et accès (clés REST WooCommerce, à fournir par la personne qui gère le site — `galerievieuxstjean.com`). Voir `CLAUDE.md` §7 et `A-VALIDER.md` (« Intégrations externes »).
2. **Phase 4 — Sage 50** : fichier d'import CSV des ventes (importé par les parents) + lecture ODBC seule. **Jamais d'écriture dans Sage.** Lourd ; commence par déterminer la config Sage chez eux. Voir `CLAUDE.md` §8.
3. **Volet chiffrement de la base** (Sécurité, **PARQUÉ**) : à ne relancer qu'avec l'accord de Dave et **après avoir lu « Pourquoi le chiffrement a été parqué »** plus bas (défaut de fond du plan d'origine ; reco = **BitLocker d'abord**, puis option C désactivée par défaut).
4. **Cadre de tests** (dette technique) : le projet n'en a pas ; tout passe par des bancs d'essai jetables. Chantier à proposer.

**Petites choses à faire par Dave (hors code)** : peser 2-3 œuvres pour **calibrer les facteurs de poids d'expédition** (`config.outils.expedition`) ; valider la **table des taxes des autres provinces** avec le comptable. Voir `A-VALIDER.md` (section « Outils complémentaires »).

**Livraison** : le modèle est désormais **l'auto-update** — quand un nouveau chantier sera prêt, Dave montera la version, `git push origin master`, `npm run release` (ses gestes, rien vers l'extérieur sans son accord).

### Points de méthode / dette technique (à proposer, non planifiés)

- **Pas de cadre de tests** dans le projet : tout est vérifié par bancs d'essai jetables (module Node + vraie fenêtre Electron pilotée par `sendInputEvent`/`executeJavaScript`). Les nombreux allers-retours sur la mise en page d'Outils montrent la valeur d'un vrai cadre. **Chantier à proposer.**
- **Piège UI récurrent** : les pages à barre latérale ont DEUX barres imbriquées (app ~250 px + page 236 px). Défaut sûr pour les cartes d'un panneau = **6/6 égal** (prouvé sur Réglages) ; éviter les ratios déséquilibrés. Et penser au `max-width` : `.vue-fiche` vaut 820 px par défaut, les vues à barre latérale doivent l'annuler (`.reglages-vue, .outils-vue { max-width: 1180px }`).

### Le chantier de robustesse (audit du 2026-07-06) — TERMINÉ

Audit complet en 7 axes, rapport priorisé, puis correction **par lots approuvés un à un** par Dave (sa méthode : plan en mots simples → « oui » → un seul lot → tests à faire). Les 8 lots ont été traités : **7 livrés et confirmés**, 1 écarté.

| Lot | Commit | Contenu |
|---|---|---|
| 1 — Filets de sécurité | `3cafae6` | Démarrage protégé (plus de splash figé), restauration proposée si base absente, vue Suivi qui avertit, filets globaux + `erreurs.log` |
| 2 — Réglages & compteurs | `0c09bc9` | `config.json` atomique, fichier corrompu conservé + signalé, garde-fou anti-doublons des numéros de factures |
| 3 — Sauvegardes | `5a34875` | `VACUUM INTO` + vérification, repli si dossier inaccessible, copie avant migration et avant import, **bouton « Restaurer une sauvegarde… »** |
| 4 — Chargement de catalogue | — | **Écarté** : Dave ne refera plus de build à base intégrée, ce chemin est mort |
| 5 — Documents | `35f4d32` | Certificat n'imprime plus « 2024 » si l'année est vide (**exception gabarit approuvée**), lettre sans « Bonjour , », numéro d'annexe libéré, noms de fichiers tronqués |
| 6 — Saisies | `e2df75e` | Négatifs et années absurdes refusés, vente à 0 $ confirmée, anti double-clic, garde-fou de l'édition en lot, `modifierVente` durci |
| 7 — Messages & clics | `1e032da` | Erreurs techniques traduites (EBUSY, ENOSPC, SQLITE_*), certificat qui ne gèle plus, `mailto:` et « + Ajouter un sujet » réparés |
| 8 — Cohérence & ménage | `750ee61` | Calculateur aligné sur la cote des Réglages, suppression client vérifie les réservations, formules regroupées, 15 passerelles IPC mortes retirées |

**Points laissés ouverts par le chantier :**
- **Cote à 0 %** : une cote réglée à 0 dans les Réglages retombe silencieusement sur 50 % (`|| 50`). Signalé à Dave, **non corrigé faute de mandat** (ça change un calcul). À corriger dans **les deux fichiers ensemble** : `src/pdf.js` (`coteGaleriePourType`) et `src/app/calcul-prix.js` (même fonction, miroir).
- **Certificats déjà produits** pour des œuvres sans année : ils portent « 2024 ». À vérifier côté Dave dans `Documents\Galeria\Documents\{année}\Certificats\`.
- **Duplication assumée** : les règles de format/dimensions et la cote existent en double entre le processus principal (CommonJS) et l'interface (modules ES), faute de module partageable. Les deux copies portent un **avertissement croisé explicite** dans le code.

### ▶ Prochaine étape (feuille de route)

Ordre convenu : **① reproductions ✓** · **② robustesse ✓** · **③ Sécurité — volet verrou ✓, volet chiffrement PARQUÉ** · **④ Phase 5 — Web (WooCommerce) ✓ (publiée v0.13.0, 2026-08-10)** · **⑤ Phase 4 — Sage 50** ← *prochaine grosse étape*. *(Phases 4 et 5 inversées sur demande de Dave.)*

### ③ Sécurité — verrou livré, chiffrement parqué (branche `claude/galeria-security-phase-f35c87`)

> **Décision de Dave, 2026-07-18 : le chiffrement de la base est mis de côté** — moins urgent que d'autres chantiers. Le verrou (volet 1) est livré et confirmé. **Ne pas relancer le volet 2 sans son accord**, et lire l'analyse « Pourquoi le chiffrement a été parqué » plus bas avant de le faire : le plan de la branche parquée avait un défaut de fond.

**Décision du 2026-07-18 : reprise dirigée de la branche parquée**, pas un rebase et pas un redémarrage à zéro. Examen fait avec Dave ; le travail parqué (`claude/nice-carson-51b234`, worktree `nice-carson-51b234`) est de bonne qualité mais n'était pas reprenable tel quel, pour trois raisons :

1. Elle contenait **son propre bouton « Restaurer une sauvegarde… »**, doublon d'une version **meilleure livrée depuis** sur `master` par le Lot 3 (modale de choix, copie de sécurité, gestion d'erreur). → **abandonné**, on garde celui de `master`.
2. Son 3ᵉ commit (`121c01a`) est une **refonte visuelle de la page Réglages**, pas de la sécurité, et la principale source de conflits. → **mis de côté**, décision séparée à prendre avec Dave.
3. **Piège d'intégration à régler au volet 2** : quand la base est chiffrée et l'app fermée, `galerie.db` n'existe pas. Or le Lot 1 a ajouté au démarrage « base introuvable → proposer de restaurer une sauvegarde ». Sans précaution, les deux ensemble proposeraient une restauration **à chaque démarrage**. → il faut appeler `preparerBaseAuDemarrage()` **avant** `proposerRestaurationSiBaseManquante()` (~`src/main.js:710`).

| Volet | État |
|---|---|
| **1 — Verrou léger** (code 4–6 chiffres, inactivité, blur) | **✓ repris sur la 0.10.0** — **confirmé par Dave dans l'app** |
| **1-bis — Correctif du pavé numérique** | **✓ livré** — **confirmé par Dave** |
| **1-ter — Question de secours** | **✓ livré** — **confirmé par Dave** |
| **2 — Chiffrement de la base au repos** (safeStorage/DPAPI) | **PARQUÉ** sur décision de Dave (2026-07-18) — voir l'analyse ci-dessous |
| **3 — Refonte page Réglages** (`121c01a`) | parqué, hors périmètre sécurité |

### Pourquoi le chiffrement a été parqué (analyse du 2026-07-18)

**Le plan de la branche parquée avait un défaut de fond** : `src/db/chiffrement.js` chiffre le fichier de la base mais laisse les **sauvegardes en clair** — or elles vivent dans `Documents\Galeria\Sauvegardes\`, **juste à côté**, et ce sont des copies complètes. Quelqu'un qui copie le dossier `Documents\Galeria` repart donc avec tout le contenu lisible, chiffrement activé ou non. L'interrupteur « Chiffrement activé ✓ » aurait rassuré à tort — pire qu'une absence de chiffrement.

Trois issues présentées à Dave :

- **A — base seule** (le plan de la branche) : gain réel faible, aucun risque de perte.
- **B — base + sauvegardes** : protection réelle, mais la clé DPAPI est liée au compte Windows. Ordinateur remplacé, Windows réinstallé ou profil corrompu ⇒ **sauvegardes définitivement illisibles**, précisément dans le scénario pour lequel elles existent.
- **C — B + bouton « exporter une copie non chiffrée vers une clé USB »** : protection réelle *et* chemin de récupération contrôlé. Plus de travail.

**Recommandation faite à Dave (toujours valable si on reprend le chantier) : BitLocker d'abord, puis l'option C, désactivée par défaut.** BitLocker n'est pas du code — c'est un réglage Windows de ~15 min qui protège **tout** (base, sauvegardes, photos, PDF), avec une clé de récupération dans le compte Microsoft, donc sans risque de perte définitive. Contre la menace réelle (ordinateur volé dans un lieu de passage), c'est la vraie réponse ; le chiffrement applicatif n'ajoute ensuite que la protection contre un accès à une session Windows déjà ouverte — cas que le verrou couvre en bonne partie.

**Reste à faire si le chantier repart** (en plus du choix A/B/C) : reprendre `chiffrement.js` de `9f212f3` en **jetant son bouton de restauration** (doublon, voir point 1), régler le **piège d'ordre au démarrage** (point 3), et greffer `supprimerCoffreSiPresent()` dans la restauration et le chargement de catalogue de `master` (le coffre `.enc` devient périmé quand la base claire est remplacée). **Limite qui ne disparaîtra pas** : pendant que l'app tourne, la base est en clair sur le disque (contrainte `node:sqlite`, cf. décision #1).

**Non fait, à proposer aux parents un jour** : la marche à suivre BitLocker. Rien n'a été écrit dans `NOUVEAUTES-PARENTS.md` ni dans l'aide à ce sujet — Dave n'a pas tranché.

**Bug trouvé et corrigé en cours de route (lot A-bis)** : l'écran de verrouillage ne répondait **pas au pavé numérique quand NumLock était éteint** — `clavier()` ne lisait que `e.key`, or le pavé envoie alors des touches de navigation (`Numpad5` → `Clear`). Écran muet, sans message, et **intermittent** (disparaît dès que NumLock est rallumé) : le pire cas pour des utilisateurs non techniciens. `toucheVersAction()` lit désormais `e.code` d'abord. Trouvé parce que Dave testait au pavé — non reproductible à la souris, ce qui explique que la branche parquée ne l'ait jamais vu. Au passage : la carte prend le focus au verrouillage, et le clic du pavé porte la même garde `verrouille` que le clavier (l'asymétrie exacte qui produit ce symptôme).

**Portée assumée du verrou** : il vit dans l'interface. Quelqu'un de compétent avec accès à l'ordinateur peut le contourner — c'est acceptable pour la menace visée (visiteur de passage), et c'est BitLocker + le volet 2 qui couvrent le vol de l'ordinateur. Le menu applicatif est désactivé en production (`Menu.setApplicationMenu(null)`), donc pas d'outils de développement par raccourci.

**Dernier recours documenté** (article d'aide, section Soutien) : effacer le bloc `securite` de `Documents\Galeria\config.json`. Ne touche à aucune donnée.

**Démos générées, pas recopiées** : `demos/verrou-secours.html` est produite par `scripts/construire-demo-verrou.js`, qui inline le vrai `src/app/verrou.js` et les vrais styles. **Régénérer après toute modification de `verrou.js`.** `demos/verrou-clavier.html` (correctif NumLock) porte, elle, une copie de `toucheVersAction()` vérifiée identique au code livré.

**⚠️ Ne pas supprimer le worktree `nice-carson-51b234`** : il porte encore le commit `9f212f3` (chiffrement), seule copie de ce travail.

**État de livraison** : la branche `claude/galeria-security-phase-f35c87` (3 commits : `141f41f`, `6009cab`, `0c75244`) **n'est pas fusionnée dans `master`**. À fusionner quand Dave le décidera — puis `git push` + `npm run release` restent, comme pour la 0.10.0, **des gestes à faire par Dave**.

**Pas de cadre de tests dans le projet** : tout a été vérifié par des bancs d'essai jetables (module Node + vraie fenêtre Electron pilotée par `sendInputEvent`/`executeJavaScript`). Le bug du pavé numérique montre la valeur d'un vrai cadre de tests — **chantier à proposer à Dave** (il a été évoqué, pas planifié).

---

## ▶ Chantier « Retours d'usage » — 7 demandes de Dave (2026-07-18)

> Issues de l'usage réel par les parents. À faire **avant de publier la 0.10.0**. Méthode habituelle : un lot à la fois, plan → « oui » → tests à faire.

### Avancement (2026-07-19/23)

- **Lot 1 — corrections rapides : ✓ livré** (#4 espace signature, #4bis typographie, #5 compteur d'accueil, #6 menu Documents de la fiche artiste). Puis ajustements de la lettre : logo en en-tête, site web, signature ferrée à droite, date en bas à gauche, adresse retirée du pied. Commits `d683c21` → `1cfcdec`.
- **Lot 3 — édition des documents (#2) : ✓ livré.** Bouton « Version modifiée… » → **« Modifier ce document… »** partout + ajouté à la **section Documents** (certificat, facture artiste, présentation, via `specEdition()` qui traduit `ref_id`). **Bouton « Insérer un saut de page »** dans l'éditeur (INJECT_EDIT_JS) : pose `break-before:page` sur le bloc du curseur — deux pièges réglés (Chromium ignore le saut sur un élément vide ; wrapper `#doc` + `<script>` dans le body → `conteneurContenu()` filtre script/style). **Présentation** : « Démarche » et « Curriculum » sur une nouvelle page chacun (`sautAvant`, robuste si bio vide). **Certificat** : « Modifier » ne l'écrase plus, fichier séparé suffixé (choix de Dave). Word écarté. Commits `ce7f716` (3A), `9efc204` (3B/3C), + 3D.
- **Barre latérale Documents & Outils : ✓ livré** (`686abc7` + correctifs Outils `85e2590`/`6b806f9`/`f347996`). Documents : barre latérale par type qui pilote Liste ET Explorateur (saute le niveau type). Outils : 2 calculateurs (Prix+Cotes, Commission+Référence), cartes 6/6.
- **Typographie française sur tous les gabarits : ✓ livré** (`b62eb98`). Espaces insécables devant `! ? ; :` et autour des guillemets — étend le correctif de la lettre au certificat, à la facture artiste, au rapport et à la présentation (annexe/catalogue n'en avaient pas besoin).
- **Lot 2 — Réglages en barre latérale : ✓ livré.** Refonte maître-détail à 7 catégories (La galerie · Finances · Documents · Données · Sécurité · IA · Application). Profil galerie fondu dans « La galerie » (page + bloc sidebar retirés, route `profil-galerie` redirigée). Catégorie **Finances** réunissant numéros TPS/TVQ + taux + cote. **Sélecteur de fichier logo** ajouté. Concept repris de `121c01a` mais réappliqué à la main (le commit d'origine aurait réintroduit doublon de restauration + onglet chiffrement parqué). Aucune logique changée, tous les IDs préservés, un seul formulaire (pas de perte à la bascule). Démo `demos/reglages-nav.html` (validée par Dave). 24 contrôles Electron au vert.
- **#3 (prix pré-rempli) : ANNULÉ** — Dave testait une œuvre sans prix ; comportement correct.
- **#1 (dossier de données) : ✓ LIVRÉ (2026-07-24), confirmé par Dave.** Détails ci-dessous.

### #1 — Emplacement du dossier `Galeria` (LIVRÉ, avec déplacement)

**Livré en 4 pas approuvés un à un** (méthode de Dave), chacun prouvé par banc d'essai autonome (Claude ne capte pas la fenêtre Electron) puis confirmé par Dave dans l'app :

- **Pas A — papier d'adresse** (`42988fd`) : `getDataDir()` lit un pointeur `userData\emplacement.json` (userData = `AppData\Roaming\Galeria`, **jamais redirigé par OneDrive** ; ne peut pas vivre dans le dossier de données lui-même). Défaut inchangé (`Documents\Galeria`) tant qu'aucun déplacement. `ecrireEmplacementConfigure` (atomique), `lireEmplacementConfigure` (ne plante jamais, ne vérifie pas l'existence — un lecteur débranché doit donner une erreur claire, pas un repli silencieux). Migration héritée `GalerieApp→Galeria` ignorée si un emplacement perso est configuré.
- **Pas B — moteur** (`db3c509`, `src/db/deplacer-donnees.js`) : contrôles préalables (source existe, destination absolue **vérifiée avant `path.resolve`**, ≠ source, pas dans la source, absente ou vide, espace disque suffisant si autre volume) ; **sauvegarde brute vérifiée d'abord** (incluse dans le déplacement) ; **même disque = `renameSync`**, **autre disque = `EXDEV` → copie récursive avec progression + vérification (fichiers, tailles, SHA-256 de la base) puis suppression de l'ancien** ; retrait du dossier vide autorisé avant renommage (Windows refuse de renommer sur un dossier existant) ; verrou/`ENOSPC` = messages clairs, données intactes, pointeur non modifié. Le pointeur n'est écrit qu'après réussite vérifiée.
- **Pas C-1 — branchement** (`6db2c69`) : demande de déplacement déposée dans `userData\deplacement-en-attente.json`, exécutée **au démarrage, base fermée, avant `ensureDirectories`** (`executerDeplacementEnAttente` dans `main.js`), consommée d'abord (jamais de boucle sur échec). Helpers `verifierDestination` (validation instantanée), `estDossierGaleriaValide` (présence `galerie.db`), `estSousOneDrive` (env `OneDrive*` puis segment de chemin). IPC `donnees:*`.
- **Pas C-2 — écran** (`e3aa8f8`) : carte « Dossier de données Galeria » en tête de Réglages → Données (emplacement + Ouvrir, pastille local/nuage, bandeau OneDrive doux, gros bouton « Déplacer le dossier… », lien discret « Indiquer à Galeria où les retrouver »). Confirmations via les dialogues internes. CSS dans `styles.css` (theme.css intouché). Démo `demos/reglages-donnees.html`.
- **Défaut de destination** (`7581a99`) : `app.getPath('home')\Galeria` (dossier personnel de l'utilisateur, écriture garantie, hors OneDrive) — choix de Dave après discussion (préféré à `C:\Galeria`).

**Deux modes** offerts : *Déplacer* (déplace tout) et *Adopter* (« Indiquer où se trouvent vos données » — pointe sur un dossier Galeria existant sans rien déplacer, cas OneDrive/réinstallation). Bancs d'essai jetables dans le scratchpad (non commités, convention du projet).

### « Version modifiée » (#2) — à traiter dans un lot ultérieur

La fonction existe déjà (voir section dédiée plus bas). Décisions prises avec Dave : **renommer le bouton en « Modifier ce document… »** (le libellé actuel évoque un objet déjà modifié) ; **ajouter un bouton « Saut de page »** dans l'éditeur (le besoin de la mère — commencer « Démarche » sur une page neuve — ne peut pas se taper, c'est une opération de structure) ; **faire commencer « Démarche » sur une page neuve par défaut** (le gabarit sait déjà le faire : `sautAvant` dans `gabarit-presentation.html`, appliqué à « Curriculum » seulement, `pdf.js:670`) ; rendre la fonction **trouvable** (l'ajouter à la section Documents) ; **corriger l'écrasement du certificat** sans copie. Word écarté (romprait l'identité visuelle + deux sources de vérité).

### #4bis — Bug de gabarit (corrigé au lot 1)

Le « ! » isolé venait de la **typographie française** : espace ordinaire devant la ponctuation double. Corrigé par `espacesInsecables()` dans `gabarit-lettre.html`, **puis étendu à tous les gabarits** (commit `b62eb98`) : certificat, facture artiste, rapport (guillemets + « N° TPS/TVQ : » + « Artistes ajoutés : »), présentation (`normaliserGuillemets` gère désormais aussi `! ? ; :`). Annexe et catalogue n'avaient pas de texte concerné. ✓ Fait.

---

## « Version modifiée » — ce que c'est réellement (enquête du 2026-07-18)

Dave ne se rappelait plus à quoi sert ce bouton. Voici l'état exact du code, pour ne pas avoir à refaire l'enquête.

**Le principe** : ouvrir le document fini dans une fenêtre où **tout le texte est modifiable directement** (`document.body` en `contenteditable`, `src/pdf.js:340`), puis l'imprimer en PDF. **Aucune donnée de la base n'est touchée.**

**Le parcours** : bouton « Version modifiée… » → nouvelle fenêtre 1024×900 (1400×900 en paysage) avec une barre noire en haut portant « Mode édition… », **[Annuler]** et **[Enregistrer en PDF]** (`src/pdf.js:325-339`) → on clique dans le texte, on corrige → Enregistrer produit le PDF (`printToPDF`, format Letter) → l'app affiche « Version modifiée produite » avec **[Ouvrir le PDF]** (`src/app/editer-document.js:13-21`).

**Où se trouvent les boutons** : uniquement sur la **fiche de vente** (`vente-fiche.js:228, 425, 440, 454`) pour certificat, facture artiste, lettre, présentation — et dans la **modale Annexe A** (`annexe.js:137`), ouverte depuis la fiche artiste. **Rien** dans la section Documents, la fiche d'œuvre ou la fiche artiste. Le type `catalogue` est géré dans le code (`pdf.js:953-960`) mais **aucun bouton ne l'expose** (code mort).

**Défauts réels trouvés** (à traiter si on garde la fonction) :

- **Certificat : l'original est écrasé sans copie** (`pdf.js:978` — `sortie = cert.pdf_path`). Pas de suffixe « version modifiée », pas de sauvegarde. Et si le certificat n'avait pas encore de PDF, le fichier est écrit mais **`certificats.pdf_path` n'est pas mis à jour** → l'app croit toujours qu'il n'y a pas de PDF.
- **Les modifications sont perdues à la re-génération**, en silence : « Re-générer » (section Documents) ou reproduire la pochette réécrit le même nom de fichier (cas lettre/présentation en pochette, `pdf.js:995-999`) ou le même `pdf_path` (certificat).
- **Tout est modifiable, y compris les images** : le logo ou la photo de l'œuvre peuvent être supprimés d'un coup de touche Suppr sans avertissement. Aucune zone protégée dans les gabarits.
- **La lettre n'est pas re-ajustée** : le hook d'auto-réduction `ajusterApresRendu` tourne **avant** l'édition (`pdf.js:398`) et pas au moment d'enregistrer → une lettre rallongée à la main peut déborder de la page.
- **Le badge « version modifiée » est incohérent** : calculé d'après le **nom de fichier** (`pdf.js:1097`), donc absent pour les documents venant de la base (certificats, factures, annexes) et forcé à `false` dans les pochettes (`documents.js:271`).
- **Facture artiste** : ouvrir l'éditeur **réserve un numéro de facture en base** même si on annule (`pdf.js:984` → `mutations.js:630-637`), sans libération — contrairement à l'annexe qui, elle, libère son numéro (`pdf.js:614-617`).
- **Aucune validation** : on peut écrire un montant qui contredit la base.

**Verdict à discuter avec Dave** : la fonction répond bien au besoin #2, mais elle est introuvable (uniquement sur la fiche de vente), elle perd le travail à la re-génération, et elle écrase l'original du certificat. Le cas « ! » isolé ne doit **pas** être réglé par elle (voir #4bis).

**Limite connue du volet 2, à dire à Dave avant de l'activer** : pendant que l'app est ouverte, la base est **en clair** sur le disque (contrainte de `node:sqlite`, pas de SQLCipher — cf. décision #1). Le chiffrement protège contre la copie du fichier et l'ordinateur volé/revendu, pas contre quelqu'un assis devant l'app ouverte. À compléter par BitLocker. Noter aussi une **contradiction à trancher** : l'ancien `ETAT.md` de la branche disait « chiffrer aussi les sauvegardes », alors que `src/db/chiffrement.js` documente le choix inverse (sauvegardes **en clair**, pour qu'une récupération ne dépende pas du compte Windows).

> **Ne pas supprimer le worktree `nice-carson-51b234`** tant que le volet 2 n'est pas repris et confirmé.

**Facture client** parquée jusqu'à la Phase 4 (son n°/rôle dépend de Sage). Pour Sage : **jamais d'écriture directe** (fichier d'import + lecture ODBC, cf. CLAUDE.md §8). Modèle éco : reste à valider avec les parents la liste complète des types d'œuvre + %.

**Journal pour les parents** : `NOUVEAUTES-PARENTS.md` — à jour au 2026-07-18 (inclut les nouveautés de robustesse en langage non technique), prêt à remettre avec la livraison.

**Livraison parents** : les parents reçoivent la 0.10.0 par **auto-update** dès que Dave aura poussé et publié — plus besoin d'installation manuelle. Leur base migrera sans risque (migrations additives + copie de sécurité automatique avant toute migration, ajoutée au Lot 3).

**Vérification visuelle** : Claude ne capte pas la fenêtre Electron de dev ; tout le chantier a été validé par bancs d'essai d'intégration + tests de fumée, puis **confirmé par Dave dans l'app à chaque lot**. Exception notable : le correctif du certificat (Lot 5) a pu être **vérifié directement dans un navigateur**, le gabarit étant une page HTML autonome.

**Pour démarrer la nouvelle conversation** : faire lire `CLAUDE.md`, puis ce `ETAT.md` (ce bloc).

---

## En une phrase

> **Session 2026-06-29 — v0.5.0 publiée.** `master` à jour (`0343d2c`) et **release `v0.5.0`** publiée sur GitHub Releases (auto-update ≥ 0.2.1). Au programme : **nomenclature unifiée des noms de fichiers** des documents (style « lisible français », helper unique `nomDocument()` dans `src/pdf.js`, relecteur disque tolérant aux anciens noms) ; **préfixes** facture artiste **FA-**, facture client **FC-** (migration douce de la config), annexes **AD-**/**AR-** ; **refonte du numéro de certificat** (= n° de délivrance) → **`{n° inventaire}-{séquentiel artiste}-{n° Sage}`** (sans année), séquentiel **par artiste**, **n° de facture Sage requis** (champ « N° de facture (Sage) » sur la vente + le certificat, invite bloquante, repris par la pochette) ; **nom de fichier de certificat daté** ; **correctif** : refus clair à la suppression d'une œuvre liée à un certificat. Correction au passage de la nomenclature des **images** (underscore dans le titre, `nomenclature.js`). **À confirmer par Dave dans l'app** (non vérifié visuellement par Claude). Reste : **livraison aux parents** (toujours sur 0.2.0 → install manuelle d'un build avec catalogue) ; rôle **FC vs Sage** pour la facture client (Phase 3D/4) ; reproductions (frais de production) ; édition en batch (#2). **Installateur du build catalogue refondu** (même session) : **paquet unique** de photos → install/désinstall rapides, **assisté**, **en français**, visuels **Galeria**, déballage des photos avec barre de progression au 1er lancement ; **détection auto du catalogue livré** (si la base de l'utilisateur a un catalogue différent — ex. parents en 0.2.0 —, l'app propose de charger le catalogue embarqué, avec sauvegarde préalable + redémarrage). Démo : `demos/certificat-numero-sage.html`.

> **Session 2026-06-20.** Gros lot fusionné dans `master` et **publié en release `v0.4.0`** sur GitHub (auto-update actif pour les ≥ 0.2.1). Au programme : **réservation d'œuvres**, **section d'aide (#22)**, **tutoriel de bienvenue (#13)**, **Lot 1** (calculateur de commission) + **cote par type** sur la facture artiste, **Lot 4** (refonte Documents) + **vue Explorateur**, correctifs UI. **À confirmer par Dave** (rien vérifié visuellement par Claude — résolveur computer-use). Reste : **nomenclature des factures** (formule de Dave) ; **reproductions** (frais de production sur la facture artiste) ; **édition en batch (#2)** ; **livraison aux parents** (toujours sur 0.2.0 → install manuelle du build COMPLET `npm run build:complet`, à tester avant — saut 0.2.0 → 0.4.0).

L'application **Galeria** pour la **Galerie du Vieux Saint-Jean** est livrable et installée chez les parents. Dernière version **publiée : v0.4.0** (2026-06-20, sur GitHub Releases — réservation d'œuvres, section d'aide cherchable, tutoriel de bienvenue, calculateur de commission, cote par type sur la facture artiste, refonte Documents + explorateur). *Historique :* v0.3.0 (2026-06-19 — pochette de vente, annexes A, catalogue artiste, présentation + « version modifiée » WYSIWYG, refonte fiche artiste, sidebar). *Historique :* v0.2.5 (2026-06-18, sur GitHub Releases) — apporte : migration des dimensions H/L/P, stepper du tableau de bord, **section Suivi** (cycle de vie complet + étape Stock), **bloc Œuvres en préparation** à l'accueil, **droplist médium** partagé, **sélecteur de taille de vignette**, réagencement du formulaire d'œuvre, **avancement du splash**, **section Documents** (index des PDF), **section Rapport** (journal + suivi opérationnel, export PDF Lettre) et **mécanisme de retrait d'œuvres** (simple + en lot). Reste le jalon 4 (pack de vente, sauf retrait/commission), le jalon 5 (renommage des photos), plus les phases reportées (Sage, web, sécurité). **Prochaine livraison parents : installer manuellement le build COMPLET de v0.4.0** (`npm run build:complet` → catalogue+photos) — ils sont sur 0.2.0, donc l'auto-update ne les rejoint pas encore.

> ⚠️ **Important — déploiement chez les parents.** Ils sont encore sur la **0.2.0**, qui **ne contient pas** le module de mise à jour automatique (`electron-updater`, ajouté seulement en 0.2.1). Aucune des versions 0.2.1 → 0.2.4 ne leur est donc parvenue, et n'arrivera jamais par auto-update. **La prochaine livraison doit être une installation manuelle unique** du `Galeria Setup x.x.x.exe` (build complet, catalogue + photos). À partir de cette installation manuelle seulement, l'auto-update prend le relais pour toutes les versions suivantes. → Viser à leur livrer la version la plus à jour possible en une seule install manuelle (plutôt que la 0.2.4 maintenant puis re-livrer juste après). Et **tester la migration 0.2.0 → version-cible** (le saut est large : colonnes cycle de vie, cotes, style, archive, dimensions séparées, renommage dossier `GalerieApp`→`Galeria`, backfill Sage via `PRAGMA user_version`).

---

## Ce qui est fait

### Phase 1 — Fondations (livrée)

- App Electron en français, fenêtre **1600×900** (16:9), min 1024×576.
- Base SQLite via **`node:sqlite` (PAS `better-sqlite3`)** — voir « Décisions importantes ».
- Dossier de données utilisateur sur `Documents\Galeria\` (renommé depuis `GalerieApp\` au démarrage si présent). Sous-dossiers : `Sauvegardes\`, `Photos\` (avec `Photos\artistes\originaux\`), `Documents\{annee}\` pour les PDFs.
- Schéma à 5 tables : `artistes`, `oeuvres`, `clients`, `ventes`, `certificats`. Migrations additives via `src/db/migrations.js`.
- Écran d'accueil simple avec gros boutons (sera remplacé par une vue d'ensemble — voir wishlist).
- Import CSV depuis Airtable (modes « Mettre à jour » et « Ajouter seul les nouveaux »), tolérance aux variations de noms de colonnes.
- Sauvegardes automatiques configurables, à la fermeture aussi.
- **Installateur Windows NSIS** (`Galeria Setup 0.1.0.exe`) one-click, per-user, avec catalogue ET **241 Mo de photos** seed embarquées. Copie au premier lancement via `src/db/seedPhotos.js` (marqueur `.seed-applique`).
- Build : icône en 6 tailles ICO via pngjs (corrige bug png-to-ico v2.1.8), gabarits HTML inclus, extraResources configurés.

### Phase 2 — Catalogue (livrée intégralement)

- **2A** Consultation : listes artistes/œuvres avec recherche multi-critères, filtres, fiches détaillées, navigation Précédent/Suivant.
- **2B** Édition : formulaires complets, validation, garde-fous de quitter avec confirmation, dialogues internes.
- **2C** Création + suppression avec refus si dépendances.
- **2D** Photos : flux complet, recadrage carré 800×800 avec slider, original pleine résolution conservé.
- **Image différée à la création d'œuvre** : section image visible dès le nouveau formulaire, stockée en dataUrl puis enregistrée après save.

### Phase 3A — Clients (livrée)

- CRUD complet (liste, fiche, édition, création, suppression).
- **Loi 25** : case consentement courriel + date, badge dans la liste.
- Champs d'adresse granulaires : numéro civique, rue, appartement, ville, **pays (~190 select) + subdivision contextuelle (Province/État/Région)**, code postal.
- **Formatage automatique du téléphone partout** via délégation globale (app.js sur tout `input[type=tel]`), reformatage des valeurs héritées à l'ouverture.
- Section « Historique d'achat » alimentée par les vraies ventes.
- Champs séparés `prenom` / `nom` avec fallback gracieux.

### Phase 3B — Ventes (livrée)

- Liste avec recherche multi-critères, tri.
- Création de vente : sélecteur œuvre disponible + sélecteur client + **bouton « + Nouveau client »** qui ouvre désormais un **formulaire complet en modale 720px** (au lieu d'un mini-formulaire) avec adresse, pays/subdivision, consentement, notes.
- Prix pré-rempli, TPS/TVQ depuis config, mode de paiement, numéro de facture auto.
- **Rabais artiste + rabais galerie** (colonnes ventes, formulaire avec sous-bloc « Rabais (optionnels) », récap en lecture si non-zéro, branchement dans facture artiste).
- Recalcul du total en temps réel.
- Transaction qui marque l'œuvre comme vendue. Suppression refusée si certificats liés.
- Bouton **Vendre** sur fiche d'œuvre disponible, bouton **Voir la vente F-2026-xxx** sur œuvre vendue.
- Historique d'achat des clients branché sur les vraies ventes.

### Phase 3B-bis — Certificats d'authenticité (livrée)

- Table `certificats` indépendante (lien œuvre obligatoire, lien vente optionnel — peut exister sans vente).
- Mini-formulaire overlay réutilisable accessible depuis fiche d'œuvre ET fiche de vente.
- Numéro auto, pré-remplissage valeur, signataire, particularité.
- Section « Certificats d'authenticité » sur fiche d'œuvre avec compteur ; section « Documents » sur fiche de vente.
- Suppression d'un certificat ne décrémente pas le compteur (gap acceptable).

### Phase 3C — Génération des PDF (livrée)

- Module `src/pdf.js` : BrowserWindow cachée, charge gabarit, `executeJavaScript` pour appeler `remplir(data)`, attend polices+images, `printToPDF`.
- **Auto-génération** à la création d'un certificat.
- Bouton **« Produire la facture artiste »** sur fiche de vente.
- Pour chaque PDF généré, **trois actions** : **Voir le PDF** (visionneur Windows), **Ouvrir le dossier** (explorateur via `shell.showItemInFolder`), **Re-générer**.
- Photo de l'œuvre intégrée en base64 dans le certificat.
- Mapping intelligent type d'œuvre → texte d'attestation (peintre/sculpteur/reproduction/photographe/etc.).
- Taxes intelligentes sur facture artiste (depuis `numeros_taxes` JSON de l'artiste).
- **Numérotation distincte** : factures client (F-2026-xxx), factures artiste (A-2026-xxx), certificats (C-2026-xxx). Réservation du numéro stockée sur la vente.
- Sortie : `Documents\Galeria\Documents\{annee}\Certificat_*.pdf` (paysage), `FactureArtiste_*.pdf` (portrait).

### Tableau de bord (v0.2.0 — refonte complète de l'accueil)

- Layout 3 colonnes × 2 rangées qui tient dans le viewport sans scroll global (scroll interne par bloc).
- En-tête : logo galerie + « Tableau de bord » + « Bienvenue. Voici un aperçu de [nom de la galerie]. »
- 4 cartes stats : Œuvres au total, Artistes représentés, **Clients actifs** (clients non archivés ayant déjà acheté), Ventes ce mois ($ avec delta % vs mois précédent).
- **Œuvres récemment ajoutées** : 6 vignettes cliquables (image, titre, artiste, année, badge statut, prix).
- **Ventes récentes** : 6 dernières avec vignette, œuvre, client, total, date.
- **Œuvres réservées** : liste actionnable (clic → fiche), libellé « À relancer ».
- **Résumé du catalogue** : valeur totale des œuvres disponibles + sparkline 12 mois en doré.
- **Agenda** : bloc placeholder avec icône calendrier — intégration future (les parents utilisent Outlook).
- Bouton **« Accueil »** ajouté en haut de la sidebar.
- Données chargées via IPC dédié `accueil:donnees` qui regroupe stats + listes en un seul appel.

### Archivage des fiches (v0.2.0)

- Colonne `archive` (0/1) sur artistes, œuvres, clients. Migration additive non destructive.
- Bouton **Archiver / Désarchiver** sur les fiches (entre Supprimer et Modifier).
- Badge gris « Archivée » dans le titre des fiches.
- **Listes excluent par défaut** ; case **« Inclure les archivés »** dans les contrôles (panneau Filtres pour œuvres). Lignes/cartes archivées affichées en opacité réduite.
- Sélecteurs œuvre/client lors d'une **nouvelle vente** excluent automatiquement les archivés.
- Stats du tableau de bord ignorent les archivés.
- Pas archivable : ventes (ce sont des transactions, pas des fiches).

### Dimensions des œuvres séparées + auto-calcul (v0.2.0)

- 3 nouvelles colonnes `hauteur`, `largeur`, `profondeur` (REAL nullables, en **pouces**). Le champ texte `dimensions` est conservé et régénéré automatiquement (« 24 × 36 po » ou « 24 × 36 × 2 po »).
- Form : 3 inputs nombre côte-à-côte avec libellés Hauteur/Largeur/Profondeur.
- Aperçu live sous le trio : « Dimensions enregistrées : **24 × 36 po** » ou, si la fiche a une saisie héritée pas encore convertie, « Saisie héritée : *texte historique* ».
- **Auto-calcul de l'orientation** : H > L×1,05 → Verticale, L > H×1,05 → Horizontale, sinon Carrée. S'arrête dès que l'utilisateur modifie le champ à la main.
- **Auto-calcul du format** basé sur **√(H × L)** (moyenne géométrique = côté équivalent d'un carré de même surface). Critère dérivé empiriquement de **476 œuvres déjà étiquetées** par la galerie (script `scripts/analyse-seuils-format.js`) : précision **93,7 %** vs 85,5 % pour le max et 78,2 % pour le min. Seuils : Petit ≤ 16", Moyen ≤ 30", Grand ≤ 42", Très grand > 42". Profondeur ignorée (épaisseur du châssis).
- Catégorie historique « Mini » (2 œuvres ≤ 6") non reproduite par l'auto-calcul — l'utilisateur peut la mettre à la main (l'override désactive l'auto-calcul pour la session).

### Intégration ChatGPT (v0.2.0 — mode presse-papier)

- Bouton **« Copier pour ChatGPT »** sur fiche d'œuvre (création + édition, section Description). Image placée **avant** Description dans le formulaire.
- Mode **création** (œuvre non encore persistée) : assemble depuis les champs en mémoire + image data URL. IPC dédié `ia:copier-pour-chatgpt-inline`. Mode **édition** : utilise l'ID pour charger l'image depuis le disque (IPC `ia:copier-pour-chatgpt`).
- Prompt assemblé : consignes générales de la galerie + consignes spécifiques de l'artiste + caractéristiques de l'œuvre + description actuelle s'il y en a une.
- **Modale en 2 étapes** s'ouvre toujours (Chrome ne préserve pas le multi-format texte+image lors d'un collage). Étape 1 : texte déjà copié, à coller dans ChatGPT. Étape 2 : image draggable + bouton « Copier l'image » + bouton « Ouvrir ChatGPT ».
- **Nouveau champ par artiste** : section pliable « Aide à la description IA » dans la fiche, avec textarea pour les consignes spécifiques et champ URL pour son Custom GPT (ouvert directement si défini).
- **Section IA dans Réglages** : textarea pour les consignes générales de la galerie + champ URL ChatGPT par défaut.

### Phase 3R — Réglages + Profil de la galerie (livrée, séparés)

- **Page Réglages** : Documents (factures, certificats, taxes, cote), Sauvegardes (fréquence, rétention, dossier, import CSV). Stockage JSON dans `Documents\Galeria\config.json`.
- **Page Profil de la galerie** (séparée) : nom, adresse, téléphone, courriel, site web, numéros TPS/TVQ, logo. **Accessible via le bloc profil en bas de la sidebar** (devenu cliquable).
- Au save : module de sauvegardes redémarre, entête mis à jour.

### Refonte UI complète (livrée — 10 étapes du brief, 8 conservée à 5 %)

- **`src/theme.css`** : toutes les variables visuelles centralisées (couleurs, polices, espacements, arrondis, ombres).
- **Polices embarquées localement** : Inter (400/500/600/700) + Cormorant Garamond (400/600 + 400 italic), sous-sets latin + latin-ext, 14 fichiers `.woff2` (703 Ko) dans `src/fonts/`. Pas de Google Fonts à l'exécution.
- **Sidebar Deep Navy** à gauche (250px), avec :
  - Logo Galeria PNG transparent au sommet (cliquable → accueil)
  - Menu vertical 5 entrées (Artistes, Œuvres, Clients, Ventes, Réglages) avec icônes SVG, état actif en Gallery Navy + bordure dorée + texte doré
  - **Bloc profil cliquable** en bas (avatar « GVSJ », nom de la galerie, sous-titre « Profil de la galerie ») → ouvre la page Profil
- **Fond Soft Ivory** très pâle (`#FCFAF4`), cartes en blanc pur (`#FFFFFF`).
- **En-tête de page** : titre Cormorant Garamond 32px Ink, recherche pillule centrée avec icône loupe, bouton **« + Ajouter »** primaire doré (texte blanc cassé).
- **4 cartes statistiques** sur la vue Œuvres : Œuvres au total (tuile dorée), Artistes représentés (tuile saumon, icône corail), Ventes ce mois (tuile terracotta), Disponibles (**tuile deep navy pleine avec icône cream** — accent visuel fort). Deltas mensuels calculés via `cree_le >= start of month`.
- **Vue grille** pour Œuvres et Artistes (toggle Grille/Liste mémorisé dans localStorage). Cartes 4 colonnes auto-fill avec image 4:3, titre Cormorant, métadonnées Inter, badge de statut, menu « ⋯ » par carte (Voir, Vendre, Supprimer).
- **Contrôles de vue** : barre avec toggle Grille/Liste à gauche, **bouton Filtres + dropdown Tri** à droite. Le panneau Filtres s'ouvre sous le bouton avec statuts en pastilles, dropdown artiste, dropdown type (selects au même style compact que le tri).
- **Boutons unifiés** : primaire (warm gold + texte soft-ivory + poids 600), secondaire (porcelain + bordure mist + ink), danger (outline rouge — Dave préfère outline à fond plein), bouton retour flottant (cercle porcelain en haut-gauche, visible **seulement sur les fiches détaillées**).
- **Champs de formulaire** : porcelain + mist border, radius 10px, hauteur 40px, focus warm-gold + halo 4px, label Inter 13px slate. Erreur state prêt (`form-champ.erreur`).
- **Modales** : porcelain radius 18px, overlay Deep Navy 45 % avec backdrop-filter blur 2px, titres Cormorant.
- **Header redesigné** : icône maison remplacée par sidebar, navigation sections supprimée du header (déplacée vers sidebar).
- **Grand titre des fiches** en Cormorant Garamond 32px Ink (seul élément conservé de l'étape 8 qui a été annulée à 95 %).
- Nettoyage final : 83 références aux anciennes variables remplacées, ancien `:root` retiré, règles dépréciées du header (`btn-entete`, `btn-titre`, `logo-mini`, etc.) supprimées.

### Flux artiste enrichis

- **Création d'artiste avec enchaînement** : bouton « Créer + ajouter les œuvres » (doré) qui bascule sur le formulaire d'œuvre en mode chaînage. Bannière dorée avec compteur, boutons « Terminer » et « Enregistrer + ajouter une autre ».
- **Prénom et nom de famille séparés** + auto-préfixe d'inventaire (Joe Untel → JOU). L'auto-fill s'arrête à la première modification manuelle du préfixe.
- Toutes les requêtes SQL retournent `prenom + ' ' + nom` comme `artiste_nom` via `TRIM(COALESCE(a.prenom || ' ', '') || a.nom)`.

### Polish transverse

- Système de **dialogues internes** unifié (`src/app/dialogue.js`) — info, warning, error, question, succes.
- App renommée **« Galeria »** au niveau Windows.
- Icône d'app convertie correctement en ICO multi-résolution.
- Sections **pliables** sur les fiches.
- Barre Annuler/Enregistrer en bas de viewport, **50 % d'opacité avec backdrop-filter blur 6px** (Dave préférait voir le contenu derrière).
- Navigation Précédent/Suivant alphabétique sur toutes les fiches.
- **Multi-numéros de taxes par artiste** en JSON.
- Gabarits PDF lisent `data.galerie` depuis config.

### Import en masse des photos d'œuvres

- 505 photos importées depuis F:\, matching par numéro d'inventaire. Script `npm run import-photos-oeuvres`.

### Refonte bento des 7 pages principales (v0.2.3)

- **Architecture** : grille CSS 12 colonnes (`.grille-bento`) avec cartes (`.carte`) qui occupent un nombre variable de colonnes selon leur importance. Variables visuelles dans `theme.css`.
- **Fiche Artiste** : photo grande à gauche, identité + 4 stats (catalogue / disponibles / ventes / valeur dispo) en bande supérieure, présentation à onglets Bio/Démarche/CV pleine largeur, conditions galerie (cotes + fiscalité en sous-sections empilées), contact, aide IA, aperçu de 8 vignettes du catalogue.
- **Fiche Œuvre** : image en `object-fit: contain` (carrée 3 cols, pour ne plus cropper l'œuvre), carte identité avec **2 prix Courant + Préférentiel côte à côte** (calculés via `calculerPrixSuggere`) + badge statut, caractéristiques (Identification + Matériel en sous-sections), localisation et sujets, description, certificats avec leurs actions Voir/Dossier/Re-générer.
- **Fiche Client** : avatar navy + identité + 4 stats (achats / total dépensé / dernier achat / client depuis), coordonnées + bloc Loi 25 avec pastille verte/grise selon consentement, historique d'achat cliquable pleine largeur, notes.
- **Fiche Vente** : numéro de facture en titre + date + mode paiement, **tuile Total Deep Navy/Or** à droite avec montant grand et récap, œuvre + client en lignes cliquables, détails financiers en table-facture (rabais en terracotta, sous-total marqué, total souligné), documents avec icônes A (doré) et C (navy).
- **Page Réglages** : numérotation (8 col) + taxes & commission (4), sauvegardes (6) + affichage (3) + import (3), IA (6) + à propos (6). **Lien dossier cliquable** sur le chemin du dossier de données dans À propos (ouvre l'Explorateur via le nouvel IPC `app:ouvrir-dossier`).
- **Page Profil galerie** : 4 cartes 2×2 (Identité, Coordonnées, Fiscalité, Identité visuelle).
- **Page Outils** : Calculateur de prix (8 col) + Cotes de l'artiste (4 col) côte à côte.
- **Harmonisation finale** : titres de cartes en **Cormorant 24px gallery-navy**, sous-sections internes en **encarts soft-ivory + bordure mist** (au lieu de filets séparateurs), boutons de navigation Précédent/Suivant sans cadre.
- **5 IPC `*FicheBundle`** + IPC `app:ouvrir-dossier` ajoutés (`requetes.js`, `main.js`, `preload.js`). Chaque bundle charge en un appel tout ce que la fiche en lecture a besoin (entité + voisins + listes apparentées + stats).
- **Démos HTML standalone** dans `demos/` pour chaque page (artiste, œuvre, client, vente, réglages) — utilisées pour valider visuellement les mises en page à taille réelle avant l'intégration.

---

## Plan structuré — ce qui reste (organisé par dépendance)

> Axe unique : **la dépendance décide quoi faire quand.**
> **A** = faisable maintenant · **B** = bloqué sur les parents · **C** = grandes phases reportées.
> Le détail des questions à poser aux parents (axe B) vit dans `A-VALIDER.md`.
> Les numéros `#n` renvoient aux anciennes « demandes spontanées » pour la traçabilité.

### A — Faisable maintenant (aucune dépendance externe)

**Chantier 1 · Visibilité & navigation** — *prochain jalon « Visibilité » ; naît du jalon 3 + du stepper du tableau de bord*
- ~~**Section Suivi (#16)**~~ — **✓ Intégrée** : vue dédiée du cycle de vie complet (À préparer + Commandes en cours regroupés dans « Actif », onglet « Complétées »), bandeau de synthèse, stepper inline-éditable, paiement en menu déroulant, modales « Confirmer la livraison » / « Revenir en arrière ». Inclut l'étape de préparation **Stock** (Sage → Stock → Site).
- ~~**Œuvres en préparation sur le tableau de bord (#21)**~~ — **✓ Livré (v0.2.5)** : bloc « Œuvres en préparation » (Sage/Stock/Site) à l'accueil, **« Résumé du catalogue » retiré**, rangée du bas réordonnée (Préparation · Réservées · Commandes).
- ~~**Réservation d'œuvres**~~ — **✓ Livré (2026-06-20)** : réserver une œuvre disponible pour un **client** (requis) avec **date d'échéance** + **notes** ; carte **Réservation** sur la fiche (client, dates, badge d'échéance échue/bientôt) avec **« Convertir en vente »** (formulaire pré-rempli) et **« Libérer »**. Réservation effacée à la vente. Colonnes `reservation_*` sur `oeuvres` (migration), mutations `reserverOeuvre`/`libererOeuvre`, bloc tableau de bord « Œuvres réservées » enrichi (client + échéance). Démo `demos/reservation-oeuvre.html`. ⚠️ Non vérifié visuellement par Claude — **à confirmer par Dave**.
- ~~**Section Documents (#15)**~~ — **✓ Livré** : section dédiée qui réunit tous les PDF produits (certificats + factures artiste), groupés par année, filtrables par type, recherchables, avec actions Voir / Dossier / Re-générer. Requête `tousLesDocuments` (sources `certificats.pdf_path` + `ventes.facture_artiste_path` ; prêt à accueillir factures client / lettres).
- ~~**Rapport journalier (#17)**~~ — **✓ Livré** : section **Rapport** (sidebar) = journal d'une journée (sélecteur de date) — tuiles, ventes détaillées, intrants/extrants du jour, activité opérationnelle — **+ suivi opérationnel** (admissions en cours, ventes/livraisons en cours). **PDF Lettre** via gabarit autonome `gabarit-rapport.html` (IPC `rapport:pdf` → `printToPDF` 'Letter', polices système, fond blanc, nom horodaté). Inclut le **mécanisme de retrait** d'œuvres (remplace « Archiver » sur l'œuvre : bouton « Retirer » fiche + **retrait en lot** via mode sélection sur la liste ; vendues non retirables ; colonnes `retrait_date`/`retrait_motif`). ⚠️ **Connu (hors périmètre)** : le visionneur **Acrobat** affiche une erreur « Font Capture » quelques secondes après l'ouverture de **tout** PDF généré (certificats inclus) — environnemental, le PDF reste valide. À investiguer séparément (voir Chantier 3).
- ~~**Lot 4 — refonte de la section Documents**~~ — **✓ Livré** : la Section Documents réunit désormais **tous les types** depuis une **source hybride base + disque**. `indexerTousLesDocuments()` (`pdf.js`) = entrées riches base (certificats, factures artiste, annexes, présentations) **+ scan disque** de `Documents\{année}\{Type}\` (catalogues, rapports, pochettes, **versions modifiées**) ; IPC `documents:liste` rebranché. Vue `documents.js` réécrite : **groupement par type** (sous-séparateurs d'année), **barre de filtres permanente** (Type · Année · Artiste · Client) + recherche + Réinitialiser, **icônes SVG** par type (annexe dépôt rouge / retrait bleu), **pochettes dépliables** (Voir chaque doc / Ouvrir le dossier), **badge « version modifiée »**. Re-générer pour certificats + factures artiste ; Voir/Dossier pour les autres. **+ Vue « Explorateur »** en **bascule Liste/Explorateur** (mémorisée) : navigation dans l'arborescence réelle (Année → Type → fichiers ; Pochettes → client → facture), fil d'Ariane + remonter, recherche globale ; dossiers de type avec leur icône de type. Démos `demos/documents-refonte.html` + `demos/documents-explorateur.html`. ⚠️ Non vérifié visuellement par Claude (résolveur computer-use) — **à confirmer par Dave**.

**Chantier 2 · Modèle économique** — *partie non bloquée du jalon 4*
- ~~**Lot 1 — calculateur de commission**~~ — **✓ Livré** : outil dans la page **Outils** qui projette le **net versé à l'artiste après TPS/TVQ** (mêmes formules que la facture artiste). Sélecteur **Type d'œuvre** portant la cote (**Peinture 50 %**, **Sculpture 33 %**, **Reproduction 50 % après frais de production**, **Autre** = % libre) ; cases TPS/TVQ (taux depuis la config) ; rabais optionnels ; résultat = tuile « Montant versé à l'artiste » + détail + note commission galerie. **Reproduction** : la galerie récupère ses frais avant le partage 50/50 du net. Carte de référence « Commissions par type » à côté. (`src/app/vues/outils.js`, `src/styles.css`, démo `demos/calculateur-commission.html`.)
- **Nomenclature des factures** — définir le format des numéros de facture (basé sur la formule des images d'inventaire). **Dépend de Dave** (il apporte la formule) ; ensuite changement ciblé, numérotation reconfigurable, aucune migration de fond (cf. décision #16). Recoupe le point « format final des numéros (#7) » de l'axe B.
- **Commission par type d'œuvre — branchement sur la facture artiste** — **✓ Partiellement** : la **facture artiste applique maintenant la cote selon `oeuvres.type`** (Sculpture 33 %, tout le reste = défaut config 50 %), via `coteGaleriePourType()` dans `src/pdf.js` (`obtenirVente` ramène désormais `o.type AS oeuvre_type`). Couvre les deux chemins (génération + « version modifiée »). **Reste à faire pour les reproductions** : déduire les **frais de production** (la galerie les récupère avant le partage 50/50) — nécessite un **champ coûts de production persistant** (fiche œuvre ou vente, à trancher — voir A-VALIDER) **et** une adaptation du `gabarit-facture-artiste.html` (ligne frais + net). Tant que ce n'est pas fait, une reproduction est facturée à 50 % du plein prix.

**Chantier 3 · Polish & onboarding**
- ~~**Sélecteur de taille de vignette (#19)**~~ — **✓ Livré** : segmenté Petit/Moyen/Grand (190/240/300 px) dans Artistes et Œuvres (vue grille), mémorisé en localStorage (`oeuvres-taille`, `artistes-taille`). Composant partagé `gabaritSelecteurTaille` + variable CSS `--vignette-min`.
- ~~**Inverser les cartes Sujet et Commerce (#20)**~~ — **✓ Livré** : formulaire d'œuvre réagencé en Caractéristiques (8) + Commerce (4) ; Préparation (6) + Sujets (6).
- ~~**Avancement du splash (#18)**~~ — **✓ Livré** : barre dorée + libellé d'étape sur le splash (Ouverture base → Préparation photos X/N → Chargement → Prêt). Le splash s'affiche **avant** les étapes longues ; `seedPhotos` rendu asynchrone par lots pour que la barre avance réellement. Progression poussée via `executeJavaScript`.
- ~~**Section d'aide (#22)**~~ — **✓ Livré** : **bouton « ? » flottant** présent sur toutes les pages → **panneau latéral à deux volets** (recherche + catégories collapsibles à gauche, article complet à droite). **Base de connaissance ~65 articles** en 14 catégories (artistes, œuvres, cotes/prix, clients, ventes, documents, suivi, sauvegardes, réglages, sécurité, **problèmes courants**, glossaire, soutien) avec mots-clés pour la recherche (classée titre > mots-clés > contenu, surlignage), liens **« Voir aussi »**, encadrés astuce/attention. Contact dans un article **Soutien** + pied de colonne (version via `appInfos`, dossier via `ouvrirDossier`, courriel via `ouvrirUrl`). `src/app/aide.js` + CSS + câblage `app.js`. Démo `demos/aide-section.html`. **Tout local.** ⚠️ Non vérifié visuellement dans l'app par Claude (résolveur computer-use ne capte pas la fenêtre Electron de dev) — **à confirmer par Dave** (clic sur « ? »).
- ~~**Tutoriel de première ouverture (#13)**~~ — **✓ Livré** : visite **hybride** (diapo de bienvenue → coach-marks qui **font défiler les vraies sections** via le routeur → diapo finale). Étapes : Accueil, Artistes, Œuvres, + Ajouter, Ventes, Documents, Outils, Profil/Réglages, Aide. **Ouverture auto au 1er lancement** (marqueur `config.tutoriel_vu`), puis marqué vu. **Rejouable** via « Revoir le tutoriel » dans l'aide (#22). `src/app/tutoriel.js` (overlay réutilisable : spotlight + bulle + diapos, `attendreElement` avant de pointer) + CSS + câblage `app.js`/`aide.js`. Démo `demos/tutoriel-bienvenue.html`. ⚠️ Non vérifié visuellement par Claude (résolveur computer-use) — **à confirmer par Dave**.
- **Assistant d'aide par LLM (optionnel, futur)** — *évoqué 2026-06-19* : un assistant qui répond en langage naturel **à partir de la base d'articles (#22)**. Module **cloud opt-in** (Anthropic Haiku), clé API dans le coffre Windows, **n'envoie que la question + la base**, jamais de données client ; l'app reste fonctionnelle hors-ligne. À valider (coût, Internet) — voir aussi « Sur le radar » (évolution ChatGPT → API directe).
- ~~**Correction #356 « Chrysalide 1/30 »**~~ — **✓ Fait par Dave** (dimensions saisies à la main).
- **Migration des 2 pseudonymes** — « LO (Laurent Torregrossa) », « Sofia (Sophie Lebeuf) » (5 min dans l'app).
- **Bug connu — Acrobat « Font Capture »** — Acrobat affiche une erreur « Font Capture » quelques secondes après l'ouverture de **tout** PDF généré (le PDF reste valide). Environnemental. À investiguer (tester un autre visionneur comme Edge ; vérifier l'embarquement des polices dans `printToPDF`).

**Chantier 4 · Données & catalogue** — *gros ou risqué, à isoler*
- **Jalon 5 — renommage des photos** : sous-dossiers par artiste + déplacement/renommage physique des 500+ fichiers (générateur `src/db/nomenclature.js` déjà fait et testé). Sauvegarde préalable obligatoire. **Dépend des validations B** (codes-lettres, dimensions incomplètes).
- ~~**Édition en batch (#2)**~~ — **✓ Livré (2026-06-30, à confirmer par Dave)** : tableur multi-lignes sur la page Œuvres (édition cellule par cellule + remplissage groupé « Appliquer à la sélection »), bascule de mode via le bouton « Édition en lot », enregistrement transactionnel partiel (`oeuvres:modifier-lot` → `modifierOeuvresLot`) avec recalcul auto dimensions/format/orientation (override manuel préservé) et garde-fous (titre non vidable, statut validé, colonnes hors-liste ignorées). Pastilles de groupes de colonnes (Identité/Matériel/Commerce/Localisation). `listerOeuvres` enrichi (H/L/P, emplacement, exposition). Démo `demos/edition-batch.html`, module `src/app/vues/oeuvres-batch.js`. ⚠️ Vérifié en banc d'essai navigateur + tests unitaires de la mutation, **pas dans la fenêtre Electron** — à confirmer par Dave.

### B — Bloqué sur les parents (à poser en une seule conversation → `A-VALIDER.md`)

- **Gabarits & textes** : facture client (Phase 3D), lettre de remerciement + variantes par méthode d'achat (3D / jalon 4), mise en page de la présentation artiste.
- **Modèle éco** : liste complète des types d'œuvre + %, où saisir les coûts de repro, modes de paiement (échelonné ?), taxes par client étranger.
- **Cotes** : formule en po², unité par défaut, cotes par médium, marquage hors-normes, seuils de format.
- **Nomenclature** : codes-lettres réels (médium/support/signature), format final des numéros (#7), dimensions incomplètes (0 vs vide).
- **Divers** : Agenda (#14 — Outlook ?), résolution du moniteur (#5), signataire du certificat.

### C — Grandes phases reportées (quand l'app sera en service réel)

- **Phase 4 — Sage 50** : export CSV des ventes (import par les parents), lecture ODBC seule, import rétroactif des historiques Sage → app. **Jamais d'écriture dans Sage.** Voir CLAUDE.md §8. Lourd.
- **Phase 5 — Web** : publication d'œuvres vers WordPress/WooCommerce (= #4 « push web »). **Décision** : flux site → app uniquement, jamais app → site (crainte de couplage) → plutôt *pull* des descriptions WooCommerce. Voir CLAUDE.md §7.
- **Sécurité** : verrou léger (code court, verrouillage auto, code hashé), puis chiffrement de la base avec clé dans le coffre Windows.
- **Sur le radar** : paiements échelonnés mensuels, profil fiscal par client, ouverture auto de Sage après vente, autres types de produits (#6 — encadrements, impressions), évolution ChatGPT presse-papier → API directe (Anthropic Haiku).

---

## Décisions importantes prises pendant ces sessions

1. **`node:sqlite` (built-in de Node 24/Electron 42)** plutôt que `better-sqlite3`. Évite l'installation de Visual Studio Build Tools. Sans helper `db.transaction()` : utiliser BEGIN/COMMIT/ROLLBACK explicites.

2. **Identité du produit vs marque de la galerie séparées.** Galeria = nom du produit Windows. Galerie du Vieux Saint-Jean = marque affichée, modifiable via Profil galerie.

3. **Architecture photo en deux niveaux** : crop 800×800 pour affichage + original pleine résolution conservé en parallèle.

4. **Dialogues internes uniformes**, jamais de boîte Windows générique.

5. **Loi 25** : tout local, consentement courriel obligatoire, suppression possible.

6. **Sécurité de l'app reportée à sa propre phase**.

7. **Mode d'import « mettre à jour » disponible**, anti-doublons par nom/numéro d'inventaire.

8. **Champs de taxes par artiste** : liste de paires (étiquette, numéro) en JSON.

9. **Sauvegardes configurables** depuis les réglages.

10. **Gabarits PDF préparés à l'avance** avec placeholders `data.galerie`.

11. **Signataire du certificat par défaut : « Joanne Boucher, Galeriste »**.

12. **Pre-build seed** : DB + photos copiés depuis le dossier user de Dave au moment du build via `npm run prepare:assets`.

13. **Certificat indépendant de la vente** : `vente_id` nullable. Plusieurs certificats par œuvre possibles.

14. **Facture artiste vs facture client** — distinction conceptuelle stricte :
    - Facture artiste = artiste → galerie (la galerie la produit à la place de l'artiste). Numérotation **A-2026-xxx**.
    - Facture client = galerie → acheteur (Phase 3D). Numérotation **F-2026-xxx**.

15. **PDF auto-généré à la création d'un certificat**.

16. **Numérotation entièrement reconfigurable** : tous les compteurs ont préfixe + prochain numéro dans Réglages. Aucune migration nécessaire pour changer la nomenclature finale.

17. **Pays + subdivision dynamique** : Canada → 13 provinces, États-Unis → 51 états, autres → champ texte libre. Québec préselectionné.

18. **Refonte UI selon brief fourni** : Deep Navy + Soft Ivory + Warm Gold + Cormorant Garamond + Inter. Variables centralisées dans `theme.css`. Étape 8 (refonte des blocs et listes descriptives) annulée à 95 % — Dave préférait l'ancien look. Seul conservé : le grand titre des fiches en Cormorant 32px Ink.

19. **Dossier utilisateur renommé `GalerieApp` → `Galeria`** au démarrage. Migration automatique unique via `migrerAncienDossierSiPresent()` dans `paths.js`.

20. **Bouton Filtres dans la barre des contrôles de vue** (à côté de Tri), pas dans l'en-tête de page (où il est moins à sa place).

21. **Bouton Supprimer en outline rouge** (Dave préfère à fond plein, sauf le brief le voulait plein).

22. **Texte des boutons dorés en soft-ivory** (Dave préfère à Deep Navy).

23. **Polices embarquées localement** (pas Google Fonts à l'exécution) — fonctionne 100 % hors ligne.

24. **Formulaire client complet en modale large** (720px) lors de création depuis une vente, au lieu d'un mini-formulaire à 4 champs.

---

## Historique des jalons & journal de session

**État livré :** v0.3.0 publiée sur GitHub Releases, tout sur `master`. ⚠ **Les parents sont encore sur 0.2.0** (sans auto-update) — voir l'encadré « En une phrase » en tête.

### Jalons livrés (récap — détail complet dans `CHANGELOG.md`)

- **Jalon 1 (v0.2.2)** : nouveau gabarit de certificat, filtre des œuvres par format, URL de fiche web (504 importées), n° d'inventaire séquentiel **global**, chaînage de création d'œuvres (artiste existant ou nouveau).
- **Jalon 2 (v0.2.3)** : cotes & calcul de prix par artiste (médium × taille, po linéaire/carré ; formule courante `(prix_pref + 2) × base`), section **Outils** + calculateur de prix autonome, refonte **bento** des 7 pages principales.
- **Jalon 3 (v0.2.4)** : suivi du **cycle de vie** (préparation œuvre Sage/site + post-vente paiement/emballage/envoi/livraison, **éditables inline**), **garde-fou Sage** à la vente, champ **Style**, formulaires d'édition en bento, **générateur de nomenclature** (`src/db/nomenclature.js`).

### Décisions de design issues des tests

- **Galeria ne pousse pas vers WordPress.** Les parents craignent le couplage : si la maintenance Galeria ne suit pas, ils restent coincés. Tout flux site → app, jamais app → site.
- **Le numéro séquentiel d'inventaire est global** à la galerie, pas par artiste.
- **Hors-normes = override par œuvre**, pas une cote permanente sur l'artiste.
- **Commande non complétée = vente avec un statut post-vente non « terminé »**, à afficher en proéminence sur le tableau de bord.

### Hygiène et test

- **Tests des cotes chez les parents** : Dave doit configurer quelques artistes avec des cotes (P/M/G/TG ou Tous + exception), tester le calcul auto sur des œuvres existantes, vérifier que ça « colle » avec les prix manuels actuels.
- **Audit Loi 25** : confirmer que la fonction ChatGPT n'envoie que les données de l'œuvre (pas de client). Déjà vérifié côté code.
- **Tester les commandes avec la formule courante en po²** : valider avec les parents que `(prix_pref + 2) × surface` est la bonne formule, ou si pour le carré c'est plutôt `(prix_pref × surface) + 2 × (H+L)`. Voir `A-VALIDER.md`.

### Journal de session — 2026-06-17

- **Migration des dimensions** : 498 œuvres séparées du texte libre vers les colonnes **H/L/P** (`scripts/separer-dimensions.js`), texte régénéré au format de l'app, profondeur absente laissée **NULL**. #356 « Chrysalide 1/30 » laissée pour correction manuelle (données décalées). Sauvegarde auto avant écriture. Format/orientation existants non touchés.
- **Tableau de bord** : bloc « Commandes non complétées » — les 4 étapes passent des petits points à un **stepper étiqueté** (icône + libellé + connecteurs ; vert = fait, terracotta = partiel). Démo des 3 variations conservée dans `demos/commandes-non-completees.html`.
- **To-do enrichie** : #15 Section Documents, #16 Section Suivi, #17 Rapport journalier, #18 Avancement du splash.
- **Planning réorganisé** par axe de dépendance (A/B/C, voir « Plan structuré » plus haut) — les anciennes listes redondantes (roadmap 5 jalons, tableaux « faisable/en attente/reportées ») ont été fusionnées.
- **Section Suivi (#16) intégrée** : nouvelle entrée sidebar + vue `src/app/vues/suivi.js`, IPC `suivi:donnees`, requêtes `oeuvresAPreparer` / `ventesSuivi`. Édition inline via les IPC existants (`oeuvreMajPreparation`, `venteMajCycle`), modales sur `confirmer`. Démo `demos/suivi.html`.
- **Étape de préparation « Stock »** ajoutée (Sage → Stock → Site) : colonnes `stock_fait` / `stock_fait_date`, migration + backfill `user_version=2` (catalogue existant réputé en stock), partout dans la fiche œuvre + Suivi.
- **Droplist médium partagé** : composant extrait dans `commun.js` (`champMedium`, `brancherDropdownMedium`, `chargerMediumsConnus`) et appliqué à la fiche œuvre, au calculateur (Outils) et aux cotes (fiche artiste) — code unique.
- **Nouvelles demandes** : #19 sélecteur de taille de vignette, #20 inverser cartes Sujet/Commerce (form œuvre), #21 œuvres en préparation au tableau de bord (retirer le Résumé du catalogue).
- **Prochaines étapes possibles** : #21 (tableau de bord), Section Documents (#15), Rapport journalier (#17), ou les polish #19/#20.

### Journal de session — 2026-06-18

Grosse session de fonctionnalités, tout commité et fusionné sur `master`, **poussé sur GitHub** (origin/master à jour). Pas encore taggé/publié.

- **#21 — Bloc « Œuvres en préparation »** au tableau de bord (remplace le « Résumé du catalogue »), rangée du bas réordonnée (Préparation · Réservées · Commandes).
- **#19 — Sélecteur de taille de vignette** (Petit/Moyen/Grand) dans Artistes et Œuvres (grille), mémorisé.
- **#20 — Formulaire d'œuvre réagencé** : Caractéristiques (8) + Commerce (4) ; Préparation (6) + Sujets (6).
- **#18 — Avancement du splash** : barre + libellé d'étape, splash affiché avant les étapes longues, `seedPhotos` rendu asynchrone. Nouvelle image de splash (de Dave) commitée.
- **#15 — Section Documents** : index des PDF produits (certificats + factures artiste), groupés par année, filtrables, actions Voir/Dossier/Re-générer.
- **#17 — Section Rapport** : journal d'une journée (date) + **suivi opérationnel** (admissions en cours, ventes/livraisons en cours). **Export PDF Lettre** via gabarit autonome `gabarit-rapport.html`. #356 « Chrysalide » corrigée par Dave.
- **Mécanisme de retrait d'œuvres** : « Retirer » remplace « Archiver » sur l'œuvre (date + motif, réversible « Réintégrer », badge « Retirée », filtre « Inclure les retirées »). **Retrait en lot** via mode sélection sur la liste (bouton « Retirer » près de « + Ajouter »). Œuvre vendue non retirable. Colonnes `retrait_date` / `retrait_motif`.
- **Convention** : tous les documents générés sont en **format Lettre** (`printToPDF` `pageSize: 'Letter'`).
- **Bug connu (hors périmètre)** : Acrobat plante (« Font Capture ») quelques secondes après l'ouverture de tout PDF généré (certificats inclus) — environnemental, PDF valide. Tâche de fond créée pour l'investiguer (tester un autre visionneur comme Edge).
- **Prochaine étape recommandée** : **tagger + release** une nouvelle version (≥ v0.2.5) et la livrer aux parents en install manuelle (ils sont sur 0.2.0). Puis : commission par type d'œuvre, tutoriel de 1re ouverture, édition en batch, ou jalon 5 (photos).

### Journal de session — 2026-06-18 (suite — Lot 0 : quick wins + identité rouge)

Nouveau train de fonctionnalités planifié avec Dave, organisé en **lots**. Templates fournis **hors repo** (voir mémoire `reference-gabarits-documents`, dossier `F:\Galerie\Automatisation\Galeria\`) :

- **Lot 0** (✓ fait) : certificat doré → rouge, TVQ pré-remplie, validation numéros de taxes, sélecteur d'unité po/cm.
- **Lot 1** : calculateur de commission (projection nette artiste après TPS/TVQ).
- **Lot 2** (✓ fait) : **catalogue artiste** + **Annexes A dépôt/retrait** livrés.
  - **Catalogue** : bouton « Catalogue PDF » (fiche artiste) → `gabarit-catalogue.html` (portrait, 6 œuvres/page), `genererCataloguePdf`, requête `oeuvresPourCatalogue`. Vignette : n° inv · titre · dimensions · médium ; bas = prix si disponible, sinon « Non disponible ».
  - **Annexes A** : `gabarit-annexe.html` (unique, paramétré par `data.type` — dépôt **rouge #900001**, retrait **bleu #2a5c8a**), `genererAnnexePdf` (`pdf.js`), table `annexes` + `enregistrerAnnexe`/`majAnnexePdfPath` (mutations), requêtes `oeuvresDetailArtiste` (manuel) et `oeuvresParIds` (flux, **sans filtre archive** car le retrait met `archive=1`). Numéro **`A-{préfixe}-NNN`** séquentiel par artiste. Prix sans cadre/avec cadre via cotes (`construireLignesAnnexe`). Entrées : bouton « Annexe A… » (modale de sélection, `src/app/annexe.js`) + invites dans les flux (dépôt après ajout simple/fin de chaînage via `enchainement_ids` ; retrait après retrait simple/lot, une annexe par artiste).
  - **Classement des documents** refactoré : `Documents\{année}\{Type}\` pour tous les générateurs.
- **Lot 3** (✓ fait) : **pochette de vente**. Architecture : présentation artiste = document **autonome mis en cache** (réutilisé tant que le profil ne change pas, signature SHA1 des champs), réutilisée par la pochette ; lettre+œuvre = document par vente (8 variantes FR/EN × personne/web × cadeau).
  - **Étape 1 ✓** : champs de vente `type_achat` / `est_cadeau` / `langue` (migration + formulaire). Colonnes artiste `presentation_path` / `presentation_sig`.
  - **Étape 2 ✓** : **présentation artiste** — `gabarit-presentation.html` (design en frise : CV année/rubriques/listes, exergue + attribution, espacement guillemets, fond blanc), `genererPresentationPdf` avec cache (`signaturePresentation`), `majPresentationArtiste`, bouton « Présentation PDF » sur la fiche artiste. Démo `demos/presentation-design.html`.
  - **Étape 3 ✓** : `gabarit-lettre.html` — lettre de remerciement (8 variantes FR/EN × personne/web × cadeau, `choisirLettre`) + fiche de l'œuvre, **garantie sur une page** (auto-réduction `window.ajusterApresRendu`, hook appelé par `genererPdf`).
  - **Étape 4 ✓** : bouton **« Produire la pochette »** (`genererPochette`) + invite automatique après enregistrement d'une vente. Dossier **`Documents\{année}\Pochettes\{client}\{facture}\`** : lettre+œuvre, **certificat officiel** (généré directement dans la pochette via `cheminCertificatOfficiel`), présentation réutilisée (cache), guide fixe. Affichés sur la fiche de vente (Voir / Dossier).
  - **« Version modifiée » générique (WYSIWYG)** : `ouvrirEditeurDocument` (fenêtre éditable + `preload-editeur.js` + `INJECT_EDIT_JS`), dispatcher `editerDocument(spec)`, lanceur renderer `src/app/editer-document.js`. Disponible pour lettre/certificat/présentation/facture/catalogue/annexe. Pour un doc de pochette → remplace le fichier de la pochette.
  - **Suppression de vente** : blocage « certificats liés » retiré (détache les certificats) ; propose d'effacer le dossier de pochette (`supprimerDossierPochette`, garde-fou : seulement sous `Documents\…\Pochettes\…`) + supprime les certificats du dossier.
  - Notes : « distinctions » **intégré au CV** (pas de champ séparé), démarche incluse ; `guide_certificat.pdf` dans `gabarits/actifs/`. **Reste pour Dave** : nomenclature des factures (basée sur la formule des images — à reprendre).
- **Lot 4** : refonte de la section **Documents** (tous types, rangement clair).
- **Lot 5** (✓ fait) : refonte de la **hiérarchie de la sidebar** — Accueil détaché + groupes Catalogue (Artistes, Œuvres) / Ventes (Clients, Ventes, Suivi) / Archives (Documents, Rapport). Markup + CSS seulement (`src/index.html`, `src/styles.css`) ; `majSidebarActif` intact (cible `.entree-sidebar[data-vue]`, ignore les intitulés `<div>`). Maquette : `demos/sidebar-hierarchie.html`. **Retrait** des cartes de stats en haut de la liste des Œuvres (au passage).

**Lot 0 livré et testé par Dave (OK dans l'app) :**

- **Certificat** : accent doré `#b9912f` → **rouge GVSJ `#900001`** (6 occurrences + halo de focus). Amorce l'identité rouge commune à tous les documents.
- **Fiche artiste** : à la création, fiscalité pré-remplie avec **TPS + TVQ** (numéros vides). **Validation bloquante** à l'enregistrement pour TPS (`9 + RT + 4`) et TVQ (`10 + TQ + 4`), **espaces ignorés** ; autres étiquettes et champs vides non bloquants (champ en rouge + dialogue d'erreur si invalide).
- **Sélecteur d'unité po ⇄ cm** sur le calculateur de prix (Outils) **et** sur les dimensions de la fiche d'œuvre. **Source de vérité toujours en pouces** (`calcPo` / `dimPo`) : le toggle convertit l'affichage ; format/orientation/prix/sauvegarde utilisent les pouces. Réutilise le composant segmenté `.taille-vue`. Démo : `demos/outils-unite-mesure.html`. Décision : le « convertisseur » séparé devient un **sélecteur d'unité sur l'outil en place**.

### Journal de session — 2026-06-19 (Lots 2, 3, 5 + refonte fiche artiste)

Grosse session « documents ». **Tout commité localement** sur `claude/interesting-sanderson-54354e` (**11 commits d'avance sur `origin/master`, rien de poussé ni publié — Dave fermera la session et reprendra ailleurs**).

- **Lot 5 ✓** — refonte de la **hiérarchie de la sidebar** (Accueil détaché + groupes Catalogue/Ventes/Archives) ; retrait des cartes de stats en haut de la liste Œuvres.
- **Lot 0 ✓** — certificat doré → rouge `#900001`, TPS+TVQ pré-remplis + validation des numéros, sélecteur d'unité po/cm.
- **Lot 2 ✓** — **catalogue artiste** (PDF 6/page) + **Annexes A dépôt (rouge) / retrait (bleu)** (table `annexes`, numéro `A-{préfixe}-NNN`, manuel + déclenchements dans les flux ajout/retrait).
- **Lot 3 ✓** — **pochette de vente** : bouton + **invite après enregistrement d'une vente** ; dossier **`Documents\{année}\Pochettes\{client}\{facture}\`** réunissant lettre+œuvre (8 variantes, garantie 1 page), **certificat officiel** (rangé dans la pochette via `cheminCertificatOfficiel`), présentation réutilisée (cache), guide fixe. **Présentation d'artiste** + cache par signature. **« Version modifiée » WYSIWYG générique** (`ouvrirEditeurDocument` + `preload-editeur.js`, dispatcher `editerDocument`, `src/app/editer-document.js`) pour tous les documents ; pour un doc de pochette, remplace le fichier dans la pochette. Suppression de vente débloquée (détache les certificats) + propose d'effacer le dossier de pochette (et ses certificats).
- **Refonte fiche artiste ✓** — 3 niveaux (en-tête / contenu / gestion grisée), **valeur dispo masquée** (clic pour révéler, re-masquée à la sortie souris), carte Présentation à hauteur stable (scroll) + bouton **« ⤢ »** (modale Bio/Démarche/CV). Démo : `demos/artiste-fiche-hierarchie.html`. CSS dans `styles.css` (sélecteurs `.hero-artiste`, `.contenu-artiste`, `.gestion-artiste`).

**Reporté / à reprendre la prochaine session :**
1. **Pousser** la branche (`git push`) / préparer une **release** (≥ v0.2.6) — puis livraison manuelle aux parents (toujours sur 0.2.0, voir encadré en tête).
2. **Nomenclature des factures** — Dave doit donner la formule (basée sur celle des images d'inventaire).
3. **Lot 1** — calculateur de commission (net artiste après TPS/TVQ).
4. **Lot 4** — refonte de la **section Documents** (regrouper certificats, factures, catalogues, annexes, rapports, **pochettes**).

### Journal de session — 2026-06-19 (suite — Lot 1 + ménage du plan)

Reprise dans le worktree `angry-heyrovsky-02b716` (mis à niveau sur `master` par fast-forward). Commits sur `claude/angry-heyrovsky-02b716`, **en avance sur `master`** (à fusionner) — rien de poussé ni publié.

- **Ménage du plan structuré (ETAT)** : chantiers qui ne vivaient que dans les journaux remontés dans le plan (Lot 1, Lot 4, nomenclature des factures, bug Acrobat) ; **#21 marqué livré** (était listé à faire) ; en-tête « Historique » corrigé v0.2.4 → v0.3.0.
- **Trois chantiers consignés** (demande de Dave) : **#22 Section d'aide** (nouveau), **#13 Tutoriel 1ʳᵉ ouverture**, **#2 Édition en batch** — tous axe A, démo HTML d'abord.
- **Lot 1 — calculateur de commission ✓** : nouvel outil dans la page **Outils** (net versé à l'artiste après TPS/TVQ, mêmes formules que la facture artiste). Sélecteur **Type d'œuvre** portant la cote (Peinture 50 / Sculpture 33 / Reproduction 50 après frais / Autre), cases TPS/TVQ depuis la config, rabais optionnels, tuile « Montant versé à l'artiste » + détail + note commission. Carte de référence « Commissions par type ». Démo `demos/calculateur-commission.html`. **Décisions tranchées** (A-VALIDER) : % par type ; pour la reproduction, **la galerie récupère ses frais avant le partage 50/50** ; type d'œuvre pré-rempli depuis `artiste.type`.
- **Note technique** : un champ `.form-champ` avec l'attribut `hidden` restait visible (le `display:flex` de `.form-champ` écrasait `hidden`) → règle `.form-champ[hidden] { display:none }` ajoutée. À garder en tête pour tout champ masqué conditionnellement.

**Reste à reprendre :** nomenclature des factures (formule de Dave) ; brancher la **cote par type sur la vraie facture artiste** + champ **coûts de production persistant** (repro) ; livraison manuelle v0.3.0 aux parents ; Lot 4 ; chantiers #22/#13/#2.

---

### Journal de session — 2026-06-20 (v0.4.0 publiée)

Grosse session de fonctionnalités, **fusionnée dans `master` et publiée en release `v0.4.0`** sur GitHub. Travail fait dans le worktree `angry-heyrovsky-02b716`.

**Livré (v0.4.0) :**
- **Lot 1 — calculateur de commission** (Outils ; net versé à l'artiste après TPS/TVQ ; cote par type Peinture 50 / Sculpture 33 / Reproduction 50 après frais / Autre).
- **Cote par type sur la vraie facture artiste** (`oeuvres.type` → Sculpture 33 %, sinon défaut config 50 %).
- **Section d'aide (#22)** — bouton « ? » flottant + panneau cherchable, ~65 articles.
- **Tutoriel de bienvenue (#13)** — visite hybride qui fait défiler toutes les sections ; rejouable depuis l'aide ; auto au 1er lancement (`config.tutoriel_vu`).
- **Lot 4 — refonte Documents** (groupement par type, filtres, icônes SVG, pochettes dépliables, source hybride base + scan disque) **+ vue Explorateur** (bascule Liste/Explorateur).
- **Réservation d'œuvres** (client + échéance + notes ; convertir en vente / libérer ; bloc tableau de bord enrichi).
- Correctifs : fenêtre adaptée à l'écran, icône emballage (boîte de livraison), padding carte réservation, boutons du tutoriel.

**Release & livraison :**
- `master` = `93bc21b`, poussé. Release **v0.4.0** publiée (auto-update ≥ 0.2.1).
- **Build complet prêt** : `F:\Galerie\Automatisation\GalerieApp\dist\Galeria Setup 0.4.0.exe` (477 Mo, catalogue + photos) — pour l'install manuelle chez les parents (toujours sur 0.2.0). **Tester la migration 0.2.0 → 0.4.0 sur une copie de leur base avant.**
- ⚠️ **`npm run release` et `npm run build:complet` doivent être lancés depuis le worktree PRINCIPAL** `F:\Galerie\Automatisation\GalerieApp` (qui a `node_modules` + Electron 42.4.0). Le worktree `angry-heyrovsky-02b716` n'a **pas** de `node_modules` → electron-builder y échoue (« Cannot compute electron version »). `npm start` y a fonctionné parce que… [à vérifier] — de toute façon, **builder depuis le principal**.
- ⚠️ Tout le lot v0.4.0 est **non vérifié visuellement par Claude** (résolveur computer-use ne capte pas la fenêtre Electron de dev) — **à confirmer par Dave**.

**Reporté / à reprendre :**
1. **Nomenclature des documents** — *recensement fait* (voir `A-VALIDER.md` → « Nomenclature des numéros et des fichiers »). Prochaine session : **définir la nomenclature générale unifiée** (Dave apporte la formule des images d'inventaire) et l'appliquer dans `src/pdf.js`.
2. **Reproductions** — brancher les **frais de production** sur la facture artiste (champ persistant + gabarit).
3. **Édition en batch (#2)** — vue tableau multi-lignes.
4. **Livraison aux parents** — installer le build complet v0.4.0 + tester la migration.

### Journal de session — 2026-06-29 (v0.5.0 — nomenclature + numéro de certificat)

Session « nomenclature », étendue à une refonte du numéro de certificat. **Tout commité, fusionné dans `master`, publié en `v0.5.0`.** Travail dans le worktree `affectionate-vaughan-9fbd10`.

**Livré (v0.5.0) :**
- **Nomenclature unifiée des noms de fichiers** (style « lisible français » : `Type Numéro — Entité.pdf`, accents/espaces). Helper unique `nomDocument()` dans `src/pdf.js`, appliqué aux ~10 générateurs ; re-génération propre (suppression de l'ancien fichier renommé) ; relecteur disque (`indexerTousLesDocuments`/`_nomLisible`) tolérant aux **anciens noms** déjà produits. Décisions (Dave) : style lisible, **numéros continus**, documents sans numéro restés datés.
- **Préfixes** : facture artiste **FA-2026**, facture client **FC-2026** (migration douce dans `config.js` : seules les configs au défaut historique `A-2026`/`F-2026` migrent), annexes **AD-** (dépôt) / **AR-** (retrait).
- **Refonte du numéro de certificat** : `{n° inventaire}-{séquentiel artiste}-{n° Sage}` (sans année). **Séquentiel par artiste** (`certificats.seq_artiste`, MAX+1, anciens `C-` ignorés). **N° de facture Sage requis** (`certificats.numero_sage`, `ventes.numero_facture_sage`) : invite bloquante au formulaire de certificat (aperçu live), champ sur la vente (source unique, pré-remplit), pochette reprend le n° Sage de la vente. **Nom de fichier daté** `Certificat {n° inventaire} — titre (artiste) {AAAA-MM-JJ}.pdf` (doublon même-jour → suffixe « (2) »). Anciens certificats `C-2026-NNN` non renumérotés ; compteur global `C-2026` retiré pour les certificats. IPC `certificats:apercu`. Démo `demos/certificat-numero-sage.html`.
- **Correctif** : `supprimerOeuvre` vérifie désormais les **certificats liés** (refus clair au lieu de l'erreur FK brute) — révélé par les tests du nouveau flux.
- **Correction nomenclature des images** (`nomenclature.js`) : underscore dans le titre (`Sault_en_Provence`), conforme à la formule de référence.

**DB :** migrations additives `certificats.seq_artiste` / `numero_sage`, `ventes.numero_facture_sage` (+ `schema.sql`). Testées (schéma frais + migration sur base ancienne + idempotence) via `node:sqlite` en mémoire.

**Release & build :** `master` = `80d05fd`, tag `v0.5.0` poussés ; **release v0.5.0 publiée** (build public, auto-update ≥ 0.2.1) via `npm run release` depuis le worktree principal. ⚠️ Non vérifié visuellement par Claude — **à confirmer par Dave dans l'app**.

**Reste / ouvert :**
1. **Livraison aux parents** (sur 0.2.0) — install manuelle du **build catalogue** : nouveau script **`npm run build:catalogue`** (`scripts/build-seed-catalogue.js`) = base catalogue **sans** clients/ventes/certificats/annexes (cache de présentation effacé, **statut des œuvres conservé**) + **photos d'œuvres réorganisées par artiste et renommées** selon la nomenclature (`construireNomFichier`), `image_path` mis à jour. Sortie : `dist\Galeria Setup 0.5.0 (catalogue).exe` (~331 Mo). ⚠️ **Builder app fermée** + nettoyer les entrées de test du catalogue (ex. artiste « Dave Belisle ») avant la livraison finale. (Le générateur lit la source en lecture seule ; les données live ne sont jamais modifiées.)
2. **Facture client FC vs Sage** : le n° de facture vient-il de Sage ou l'app garde-t-elle son compteur FC ? À trancher en Phase 3D/4.
3. **Reproductions** (frais de production sur la facture artiste) ; **édition en batch (#2)**.
4. Détail : à confirmer si chaque copie d'une édition est une œuvre distincte (n° d'inventaire différent) → le nom de fichier pourrait alors être `Certificat {n° inventaire}` seul.

#### Installateur — refonte UX (même session, jusqu'à `master` `148a9ce`)

Long travail sur l'expérience d'installation du **build catalogue** (~313 Mo). Décisions et solution finale :

- **Identité** : installateur **assisté** (`oneClick: false`), **en français** (`nsis.installerLanguages: ["fr_FR"]`, pas de sélecteur), **visuels Galeria** (fond Deep Navy + « Galeria » doré) via `build/installerHeader.bmp` (150×57) + `build/installerSidebar.bmp` (164×314), convertis depuis `gabarits/actifs/installer-galeria-{grande,bandeau}.png` par `scripts/build-installer-images.js` (PNG→BMP 24 bits ; electron-builder les détecte automatiquement). **`runAfterFinish: false`** (l'app lancée automatiquement bloquait une désinstall immédiate). ⚠️ Branding = **produit Galeria**, pas la marque GVSJ (un commit `e10c85c` a mis le logo GVSJ par erreur, corrigé ensuite).
- **Le gros problème — gel à l'install ET à la désinstall** : l'installateur posait/supprimait **540 fichiers de photos un par un** (218 Mo) → interface gelée, **Annuler grisé**, des minutes. `compression: store` n'a **rien changé** (le coût est le nombre de fichiers + le scan antivirus par fichier, pas la compression « solide »). Une **barre animée est impossible** (l'UI est gelée pendant l'opération synchrone NSIS).
- **Solution retenue — paquet unique** : `scripts/pack-photos.js` empaquette tout `seed-photos/` en **un seul fichier `seed/photos.pack`** (format maison « GALPACK1 » : magie 8 o + longueur d'index uint32 LE + index JSON `[[cheminRelatif, taille], …]` + données concaténées), puis vide `seed-photos/`. L'installateur ne pose/supprime alors **qu'un fichier** → rapide. Au **1er lancement**, `src/db/seedPhotos.js` **déballe** le paquet vers `Documents\Galeria\Photos\` avec la **barre du splash** (« Préparation des photos X / N ») — le travail (538 fichiers) devient **visible et progressif**. `getSeedPackPath()` ajouté à `paths.js` ; repli sur l'ancien dossier `seed-photos/` conservé (compat/public). Empaquetage branché dans `prepare:assets:catalogue` **et** `:complet` ; `build-photos-seed-vide.js` (public) efface tout paquet résiduel. **Photos en pleine résolution inchangées** (exigence : la galerie en a besoin au-delà de l'app).
- **Faux problème de test** : « chaque install de plus en plus longue » = **charge système accumulée** par les cycles install/désinstall/fermeture-forcée répétés (verrous de fichiers, antivirus, file d'attente). **Un simple redémarrage a tout réglé** — l'installateur était sain. Vérifié au passage : disque OK (494 Go libres), dossier d'install propre (pas d'accumulation de résidus).
- **Détection auto du catalogue livré** (`master` `0343d2c`) : résout le piège du déploiement (les parents ont déjà une base 0.2.0 → le seed catalogue n'était jamais appliqué). Chaque build catalogue est **tamponné** (`meta.catalogue_id`, `INSERT` dans `build-seed-catalogue.js`). Au démarrage (`app.js` → `catalogue-livraison.js`), si l'ID embarqué ≠ celui de la base de l'utilisateur (ou base ancienne sans tampon) **et** pas déjà refusé → **dialogue interne** « Charger le nouveau catalogue ? ». Oui → IPC `catalogue:charger` : **sauvegarde** `Sauvegardes\galerie-avant-catalogue-{stamp}.db`, fermeture base, remplacement par le seed, `forcer_photos_catalogue=true`, **redémarrage** ; au redémarrage, `seedPhotosIfNeeded({forcer:true})` re-déballe les photos (splash). **Garde-fous** : jamais d'écrasement silencieux (sauvegarde + question) ; build public = seed vide sans tampon → **jamais de proposition** (auto-update sûr) ; refus mémorisé (`config.catalogue_refuse`). Table `meta` (schema + migration), `lireCatalogueId()` dans `database.js`.

### Journal de session — 2026-06-30 (Édition en lot des œuvres)

Session « édition en batch (#2) », démo HTML d'abord (préférence Dave), puis intégration. Travail dans le worktree `flamboyant-elion-d27838`. **Rien poussé ni commité** (en attente du feu vert de Dave).

- **Démo validée par Dave** : `demos/edition-batch.html` — tableur multi-lignes, édition cellule par cellule, « Appliquer à la sélection », groupes de colonnes, barre « Enregistrer tout ». (Le gel des 1res colonnes a été retiré : `sticky` + masquage de colonnes se combinent mal en CSS ; raffinement possible plus tard.)
- **Intégration dans l'app** :
  - **Mutation** `modifierOeuvresLot(modifs)` (`src/db/mutations.js`) — UPDATE **partiel** par ligne en **une transaction** (BEGIN/COMMIT/ROLLBACK), whitelist `COLS_LOT_AUTORISEES`, **recalcul auto** dimensions/format/orientation quand H/L/P changent (helpers `calculerFormat`/`calculerOrientation`/`formaterDimensionsTexte` ajoutés côté serveur, override manuel du format préservé), validations (titre non vidable, statut). IPC `oeuvres:modifier-lot` (`main.js`) + API `oeuvresModifierLot` (`preload.js`).
  - **Requête** `listerOeuvres` enrichie : `hauteur, largeur, profondeur, emplacement, exposition_actuelle` (l'éditeur en a besoin ; la liste normale les ignore).
  - **Vue** `src/app/vues/oeuvres-batch.js` (`monterEditeurLot`) + CSS `.editeur-lot` / `.mode-lot` dans `styles.css`. Bascule via un bouton **« Édition en lot »** injecté dans l'en-tête de la page Œuvres (`oeuvres-liste.js`) ; en mode lot, l'en-tête/contrôles de la liste sont masqués et l'éditeur prend la place ; « Quitter » recharge les œuvres (reflète les enregistrements) avec garde-fou si modifications non enregistrées.
- **Tests** : mutation testée en isolation (`node:sqlite` en mémoire, stub de `database`) — 17/17 (maj partielle, recalcul dims, format manuel préservé, rollback sur statut invalide, whitelist, titre vide refusé). Module renderer testé en **banc d'essai navigateur** (import réel + `window.api` stubé) : rendu, édition inline + batch, **payload IPC exact** `[{id, champs}]`, masquage de groupe, quitter. ⚠️ **Pas vérifié dans la fenêtre Electron** (résolveur ne la capte pas) → **à confirmer par Dave**.
- **Reste / ouvert** : inchangé (reproductions, facture client FC vs Sage, détail nomenclature d'édition) ; livraison aux parents toujours côté Dave.

### Journal de session — 2026-06-30 (suite — Génération de descriptions par IA)

Nouvelle fonction décidée avec Dave : générer la description d'une œuvre **directement dans l'app** (Claude voit l'image + suit les consignes par artiste), en plus du flux « Copier pour ChatGPT » (conservé en repli). **Démo d'abord, validée**, puis intégration. Travail dans le worktree `flamboyant-elion-d27838`. **Commité sur la branche, non poussé.**

- **Décisions** : fournisseur **Claude Haiku 4.5** (`claude-haiku-4-5`) — meilleur rapport coût/qualité pour image + courte description FR (~0,4 ¢/description), très bon sur les consignes de style. Comparé objectivement à OpenAI GPT-4o/4o-mini (voir la conversation). **Clé = celle de Dave**, collée une fois dans les Réglages de la machine des parents à la livraison (facturée à Dave, révocable/plafonnable côté console.anthropic.com). Rappel clarifié avec Dave : **un abonnement ChatGPT/Claude ≠ clé API** (comptes et facturations distincts ; l'API ne touche pas aux tokens de l'abonnement).
- **Sécurité de la clé** : chiffrée via **`safeStorage` (DPAPI Windows)**, rangée chiffrée (base64) dans `config.json` → **jamais en clair, jamais dans le code, jamais dans un build** (les seeds ne copient que `galerie.db` + photos). Même copiée, illisible sur une autre machine. Donc **la clé de Dave ne suit PAS** dans la livraison ; il faut la (re)saisir une fois sur le poste des parents.
- **Implémenté** : `src/ia.js` (`genererDescription`, dépendance **`@anthropic-ai/sdk` ^0.107**, requise paresseusement) ; `main.js` (clé chiffrée `definir/effacer/obtenirCleAnthropic`, `genererDescriptionPourOeuvre` / `…Inline` réutilisant `assemblerPromptIA` + l'image base64, IPC `ia:generer-description`/`-inline`/`definir-cle`/`effacer-cle`/`cle-definie`) ; `preload.js` ; bouton **« Générer la description »** sur la fiche d'œuvre (`oeuvre-fiche.js`, principal, à côté de « Copier pour ChatGPT » ; remplit le champ, invite vers les Réglages si pas de clé) ; champ **clé** + statut dans **Réglages → IA** (`reglages.js`, géré hors du form, ne marque pas « modifié ») ; CSS `.ia-cle-*` ; `config.js` (`ia.cle_anthropic`). Démo `demos/ia-generer-description.html`.
- **Tests** : syntaxe OK (CJS + ESM) ; `ia.js` sans clé → `NO_KEY` ; **forme de l'appel SDK validée** (fausse clé → **401 `invalid x-api-key`**, donc modèle + blocs image/texte acceptés). **Pas d'appel réel réussi** (pas de vraie clé) — à confirmer par Dave dans l'app.
- ⚠️ **Pour tester/exécuter** : le SDK est installé (`--no-save`) dans le `node_modules` du **worktree principal**, et `src/ia.js` est sur la **branche** → il faut **fusionner la branche dans `master`** (ou disposer de `node_modules` dans le worktree) pour lancer l'app avec la fonction. `@anthropic-ai/sdk` est ajouté à `package.json` (donc empaqueté par electron-builder dans le build des parents).
- **Reste** : Dave teste (colle sa clé dans Réglages → IA, génère sur une fiche) ; ensuite éventuel bump/release.

### Journal de session — 2026-06-30 (suite — Consignes IA + sortie bilingue)

Application du document **`gabarits/Consignes-IA-descriptions-oeuvres.md`** (set global galerie + 19 sets par artiste, déduits du corpus du site). **Commité sur `master`, non poussé.**

- **Set par artiste → base** : `artistes.instructions_ia` rempli pour les 19 artistes (la « Consigne IA prête à l'emploi » de chacun) via `scripts/appliquer-consignes-ia.js` (parse le doc, **sauvegarde la base** dans `Sauvegardes\galerie-avant-consignes-ia-*.db`, apparie par nom complet insensible accents/casse, idempotent). Les 19 ont matché exactement (pseudonymes « LO (Laurent Torregrossa) » / « Sofia (Sophie Lebeuf) » inclus) ; « Dave Belisle » (test) laissé tel quel. **Suit aux parents via `build:catalogue`** (seed depuis la base live).
- **Set global → champ éditable des Réglages** (préférence de Dave). Le set global est la **valeur par défaut** du champ « Consignes générales de la galerie » (Réglages → IA) : constante `CONSIGNES_GALERIE_DEFAUT` dans `src/config.js` (`DEFAULTS.ia.instructions_galerie`). Il est donc **modifiable dans l'app**, empaqueté dans le build (défaut dans le code), et appliqué aux configs existantes par une **migration unique** (`migrerConfig` + marqueur `consignes_galerie_init` : remplit si vide, ne réécrit pas un champ personnalisé ni la clé, respecte un vidage volontaire). `assemblerPromptIA` injecte simplement `config.ia.instructions_galerie` (→ s'applique à la **génération directe ET au flux ChatGPT**). Migration testée (3 scénarios : backfill+clé préservée / vidage volontaire respecté / install neuve).
- **Sortie bilingue (FR puis EN)** : exigence du document, **portée par les consignes éditables** (le défaut du champ galerie dit « Produis toujours deux versions… Français / English »), pas figée dans le code. `SYSTEME` de `src/ia.js` reste minimal (il défère aux consignes du message) ; demande neutre dans `assemblerPromptIA`. `max_tokens` 800 → 1500. **Vérifié** : le champ `description` n'est utilisé dans **aucun gabarit PDF** ni `pdf.js` → le bilingue ne casse aucun document français (il alimente la fiche + le futur site).
- **Tests** : syntaxe OK ; dry-run du script = 19/19 appariés ; application réelle = 19 mis à jour (vérifié en base). **À confirmer par Dave dans l'app** : générer une description et vérifier le bilingue + le style par artiste (avec sa clé).
- **Reste** : rien de bloquant. À la prochaine livraison, `build:catalogue` embarquera les consignes par artiste ; le set global part déjà avec le code.

### Journal de session — 2026-06-30 (suite — Reproductions : frais de production)

Premier chantier de la nouvelle feuille de route (ordre convenu : **1. reproductions · 2. sécurité · 3. Phase 5 Web · 4. Phase 4 Sage** — Phases 4 et 5 inversées sur demande de Dave). **Démo d'abord (validée)**, puis intégration. **Commité sur la branche + `master` (local), non poussé.**

- **Décision (Dave)** : frais de production saisis sur la **fiche d'œuvre**, **affichés seulement pour les types reproduction/giclée**. (Tranche le point ouvert d'A-VALIDER « où saisir les frais de repro ».)
- **Implémenté** : colonne `oeuvres.frais_production` (schema + migration additive + `COLONNES_OEUVRE`) ; champ conditionnel dans la carte Commerce de la fiche d'œuvre (`oeuvre-fiche.js`, helper `estReproType`, bascule sur le champ « type ») ; `obtenirVente` ramène `frais_production` ; `pdf.js` `preparerDonneesFactureArtiste` passe `frais_production` dans `montants`, **borné au type reproduction** (`estReproductionType`) ; gabarit `gabarit-facture-artiste.html` : lignes « Frais de production » + « Net après frais » (masquées si 0), cote au net (« 50 % du net »). Couvre génération + « version modifiée ».
- **Calcul** : net = prix de vente − frais ; artiste = net × (100 − cote)/100 ; galerie = frais + cote sur net. Ex. repro 600 $, frais 150 $, cote 50 % → net 450, artiste 225, galerie 375. Sans frais → identique à avant.
- **Tests** : syntaxe OK ; isolé `node:sqlite` 8/8 (colonne au schéma + migration base ancienne + idempotence + persistance) ; gabarit réel vérifié dans l'aperçu (repro + rétro-compat). **À confirmer par Dave dans l'app**.
- **Reste de la feuille** : sécurité (impérative) → Phase 5 Web → Phase 4 Sage (« jamais d'écriture directe dans Sage »). Facture client parquée jusqu'à Phase 4. Voir la section « Plan structuré » et `A-VALIDER.md`.

---

## Notes techniques pour l'intervenant suivant

- **Aucune commande de build automatique requise** au quotidien. `npm start` lance l'app en dev.
- **Build final** = `npm run build` (génère icône via pngjs, copie DB+photos depuis `Documents\Galeria\`, package via electron-builder). Mode Développeur Windows requis (symlinks).
- **Variantes de build** : `build:complet` (catalogue + photos, données live telles quelles) · `build:public` (DB vide + sans photos, utilisé par `release`) · **`build:catalogue`** (catalogue sans clients/ventes/certificats/annexes, statut des œuvres conservé, **photos d'œuvres classées par artiste et renommées** via `scripts/build-seed-catalogue.js`). Toutes lisent `Documents\Galeria\` en lecture seule ; **fermer l'app avant** pour un seed net.
- **Photos embarquées = paquet unique** : `scripts/pack-photos.js` empaquette `seed-photos/` → **`seed/photos.pack`** (un seul fichier, format « GALPACK1 »), puis vide `seed-photos/`. Branché dans `prepare:assets:catalogue` et `:complet`. Au 1er lancement, `src/db/seedPhotos.js` déballe le paquet vers `Documents\Galeria\Photos\` avec la barre du splash. **Raison** : poser 540 fichiers individuels via NSIS gèle l'install/désinstall (scan antivirus par fichier) ; un seul gros fichier est rapide. `getSeedPackPath()` dans `paths.js`.
- **Config installateur (`nsis`)** : assisté (`oneClick:false`), **français** (`installerLanguages:["fr_FR"]`), `runAfterFinish:false`, visuels `build/installer{Header,Sidebar}.bmp` régénérés par `scripts/build-installer-images.js` depuis `gabarits/actifs/installer-galeria-*.png`. Renommer la sortie `dist\Galeria Setup X.Y.Z.exe` (le build catalogue écrase le build public local — la release GitHub reste intacte).
- **Migrations DB** : ajouter dans `src/db/migrations.js` (additif). Modifier aussi `src/db/schema.sql` pour les installations fraîches.
- **Config** : ajouter un champ dans `DEFAULTS` de `src/config.js`. Le merge récursif gère le hot-add.
- **Dialogues** : `import { confirmer, alerter } from '../dialogue.js'`.
- **Flux import** : `import { fluxImport } from '../flux-import.js'`.
- **Photos** : URL via `urlPhoto(cheminRelatif)` qui produit `galerie://photos/...` (protocole défini dans `main.js`).
- **PDFs** : générés via `src/pdf.js`. Sortie dans `Documents\Galeria\Documents\{annee}\`. Ouvre dans visionneur via `shell.openPath`, dossier via `shell.showItemInFolder`.
- **Sidebar dynamique** : `majSidebarActif(nomVue)` dans `marque.js`, appelée automatiquement par le router. Ajouter à `SECTIONS_NAV` pour une nouvelle section.
- **Pays/subdivision** : `champPays` + `champSubdivision` + `brancherChangementPays` dans `commun.js`.
- **Variables visuelles** : toutes dans `src/theme.css`. Aucune valeur en dur dans `styles.css`.
- **Polices** : embarquées dans `src/fonts/`. Déclarées via `@font-face` au sommet de `theme.css`.
- **Préférences UI persistées** (vue grille/liste, tri) : `localStorage` (clés `oeuvres-vue`, `oeuvres-tri`, `artistes-vue`, `artistes-tri`).
- **Release** : `npm run release` (script `scripts/release.js`) récupère le token via `gh auth token` (GitHub CLI installé + `gh auth login` fait une fois), bâtit le public et publie sur GitHub Releases. **Plus aucun token à manipuler.** Bumper `package.json` + `git tag` + push avant.
- **Nomenclature des fichiers photo** : `src/db/nomenclature.js` → `construireNomFichier(oeuvre)`. Forme `(numéro_inventaire)-(titre slug)-(formatL)(HxLxP)-(médiumL)(supportL)-(signatureL)(année)`. Codes = 1re lettre de chaque mot sans accent. Utilisé par le garde-fou Sage ; à réutiliser pour le déplacement physique des photos (Jalon 5).
- **Bento (fiches + formulaires)** : grille `.grille-bento` (12 col) + cartes `.carte` avec spans `.span-N`. Les cartes de formulaire ont leur padding via `.formulaire .grille-bento > .carte`. Photo/image d'édition : `.zone-photo-edition` / `.zone-image-edition` (3 col) avec overlay d'icônes `.photo-action-btn`.
- **Suivi cycle de vie inline** : IPC `oeuvreMajPreparation(id, data)` et `venteMajCycle(id, data)` font un UPDATE partiel ; le renderer recharge le bundle et redessine après chaque changement.
- **Migrations versionnées** : `PRAGMA user_version` sert maintenant de marqueur pour les backfills ponctuels (version 1 = backfill Sage/site du jalon 3). Incrémenter pour un nouveau backfill unique.
- **Git** : 3 commits sur master. Branche `sauvegarde-avant-ui` (`57d95b0`) comme point de retour pour annuler la refonte en cas de besoin (`git checkout sauvegarde-avant-ui`).
- **Mémoires importantes** déjà enregistrées dans `C:\Users\Dave\.claude\projects\F--Galerie-Automatisation-GalerieApp\memory\` (rôle Dave, modèle déploiement, catalogue pré-construit, actifs de marque, choix SQLite).
