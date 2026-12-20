// Module de calcul des prix suggérés à partir des cotes d'un artiste et des
// dimensions d'une œuvre. Utilisé par la fiche d'œuvre (affichage du prix
// suggéré + bouton « Utiliser ») et par le calculateur autonome (Outils).
//
// Modèle :
//   artiste.cotes (JSON, peut être null) = [
//     { medium, taille, unite, prix_pref }, …
//   ]
//   - medium : 'Tous' ou un médium spécifique (ex. 'Acrylique')
//   - taille : 'Tous' ou 'Petit' / 'Moyen' / 'Grand' / 'Très grand'
//   - unite  : 'lineaire' (H + L), 'carre' (H × L) ou 'fixe'
//   - prix_pref : tarif préférentiel par unité, en $/po (linéaire) ou $/po² ;
//                 aucun pour 'fixe'
//
// Formule :
//   base              = (unite === 'carre' ? H × L : H + L)
//   prix_preferentiel = prix_pref × base
//   prix_courant      = (prix_pref + 2) × base — ou prix_pref × base pour une
//                       œuvre que la galerie n'encadre pas (raisonSansCadre).
//                       Le supplément de 2 $ s'ajoute à la cote (par unité),
//                       pas au prix final. Sur une cote en $/po linéaire avec
//                       H+L = 70, ça revient au même qu'un supplément de
//                       2 × (H+L) ; sur une cote en $/po², c'est différent.
//
// Cote 'fixe' (demande du 2026-11-01) : l'artiste donne son prix œuvre par
// œuvre. Rien ne se calcule au pouce ; Galeria ajoute seulement le cadre,
// 2 $ × (H + L). Le prix de l'artiste n'est pas stocké : c'est le prix régulier
// moins le cadre, la règle même de la facture artiste (src/prix-cadre.js).
//
// Si plusieurs cotes matchent, on prend la plus spécifique :
//   1. medium === oeuvre.medium ET taille === oeuvre.taille
//   2. medium === 'Tous'        ET taille === oeuvre.taille
//   3. medium === oeuvre.medium ET taille === 'Tous'
//   4. medium === 'Tous'        ET taille === 'Tous'

const UNITES_COTES = new Set(['lineaire', 'carre', 'fixe']);
const SUPPLEMENT_CADRE = 2;

export function parserCotes(brut) {
  if (!brut) return [];
  let arr;
  try {
    arr = typeof brut === 'string' ? JSON.parse(brut) : brut;
  } catch {
    return [];
  }
  if (!Array.isArray(arr)) return [];
  return arr
    .map((c) => ({
      medium: (c?.medium || 'Tous').trim() || 'Tous',
      taille: (c?.taille || 'Tous').trim() || 'Tous',
      unite: UNITES_COTES.has(c?.unite) ? c.unite : 'lineaire',
      prix_pref: Number(c?.prix_pref) || 0,
    }))
    .filter((c) => c.unite === 'fixe' || c.prix_pref > 0);
}

// ⚠ COPIE MIROIR de raisonSansCadre() / estEncadrable() dans src/prix-cadre.js,
// qui fait la facture artiste : même texte, à modifier dans les DEUX fichiers.
// Un cadre ajouté ici que la facture ne retire pas, et l'artiste est payé sur
// le cadre.
// Les œuvres que la galerie n'encadre pas : leur prix ne porte pas le
// supplément, et la facture de l'artiste n'en retire donc aucun.
//   - sculptures et reproductions (choix de Dave, 2026-09-28) ;
//   - œuvres sur papier, fusains et aquarelles (Joanne, 2026-11-28) : « il ne
//     faut pas enlever le 2 $ pour le cadre, il n'est pas ajouté au départ ».
// Ses mots — « Œuvre sur papier », « Fusain », « Aquarelle » — sont les types
// DU SITE. Dans Galeria le type ne vaut que Peinture, Sculpture ou
// Reproduction (TYPES_SITE, src/web/woocommerce.js, range le papier sous
// « Peinture ») : c'est le SUPPORT et le MÉDIUM de la fiche qui le disent.
// « sur papier » dans le médium couvre « Acrylique sur papier » resté d'un
// seul tenant ; « papier » seul n'y suffit pas (un collage de papier sur toile
// est encadré).
// Rend la raison, pour l'afficher ; '' quand l'œuvre est encadrée.
// Accepte un type seul (chaîne), comme avant, ou l'œuvre entière.
export function raisonSansCadre(oeuvre) {
  const o = typeof oeuvre === 'string' ? { type: oeuvre } : (oeuvre || {});
  const plat = (s) => String(s || '').normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
  const type = plat(o.type);
  if (type.includes('sculpt')) return 'sculpture';
  if (/reprod|gicl/.test(type)) return 'reproduction';
  const medium = plat(o.medium);
  if (plat(o.support).includes('papier') || medium.includes('sur papier')) return 'œuvre sur papier';
  if (/\bfusain/.test(medium)) return 'fusain';
  if (/\baquarelle/.test(medium)) return 'aquarelle';
  return '';
}
export function estEncadrable(oeuvre) {
  return !raisonSansCadre(oeuvre);
}

// Comparaison normalisée (insensible à la casse, aux accents et aux espaces
// autour). Le matching « Tous » reste exact (la chaîne « Tous » n'est pas
// confondue avec un médium ou une taille saisis par l'utilisateur).
function normMatch(s) {
  return (s || '').toString().normalize('NFD').replace(/\p{Mn}/gu, '').trim().toLowerCase();
}
function eq(a, b) {
  return normMatch(a) === normMatch(b);
}

export function trouverCoteApplicable(cotes, { medium, taille } = {}) {
  if (!Array.isArray(cotes) || cotes.length === 0) return null;
  const mediumNorm = (medium || '').trim();
  const tailleNorm = (taille || '').trim();

  // Priorités : exact medium + exact taille > 'Tous' + exact taille >
  //             exact medium + 'Tous' taille > 'Tous' + 'Tous'.
  const ordres = [
    (c) => mediumNorm && eq(c.medium, mediumNorm) && tailleNorm && eq(c.taille, tailleNorm),
    (c) => eq(c.medium, 'Tous') && tailleNorm && eq(c.taille, tailleNorm),
    (c) => mediumNorm && eq(c.medium, mediumNorm) && eq(c.taille, 'Tous'),
    (c) => eq(c.medium, 'Tous') && eq(c.taille, 'Tous'),
  ];
  for (const test of ordres) {
    const trouve = cotes.find(test);
    if (trouve) return trouve;
  }
  return null;
}

export function calculerPrixSuggere({ artiste, oeuvre } = {}) {
  if (!artiste || !oeuvre) return null;

  const h = Number(oeuvre.hauteur) || 0;
  const l = Number(oeuvre.largeur) || 0;
  if (h <= 0 || l <= 0) return null;

  const cotes = parserCotes(artiste.cotes);
  if (!cotes.length) return null;

  const cote = trouverCoteApplicable(cotes, {
    medium: oeuvre.medium,
    taille: oeuvre.format,
  });
  if (!cote) return null;
  if (cote.unite === 'fixe') return prixFixe(cote, oeuvre, h, l);

  // Sans cadre, le prix courant EST le prix préférentiel. Avant le 2026-12,
  // seule la cote « fixe » regardait si l'œuvre s'encadre : une cote ordinaire
  // ajoutait 2 $ à tout, alors que la facture artiste n'en retirait rien pour
  // une sculpture ou une reproduction.
  const sans_cadre = raisonSansCadre(oeuvre);
  const base = cote.unite === 'carre' ? h * l : h + l;
  const prix_preferentiel = cote.prix_pref * base;
  const cote_courante = cote.prix_pref + (sans_cadre ? 0 : SUPPLEMENT_CADRE);
  const prix_courant = cote_courante * base;

  const uniteLib = cote.unite === 'carre' ? 'po²' : 'po lin';
  const baseLib = cote.unite === 'carre' ? `${h} × ${l} = ${base.toFixed(1)} ${uniteLib}` : `${h} + ${l} = ${base.toFixed(1)} ${uniteLib}`;

  return {
    cote,
    cote_courante,
    sans_cadre,
    prix_preferentiel: arrondiPrix(prix_preferentiel),
    prix_courant: arrondiPrix(prix_courant),
    base,
    formule_preferentiel: `${cote.prix_pref} $/${uniteLib} × ${baseLib} = ${formaterMontant(prix_preferentiel)}`,
    formule_courant: sans_cadre
      ? `Pas de cadre (${sans_cadre}) : le prix courant est le prix préférentiel.`
      : `${cote_courante} $/${uniteLib} (cote courante = préf + 2 $) × ${baseLib} = ${formaterMontant(prix_courant)}`,
  };
}

// Cote « prix fixe » : le cadre seul se calcule. Le prix préférentiel se lit
// dans le prix régulier de l'œuvre, comme le fait la facture artiste
// (prixRegulierPreferentiel) : un cadre qui atteindrait le prix ne se retire pas.
function prixFixe(cote, oeuvre, h, l) {
  const sans_cadre = raisonSansCadre(oeuvre);
  const cadre = sans_cadre ? 0 : Math.round(SUPPLEMENT_CADRE * (h + l));
  const prix = Number(oeuvre.prix) || 0;
  return {
    cote,
    fixe: true,
    sans_cadre,
    base: h + l,
    cadre,
    prix_courant: prix > 0 ? arrondiPrix(prix) : null,
    prix_preferentiel: prix > 0 ? arrondiPrix(cadre > 0 && cadre < prix ? prix - cadre : prix) : null,
    formule_cadre: cadre > 0
      ? `cadre ${SUPPLEMENT_CADRE} $ × (${h} + ${l}) po lin = ${formaterMontant(cadre)}`
      : `pas de cadre (${sans_cadre})`,
  };
}

function arrondiPrix(n) {
  return Math.round(Number(n) || 0);
}

export function formaterMontant(n) {
  const v = Number(n) || 0;
  return v.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 });
}

// Helpers pour l'UI éditeur de cotes : générer une grille par défaut.
// « Hors normes » est une taille QUI NE SE CALCULE PAS : calculerFormat() ne la
// renvoie jamais (voir SEUILS_FORMAT plus bas, volontairement inchangé). On
// l'attribue à la main sur la fiche d'une œuvre, et la cote correspondante
// s'applique alors comme n'importe quelle autre taille.
export const TAILLES_COTES = ['Petit', 'Moyen', 'Grand', 'Très grand', 'Hors normes'];

export function cotesParDefaut() {
  // Mode simplifié : une seule cote « Tous médiums + Toutes tailles ».
  return [{ medium: 'Tous', taille: 'Tous', unite: 'lineaire', prix_pref: 0 }];
}

// ===== Dérivés des dimensions (source unique côté interface) =====
// Le format vient de la moyenne géométrique √(H × L) : le côté d'un carré de
// même surface, ce qui colle au « ressenti » pour les œuvres très allongées
// (ex. 12 × 72 → 29" → Moyen). Seuils calés empiriquement sur 476 œuvres déjà
// étiquetées (cf. scripts/analyse-seuils-format.js). La profondeur est ignorée
// (épaisseur du châssis, pas la taille perçue).
//
// ⚠ Ces trois règles existent en double dans `src/db/mutations.js` (processus
// principal, CommonJS — utilisées par l'édition en lot). Les deux copies
// doivent rester identiques : toute modification ici doit y être reportée.
export const SEUILS_FORMAT = [
  { max: 16, libelle: 'Petit' },
  { max: 30, libelle: 'Moyen' },
  { max: 42, libelle: 'Grand' },
  { max: Infinity, libelle: 'Très grand' },
];

export function calculerFormat(h, l) {
  const H = Number(h) || 0;
  const L = Number(l) || 0;
  if (H <= 0 || L <= 0) return '';
  const equivalent = Math.sqrt(H * L);
  for (const seuil of SEUILS_FORMAT) {
    if (equivalent <= seuil.max) return seuil.libelle;
  }
  return '';
}

export function calculerOrientation(h, l) {
  const H = Number(h) || 0;
  const L = Number(l) || 0;
  if (H <= 0 || L <= 0) return '';
  if (L > H * 1.05) return 'Horizontale';
  if (H > L * 1.05) return 'Verticale';
  return 'Carrée';
}

export function formaterDimensionsTexte(h, l, p) {
  const arr = [h, l, p].map((v) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : null;
  });
  // On garde au moins H et L si présents ; on inclut P seulement s'il y a une valeur.
  const visibles = arr[2] != null ? arr : arr.slice(0, 2);
  if (!visibles.some((v) => v != null)) return '';
  return visibles.map((v) => (v != null ? String(v) : '?')).join(' × ') + ' po';
}

// Cote (commission) de la galerie selon le type d'œuvre.
// ⚠ Miroir de `coteGaleriePourType()` dans `src/pdf.js` (processus principal),
// qui produit la facture artiste. Les deux doivent rester identiques, sinon le
// montant annoncé au calculateur diffère du montant facturé.
export function coteGaleriePourType(typeOeuvre, config) {
  const defaut = config?.documents?.cote_galerie_pourcent || 50;
  const t = (typeOeuvre || '').toLowerCase();
  if (t.includes('sculpt')) return 33;
  return defaut;
}
