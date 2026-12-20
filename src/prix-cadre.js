// Supplément d'encadrement : les 2 $ par unité que la galerie ajoute à la cote
// de l'artiste pour afficher le prix COURANT, encadré (voir prix_courant dans
// src/app/calcul-prix.js).
//
// L'encadrement est le travail de la galerie, pas celui de l'artiste : sa
// facture se fait au tarif PRÉFÉRENTIEL (décision de Dave, 2026-09-28). Ce
// module dit combien retirer ; la facture (src/pdf.js) le retire sans
// l'écrire sur le document — l'artiste voit directement le bon montant, pas
// une soustraction à expliquer.
//
// ⚠ COPIE MIROIR (partielle) de `src/app/calcul-prix.js` (interface, ESM) :
// même recherche de cote applicable et même base (H + L, ou H × L). Le
// processus principal (CommonJS) et l'interface ne partagent pas de module ;
// toute modification de la formule doit être reportée dans les DEUX fichiers.
//
// Une cote « fixe » (l'artiste donne son prix œuvre par œuvre) n'a pas de
// tarif ; son cadre se compte au pouce linéaire, 2 $ × (H + L).

const SUPPLEMENT_CADRE_PAR_UNITE = 2;
const UNITES_COTES = new Set(['lineaire', 'carre', 'fixe']);

const norm = (s) => String(s || '').normalize('NFD').replace(/\p{Mn}/gu, '').trim().toLowerCase();
const eq = (a, b) => norm(a) === norm(b);

function parserCotes(brut) {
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

// Du plus précis au plus général, comme le calculateur de prix de l'interface.
function coteApplicable(cotesBrut, { medium, taille } = {}) {
  const cotes = parserCotes(cotesBrut);
  if (!cotes.length) return null;
  const m = (medium || '').trim();
  const t = (taille || '').trim();
  const ordres = [
    (c) => m && eq(c.medium, m) && t && eq(c.taille, t),
    (c) => eq(c.medium, 'Tous') && t && eq(c.taille, t),
    (c) => m && eq(c.medium, m) && eq(c.taille, 'Tous'),
    (c) => eq(c.medium, 'Tous') && eq(c.taille, 'Tous'),
  ];
  for (const test of ordres) {
    const trouve = cotes.find(test);
    if (trouve) return trouve;
  }
  return null;
}

// ⚠ COPIE MIROIR de raisonSansCadre() / estEncadrable() dans
// src/app/calcul-prix.js : même texte, à modifier dans les DEUX fichiers.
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
function raisonSansCadre(oeuvre) {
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
function estEncadrable(oeuvre) {
  return !raisonSansCadre(oeuvre);
}

// 0 dès qu'on ne peut rien affirmer : type non encadrable, dimensions
// absentes, artiste sans cote. Mieux vaut la facture d'avant qu'une déduction
// inventée.
function supplementEncadrement(oeuvre, artiste) {
  if (!oeuvre || !artiste || !estEncadrable(oeuvre)) return 0;
  const h = Number(oeuvre.hauteur) || 0;
  const l = Number(oeuvre.largeur) || 0;
  if (h <= 0 || l <= 0) return 0;
  const cote = coteApplicable(artiste.cotes, { medium: oeuvre.medium, taille: oeuvre.format });
  if (!cote) return 0;
  const base = cote.unite === 'carre' ? h * l : h + l;
  return Math.round(SUPPLEMENT_CADRE_PAR_UNITE * base);
}

// Le montant sur lequel l'artiste est payé. Un supplément qui atteindrait le
// prix lui-même signale un prix bâti autrement (saisi à la main, cote changée
// depuis) : on ne déduit alors rien plutôt que de produire une facture absurde.
function prixRegulierPreferentiel(prixRegulierPaye, oeuvre, artiste) {
  const paye = Number(prixRegulierPaye) || 0;
  const cadre = supplementEncadrement(oeuvre, artiste);
  return cadre > 0 && cadre < paye ? paye - cadre : paye;
}

module.exports = {
  SUPPLEMENT_CADRE_PAR_UNITE,
  coteApplicable,
  raisonSansCadre,
  estEncadrable,
  supplementEncadrement,
  prixRegulierPreferentiel,
};
