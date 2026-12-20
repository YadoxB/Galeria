import { naviguer } from '../router.js';
import { ech, pluriel, formaterPrix, formaterDate, badgeStatut, urlPhoto, nomComplet, nettoyerErreur, ETAPES_GALERIE, ICO_CERTIFICAT } from '../commun.js';
import { chargerConfig } from '../marque.js';

// Icônes du stepper « Commandes non complétées » (SVG inline, stroke courant).
// `court` : le libellé abrégé, montré quand la carte est trop étroite pour cinq
// mots entiers (voir .commande-stepper-cycle dans styles.css). Mêmes
// abréviations que les en-têtes du rapport.
const ICONE_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
const etapes = [
  { lbl: 'Paiement', court: 'Paie.', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>' },
  { lbl: 'Certificat', court: 'Cert.', icone: ICO_CERTIFICAT },
  { lbl: 'Emballage', court: 'Emb.', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8l2-4h12l2 4"/><rect x="4" y="8" width="16" height="12" rx="1"/><line x1="12" y1="4" x2="12" y2="20"/></svg>' },
  { lbl: 'Envoi', court: 'Envoi', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>' },
  { lbl: 'Livraison', court: 'Livr.', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
];

// Étapes de préparation (Sage → Stock → Site) pour le bloc « Œuvres en préparation »
const etapesPrep = [
  { cle: 'sage_cree', lbl: 'Sage 50', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>' },
  { cle: 'stock_fait', lbl: 'Stock', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8H3l1.2-4h15.6L21 8z"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><line x1="9.5" y1="12" x2="14.5" y2="12"/></svg>' },
  { cle: 'site_publie', lbl: 'Site web', icone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' },
];

function formaterEntier(n) {
  return (Number(n) || 0).toLocaleString('fr-CA');
}

function formaterMontantCourt(n) {
  const v = Number(n) || 0;
  if (v >= 1000) return Math.round(v).toLocaleString('fr-CA') + ' $';
  return v.toFixed(2) + ' $';
}

function formaterMois(s) {
  if (!s) return '';
  const [, mois] = s.split('-');
  const noms = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  return noms[Math.max(0, Math.min(11, Number(mois) - 1))] || '';
}

function carteStat({ libelle, valeur, delta, deltaPositif, deltaNeutre, classeTuile, svg }) {
  const deltaClasse = deltaPositif ? '' : (deltaNeutre ? 'neutre' : 'negatif');
  return `
    <div class="stat-carte">
      <div class="stat-tuile ${classeTuile}" aria-hidden="true">${svg}</div>
      <div class="stat-corps">
        <p class="stat-libelle">${ech(libelle)}</p>
        <p class="stat-valeur">${valeur}</p>
        <p class="stat-delta ${deltaClasse}">${ech(delta)}</p>
      </div>
    </div>
  `;
}

function svgIcone(d) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}

const ICO_OEUVRES  = svgIcone('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="M21 16l-5-5L5 21"/>');
const ICO_ARTISTES = svgIcone('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>');
const ICO_CLIENTS  = svgIcone('<circle cx="9" cy="8" r="3.5"/><path d="M3 21c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="3"/><path d="M22 20c0-2.5-2-4.5-4.5-4.5"/>');
const ICO_DOLLAR   = svgIcone('<line x1="12" y1="3" x2="12" y2="21"/><path d="M17 6.5H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>');

export async function rendreAccueil(contenu) {
  contenu.innerHTML = `
    <div class="vue-accueil-dashboard">
      <header class="dashboard-entete">
        <img src="../gabarits/actifs/logo-gvsj.png" alt="" class="dashboard-logo">
        <div class="dashboard-titres">
          <h1>Tableau de bord</h1>
          <p id="dashboard-sous-titre" class="dashboard-sous-titre">Chargement…</p>
        </div>
      </header>

      <div class="stats-row" id="dashboard-stats">
        <div class="dashboard-attente">Chargement des statistiques…</div>
      </div>

      <div class="dashboard-grille">
        <section class="dashboard-bloc bloc-oeuvres">
          <header class="dashboard-bloc-entete">
            <h2>Œuvres récemment ajoutées</h2>
            <button class="btn-lien" data-vue="oeuvres-liste">Voir tout</button>
          </header>
          <div class="dashboard-bloc-corps" id="dashboard-oeuvres"></div>
        </section>

        <section class="dashboard-bloc bloc-ventes">
          <header class="dashboard-bloc-entete">
            <h2>Ventes récentes</h2>
            <button class="btn-lien" data-vue="ventes-liste">Voir tout</button>
          </header>
          <div class="dashboard-bloc-corps" id="dashboard-ventes"></div>
        </section>

        <section class="dashboard-bloc bloc-preparation">
          <header class="dashboard-bloc-entete">
            <h2>Œuvres en préparation</h2>
            <span class="dashboard-bloc-aide">à préparer</span>
          </header>
          <div class="dashboard-bloc-corps" id="dashboard-preparation"></div>
        </section>

        <section class="dashboard-bloc bloc-reservees">
          <header class="dashboard-bloc-entete">
            <h2>Œuvres réservées</h2>
            <span class="dashboard-bloc-aide">à relancer</span>
          </header>
          <div class="dashboard-bloc-corps" id="dashboard-reservees"></div>
        </section>

        <section class="dashboard-bloc bloc-commandes">
          <header class="dashboard-bloc-entete">
            <h2>Commandes non complétées</h2>
            <span class="dashboard-bloc-aide">à compléter</span>
          </header>
          <div class="dashboard-bloc-corps" id="dashboard-commandes"></div>
        </section>
      </div>
    </div>
  `;

  contenu.querySelectorAll('[data-vue]').forEach((btn) => {
    btn.addEventListener('click', () => naviguer(btn.dataset.vue));
  });

  const config = await chargerConfig();
  const nomGalerie = config.galerie?.nom || 'Galeria';
  const sousTitreEl = contenu.querySelector('#dashboard-sous-titre');
  if (sousTitreEl) sousTitreEl.textContent = `Bienvenue. Voici un aperçu de ${nomGalerie}.`;

  try {
    const d = await window.api.accueilDonnees();
    remplirStats(contenu, d.stats);
    remplirOeuvresRecentes(contenu, d.oeuvresRecentes);
    remplirVentesRecentes(contenu, d.ventesRecentes);
    remplirCommandesNonCompletees(contenu, d.commandesNonCompletees);
    remplirReservees(contenu, d.oeuvresReservees);
    remplirOeuvresEnPreparation(contenu, d.oeuvresEnPreparation);
  } catch (err) {
    const zone = contenu.querySelector('#dashboard-stats');
    if (zone) zone.innerHTML = `<p class="erreur">Impossible de charger le tableau de bord : ${ech(nettoyerErreur(err))}</p>`;
  }
}

function remplirStats(contenu, s) {
  const deltaO = s.totalDeltaMois > 0 ? `+${s.totalDeltaMois} ce mois-ci` : 'aucune nouvelle ce mois';
  const deltaA = s.artistesDeltaMois > 0 ? `+${s.artistesDeltaMois} ce mois-ci` : 'aucun nouveau ce mois';
  const deltaC = s.clientsDeltaMois > 0 ? `+${s.clientsDeltaMois} ce mois-ci` : `${formaterEntier(s.clientsActifs)} ayant déjà acheté`;
  const deltaV = s.ventesDeltaPct == null
    ? formaterMontantCourt(s.ventesMoisMontant)
    : `${s.ventesDeltaPct >= 0 ? '+' : ''}${s.ventesDeltaPct}% vs mois dernier`;

  contenu.querySelector('#dashboard-stats').innerHTML = `
    ${carteStat({
      libelle: 'Œuvres disponibles',
      valeur: formaterEntier(s.total),
      delta: deltaO,
      deltaPositif: s.totalDeltaMois > 0,
      deltaNeutre: s.totalDeltaMois === 0,
      classeTuile: 'tuile-doree',
      svg: ICO_OEUVRES,
    })}
    ${carteStat({
      libelle: 'Artistes représentés',
      valeur: formaterEntier(s.artistes),
      delta: deltaA,
      deltaPositif: s.artistesDeltaMois > 0,
      deltaNeutre: s.artistesDeltaMois === 0,
      classeTuile: 'tuile-saumon',
      svg: ICO_ARTISTES,
    })}
    ${carteStat({
      libelle: 'Clients actifs',
      valeur: formaterEntier(s.clientsActifs),
      delta: deltaC,
      deltaPositif: s.clientsDeltaMois > 0,
      deltaNeutre: s.clientsDeltaMois === 0,
      classeTuile: 'tuile-terracotta',
      svg: ICO_CLIENTS,
    })}
    ${carteStat({
      libelle: 'Ventes ce mois',
      valeur: formaterEntier(s.ventesMois),
      delta: deltaV,
      deltaPositif: s.ventesDeltaPct != null && s.ventesDeltaPct > 0,
      deltaNeutre: s.ventesDeltaPct == null || s.ventesDeltaPct === 0,
      classeTuile: 'tuile-navy',
      svg: ICO_DOLLAR,
    })}
  `;
}

function remplirOeuvresRecentes(contenu, oeuvres) {
  const zone = contenu.querySelector('#dashboard-oeuvres');
  if (!oeuvres || !oeuvres.length) {
    zone.innerHTML = `<p class="dashboard-vide">Aucune œuvre encore au catalogue.</p>`;
    return;
  }
  zone.innerHTML = `<div class="dashboard-galerie">${oeuvres.map((o) => `
    <article class="dashboard-vignette" data-id="${o.id}" role="button" tabindex="0">
      <div class="dashboard-vignette-image">
        ${o.image_path
          ? `<img src="${urlPhoto(o.image_path)}" loading="lazy" alt="">`
          : `<span class="dashboard-vignette-vide">&#9635;</span>`}
      </div>
      <div class="dashboard-vignette-info">
        <p class="dashboard-vignette-titre">${ech(o.titre)}</p>
        <p class="dashboard-vignette-meta">${ech(o.artiste_nom)}${o.annee ? ' &middot; ' + o.annee : ''}</p>
        <div class="dashboard-vignette-pied">
          ${badgeStatut(o.statut)}
          ${o.prix != null ? `<span class="dashboard-vignette-prix">${formaterPrix(o.prix)}</span>` : ''}
        </div>
      </div>
    </article>
  `).join('')}</div>`;
  zone.querySelectorAll('.dashboard-vignette').forEach((el) => {
    const goto = () => naviguer('oeuvre-fiche', { id: Number(el.dataset.id) });
    el.addEventListener('click', goto);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goto(); } });
  });
}

function remplirVentesRecentes(contenu, ventes) {
  const zone = contenu.querySelector('#dashboard-ventes');
  if (!ventes || !ventes.length) {
    zone.innerHTML = `<p class="dashboard-vide">Aucune vente enregistrée.</p>`;
    return;
  }
  zone.innerHTML = `<div class="dashboard-liste-compacte">${ventes.map((v) => {
    const client = v.client_nom || '—';
    const total = (Number(v.prix_vente) || 0) + (Number(v.tps) || 0) + (Number(v.tvq) || 0);
    return `
      <button class="dashboard-ligne" data-id="${v.id}">
        <div class="dashboard-ligne-vignette">
          ${v.image_path
            ? `<img src="${urlPhoto(v.image_path)}" loading="lazy" alt="">`
            : `<span>&#9635;</span>`}
        </div>
        <div class="dashboard-ligne-corps">
          <p class="dashboard-ligne-titre">${ech(v.oeuvre_titre)}</p>
          <p class="dashboard-ligne-meta">${ech(client)}</p>
        </div>
        <div class="dashboard-ligne-droite">
          <p class="dashboard-ligne-montant">${formaterMontantCourt(total)}</p>
          <p class="dashboard-ligne-date">${ech(formaterDate(v.date_vente))}</p>
        </div>
      </button>
    `;
  }).join('')}</div>`;
  zone.querySelectorAll('.dashboard-ligne').forEach((btn) => {
    btn.addEventListener('click', () => naviguer('vente-fiche', { id: Number(btn.dataset.id) }));
  });
}

function remplirCommandesNonCompletees(contenu, commandes) {
  const zone = contenu.querySelector('#dashboard-commandes');
  if (!zone) return;
  if (!commandes || !commandes.length) {
    zone.innerHTML = `<p class="dashboard-vide">Toutes les commandes sont complétées 🎉</p>`;
    return;
  }
  const stepper = (v) => {
    const etats = [
      v.paiement_statut === 'recu' ? 'fait' : v.paiement_statut === 'partiel' ? 'partiel' : 'attente',
      v.certificat_date ? 'fait' : 'attente',
      v.emballage_date ? 'fait' : 'attente',
      v.envoi_date ? 'fait' : 'attente',
      v.livraison_date ? 'fait' : 'attente',
    ];
    return etapes.map((e, i) => {
      const etat = etats[i];
      const icone = etat === 'fait' ? ICONE_CHECK : e.icone;
      const conn = i < etapes.length - 1
        ? `<span class="commande-conn ${etat === 'fait' && etats[i + 1] === 'fait' ? 'fait' : ''}"></span>`
        : '';
      return `<span class="commande-step ${etat}" title="${e.lbl}"><span class="rond">${icone}</span><span class="lbl"><span class="lbl-long">${e.lbl}</span><span class="lbl-court">${e.court}</span></span></span>${conn}`;
    }).join('');
  };
  // Tâches de la galerie. Sans cette ligne, une vente livrée dont l'artiste
  // n'est pas payé apparaîtrait ici avec ses cinq coches vertes, sans qu'on
  // comprenne pourquoi elle est encore dans la liste.
  const ligneGalerie = (v) => {
    const reste = ETAPES_GALERIE.filter((e) => !v[`${e.cle}_date`]);
    if (!reste.length) return '';
    return `<p class="commande-galerie">Côté galerie : ${reste.map((e) => ech(e.afaire)).join(' · ')}</p>`;
  };
  zone.innerHTML = `<div class="dashboard-liste-compacte">${commandes.map((v) => {
    const client = v.client_nom || '—';
    return `
      <button class="dashboard-ligne-commande" data-id="${v.id}" title="Voir la vente">
        <div class="commande-haut">
          <div class="dashboard-ligne-vignette">
            ${v.image_path
              ? `<img src="${urlPhoto(v.image_path)}" loading="lazy" alt="">`
              : `<span>&#9635;</span>`}
          </div>
          <div class="dashboard-ligne-corps">
            <p class="dashboard-ligne-titre">${ech(v.oeuvre_titre)}</p>
            <p class="dashboard-ligne-meta">${ech(client)}${v.numero_facture ? ' · ' + ech(v.numero_facture) : ''}</p>
          </div>
        </div>
        <div class="commande-stepper commande-stepper-cycle" aria-label="Étapes du cycle de vie">${stepper(v)}</div>
        ${ligneGalerie(v)}
      </button>
    `;
  }).join('')}</div>`;
  zone.querySelectorAll('.dashboard-ligne-commande').forEach((btn) => {
    btn.addEventListener('click', () => naviguer('vente-fiche', { id: Number(btn.dataset.id) }));
  });
}

function remplirReservees(contenu, oeuvres) {
  const zone = contenu.querySelector('#dashboard-reservees');
  if (!oeuvres || !oeuvres.length) {
    zone.innerHTML = `<p class="dashboard-vide">Aucune œuvre actuellement réservée.</p>`;
    return;
  }
  zone.innerHTML = `<div class="dashboard-liste-compacte">${oeuvres.map((o) => `
    <button class="dashboard-ligne" data-id="${o.id}">
      <div class="dashboard-ligne-vignette">
        ${o.image_path
          ? `<img src="${urlPhoto(o.image_path)}" loading="lazy" alt="">`
          : `<span>&#9635;</span>`}
      </div>
      <div class="dashboard-ligne-corps">
        <p class="dashboard-ligne-titre">${ech(o.titre)}</p>
        <p class="dashboard-ligne-meta">${ech(o.artiste_nom)}${o.client_nom ? ' &middot; ' + ech(o.client_nom) : ''}</p>
      </div>
      <div class="dashboard-ligne-droite">
        ${badgeEcheanceResa(o.reservation_echeance)}
      </div>
    </button>
  `).join('')}</div>`;
  zone.querySelectorAll('.dashboard-ligne').forEach((btn) => {
    btn.addEventListener('click', () => naviguer('oeuvre-fiche', { id: Number(btn.dataset.id) }));
  });
}

// Badge d'échéance d'une réservation (échue / bientôt / neutre).
function badgeEcheanceResa(iso) {
  if (!iso) return '<span class="badge-ech ok">Réservée</span>';
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return '<span class="badge-ech ok">Réservée</span>';
  const jours = Math.round((d - today) / 86400000);
  if (jours < 0) return `<span class="badge-ech echu">Échue (${-jours} j)</span>`;
  if (jours === 0) return `<span class="badge-ech bientot">Aujourd'hui</span>`;
  if (jours <= 7) return `<span class="badge-ech bientot">Dans ${jours} j</span>`;
  return `<span class="badge-ech ok">Dans ${jours} j</span>`;
}

function remplirOeuvresEnPreparation(contenu, oeuvres) {
  const zone = contenu.querySelector('#dashboard-preparation');
  if (!zone) return;
  if (!oeuvres || !oeuvres.length) {
    zone.innerHTML = `<p class="dashboard-vide">Aucune œuvre en préparation 🎉</p>`;
    return;
  }
  const stepperPrep = (o) => etapesPrep.map((e, i) => {
    const fait = !!o[e.cle];
    const icone = fait ? ICONE_CHECK : e.icone;
    const conn = i < etapesPrep.length - 1
      ? `<span class="commande-conn ${fait && o[etapesPrep[i + 1].cle] ? 'fait' : ''}"></span>`
      : '';
    return `<span class="commande-step ${fait ? 'fait' : 'attente'}"><span class="rond">${icone}</span><span class="lbl">${e.lbl}</span></span>${conn}`;
  }).join('');

  zone.innerHTML = `<div class="dashboard-liste-compacte">${oeuvres.map((o) => `
    <button class="dashboard-ligne-commande" data-id="${o.id}" title="Voir l'œuvre">
      <div class="commande-haut">
        <div class="dashboard-ligne-vignette">
          ${o.image_path
            ? `<img src="${urlPhoto(o.image_path)}" loading="lazy" alt="">`
            : `<span>&#9635;</span>`}
        </div>
        <div class="dashboard-ligne-corps">
          <p class="dashboard-ligne-titre">${ech(o.titre)}</p>
          <p class="dashboard-ligne-meta">${ech(o.artiste_nom || '')}${o.numero_inventaire ? ' · ' + ech(o.numero_inventaire) : ''}</p>
        </div>
      </div>
      <div class="commande-stepper" aria-label="Étapes de préparation">${stepperPrep(o)}</div>
    </button>
  `).join('')}</div>`;
  zone.querySelectorAll('.dashboard-ligne-commande').forEach((btn) => {
    btn.addEventListener('click', () => naviguer('oeuvre-fiche', { id: Number(btn.dataset.id) }));
  });
}
