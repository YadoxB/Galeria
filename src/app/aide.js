// Section d'aide (#22) — base de connaissance cherchable, ouverte par un bouton
// « ? » flottant présent sur toutes les pages. Panneau à deux volets : catégories
// collapsibles + recherche à gauche, article complet à droite. Tout est local.
//
// Le bouton « Revoir le tutoriel » relance la visite guidée de bienvenue.

import { lancerTutoriel } from './tutoriel.js';
import { VERSIONS, lancerNouveautes } from './nouveautes.js';

const CATS = [
  ['demarrage', 'Premiers pas'], ['artistes', 'Artistes'], ['oeuvres', 'Œuvres & catalogue'],
  ['prix', 'Cotes & prix'], ['clients', 'Clients'], ['ventes', 'Ventes'],
  ['documents', 'Documents'], ['suivi', 'Suivi & cycle de vie'],
  ['web', 'Site web & synchronisation'], ['sauvegardes', 'Sauvegardes & données'],
  ['reglages', 'Réglages & profil'], ['securite', 'Sécurité & confidentialité'],
  ['depannage', 'Problèmes courants'], ['glossaire', 'Glossaire'],
  ['nouveautes', 'Nouveautés par version'], ['soutien', 'Soutien'],
];
const CAT_LIB = Object.fromEntries(CATS);

let _n = 0;
const A = (cat, titre, motscles, corps) => ({ id: 'a' + (_n++), cat, titre, motscles, corps });

const ARTICLES = [
  // ═══════ PREMIERS PAS ═══════
  A('demarrage', 'Bienvenue — comment utiliser l\'aide', 'accueil aide recherche bouton point interrogation chercher trouver',
    `<p>Cette aide répond à la plupart des questions sur Galeria.</p>
     <ul><li><b>Cherche</b> un mot dans la barre à gauche (ex. « prix », « sauvegarde », « vente refusée ») ;</li>
     <li>ou <b>parcours</b> les catégories (clique un titre de catégorie pour la déplier) et choisis un sujet.</li></ul>
     <p>Le bouton <b>« ? »</b> en bas à droite ouvre cette aide depuis n'importe quelle page. Ferme avec ✕, un clic à l'extérieur, ou la touche Échap.</p>`),
  A('demarrage', 'Vue d\'ensemble de Galeria', 'sections sidebar barre latérale navigation catalogue ventes documents outils réglages',
    `<p>Galeria s'organise en zones, dans la barre de gauche :</p>
     <ul><li><b>Accueil</b> — tableau de bord (statistiques, œuvres et ventes récentes, à préparer, à relancer).</li>
     <li><b>Catalogue</b> — <b>Artistes</b> et <b>Œuvres</b>.</li>
     <li><b>Ventes</b> — <b>Clients</b>, <b>Ventes</b> et <b>Suivi</b> des commandes.</li>
     <li><b>Archives</b> — <b>Documents</b> produits et <b>Rapport</b> journalier.</li>
     <li><b>Outils</b> — calculateurs de prix et de commission.</li>
     <li>Le <b>bloc profil</b> (bas) ouvre le Profil de la galerie ; <b>Réglages</b> juste au-dessus.</li></ul>`),
  A('demarrage', 'Le tableau de bord (accueil)', 'accueil statistiques tableau bord œuvres récentes ventes réservées préparation commandes',
    `<p>L'accueil rassemble :</p>
     <ul><li><b>4 statistiques</b> : œuvres au total, artistes, clients actifs, ventes du mois (avec variation).</li>
     <li><b>Œuvres récemment ajoutées</b> et <b>Ventes récentes</b> (cliquables).</li>
     <li><b>Œuvres réservées</b> à relancer.</li>
     <li><b>Commandes non complétées</b> (avancement Paiement → Certificat → Emballage → Envoi → Livraison).</li>
     <li><b>Œuvres en préparation</b> (Sage 50 → Stock → Site web).</li></ul>
     <p>Clique n'importe quelle vignette pour ouvrir la fiche correspondante.</p>`),
  A('demarrage', 'Galeria fonctionne hors ligne', 'internet local connexion réseau confidentialité données nuage cloud',
    `<p>Tout est sur cet ordinateur ; tu peux travailler <b>sans connexion</b>. Aucune donnée n'est envoyée en ligne. Les seules exceptions, optionnelles et explicites : la <b>mise à jour</b> de l'application et « <b>Copier pour ChatGPT</b> » (qui n'envoie que des informations d'œuvre, jamais de client).</p>`),
  A('demarrage', 'Naviguer : recherche, archivés, fiches voisines', 'recherche filtre archivé navigation précédent suivant trouver',
    `<p>Dans chaque liste : une <b>recherche</b> en haut, et sur les fiches des flèches <b>Précédent / Suivant</b> (ordre alphabétique). Les fiches <b>archivées</b> ou <b>retirées</b> sont masquées par défaut — coche « Inclure les archivés / retirées » pour les revoir (dans le bouton <b>Filtres</b> pour les clients et les œuvres).</p>`),
  A('demarrage', 'Couper, copier, coller (clic droit)', 'clic droit couper copier coller souris menu contextuel presse-papier texte',
    `<p>Dans n'importe quelle case de texte, un <b>clic droit</b> ouvre un petit menu <b>Couper / Copier / Coller / Tout sélectionner</b> — pratique pour coller un texte à la souris, sans passer par le clavier.</p>`),

  // ═══════ ARTISTES ═══════
  A('artistes', 'Ajouter un artiste', 'créer artiste nouveau prénom nom type peintre sculpteur enchaîner œuvres',
    `<ol><li><b>Artistes → + Ajouter un artiste</b>.</li>
     <li>Saisis le <b>prénom</b> (optionnel) et le <b>nom</b> (obligatoire), puis le <b>type</b> (peintre, sculpteur…).</li>
     <li>Au besoin : photo, biographie, démarche, CV, coordonnées, cotes, fiscalité.</li>
     <li><b>Créer seulement</b>, ou <b>Créer + ajouter les œuvres</b> pour enchaîner la saisie des œuvres.</li></ol>`),
  A('artistes', 'Préfixe d\'inventaire de l\'artiste', 'préfixe inventaire numéro automatique lettres code',
    `<p>Chaque artiste a un <b>préfixe</b> (ex. « JOU » pour Joe Untel) qui sert à numéroter ses œuvres. Il se <b>calcule tout seul</b> (2 lettres du prénom + 1 du nom, sans accents) tant que tu ne le modifies pas à la main. Tu peux le corriger ; il cesse alors de se recalculer.</p>`),
  A('artistes', 'Photo de l\'artiste', 'photo portrait image remplacer recadrer retirer pleine résolution',
    `<p>Sur la fiche en édition, la zone photo offre trois actions en survol : <b>Remplacer</b>, <b>Recadrer</b> (carré) et <b>Retirer</b>. Galeria garde aussi l'<b>original pleine résolution</b> pour pouvoir recadrer à nouveau plus tard.</p>
     <div class="astuce">La photo peut être ajoutée dès la création de l'artiste.</div>`),
  A('artistes', 'Les chiffres sous le nom de l\'artiste', 'chiffres statistiques en-tête disponibles réservées exposition vendues retirées ventes saisies valeur historique galerie',
    `<p>Sous le nom, deux groupes :</p>
     <ul><li><b>À la galerie</b> — ce qu'on peut montrer ou vendre en ce moment : les <b>disponibles</b> (en grand), les <b>réservées</b> (en rouge) et celles <b>en exposition</b> (en violet). Dessous, la <b>valeur des disponibles</b>, masquée : un clic l'affiche, elle se cache quand la souris s'en va.</li>
     <li><b>Historique</b> — les œuvres <b>vendues</b>, et à côté les <b>ventes saisies</b> dans Galeria (les œuvres vendues avant Galeria n'ont pas de vente enregistrée, d'où deux nombres différents), puis les œuvres <b>retirées</b> du catalogue.</li></ul>
     <p><b>Un clic sur un chiffre</b> ouvre la page Œuvres avec les œuvres de l'artiste dans ce statut. Un chiffre à zéro reste à sa place, en gris.</p>`),
  A('artistes', 'Biographie, démarche, curriculum', 'bio biographie démarche cv curriculum présentation texte onglets',
    `<p>Ces trois textes s'affichent en onglets sur la fiche (bouton <b>⤢</b> pour les voir en grand). Ils alimentent la <b>Présentation PDF</b> de l'artiste et la pochette de vente. Le CV est mis en forme en frise (années à gauche) dans le PDF.</p>`),
  A('artistes', 'Numéros de taxes de l\'artiste (TPS / TVQ)', 'taxes tps tvq numéro percoit fiscalité validation format facture artiste',
    `<p>Dans la fiscalité de la fiche artiste : coche « <b>Perçoit les taxes</b> » et saisis les numéros. Ils apparaissent sur la facture artiste et déclenchent le calcul des taxes.</p>
     <p><b>N'importe quel numéro est accepté</b> et imprimé tel quel : étranger, ancien, celui d'une société, ou une mention comme « exonéré ». Rien n'est jamais refusé.</p>
     <h4>Formes habituelles au Canada (simple repère)</h4>
     <ul><li><b>TPS</b> : 9 chiffres + <code>RT</code> + 4 chiffres (ex. <code>123456789 RT 0001</code>).</li>
     <li><b>TVQ</b> : 10 chiffres + <code>TQ</code> + 4 chiffres (ex. <code>1234567890 TQ 0001</code>).</li></ul>
     <div class="astuce">Un numéro étiqueté TPS ou TVQ qui ne suit pas cette forme est simplement <b>signalé en doré</b>, pour attraper une faute de frappe. La fiche s'enregistre quand même.</div>`),
  A('artistes', 'Aide à la description (ChatGPT)', 'ia chatgpt description copier presse-papier custom gpt consignes prompt',
    `<p>Sur une œuvre, « <b>Copier pour ChatGPT</b> » assemble un texte (consignes générales de la galerie + consignes propres à l'artiste + caractéristiques de l'œuvre) à coller dans ChatGPT, plus l'image. <b>Aucune donnée de client</b> n'est incluse. Les consignes par artiste et le lien vers son Custom GPT se règlent sur sa fiche (section Aide IA) ; les consignes générales dans Réglages.</p>`),
  A('artistes', 'Archiver ou supprimer un artiste', 'archiver supprimer artiste dépendances œuvres refus impossible',
    `<p>Les deux gestes sont rangés dans le bouton <b>⋯</b>, en haut de la fiche, à côté de <b>Modifier</b>.</p>
     <p><b>Archiver</b> retire l'artiste des listes sans rien perdre (réversible : une fois archivé, le bouton <b>Désarchiver</b> apparaît en haut de sa fiche). <b>Supprimer</b>, en rouge tout en bas du menu, est définitif et <b>refusé</b> s'il a des œuvres : réattribue ou supprime d'abord ses œuvres, ou archive-le.</p>`),
  A('artistes', 'Documents d\'un artiste (présentation, catalogue, annexe)', 'présentation catalogue annexe pdf artiste imprimer documents',
    `<p>Sur la fiche artiste, le groupe <b>Documents</b> :</p>
     <ul><li><b>Présentation PDF</b> — bio + démarche + CV (réutilisée si le profil n'a pas changé) ;</li>
     <li><b>Catalogue PDF</b> — ses œuvres (6 par page) ; nécessite au moins une œuvre ;</li>
     <li><b>Annexe A</b> — document de dépôt ou de retrait d'œuvres (sélection des œuvres) ; nécessite au moins une œuvre.</li></ul>`),

  // ═══════ ŒUVRES ═══════
  A('oeuvres', 'Ajouter une œuvre', 'créer œuvre titre dimensions médium prix photo inventaire artiste',
    `<ol><li><b>Œuvres → + Ajouter</b>, puis choisis l'artiste (un numéro d'inventaire se pré-remplit).</li>
     <li>Saisis le titre, les dimensions <b>H / L / P</b> (pouces), le <b>médium</b> (via le menu ▾ de préférence) et le support.</li>
     <li>Le format, l'orientation et souvent le prix se calculent seuls.</li>
     <li>Ajoute une photo, recadre, puis <b>Enregistrer</b>.</li></ol>
     <div class="astuce">« Créer + ajouter les œuvres » sur la fiche artiste enchaîne plusieurs œuvres d'affilée.</div>`),
  A('oeuvres', 'Numéro d\'inventaire', 'inventaire numéro séquence préfixe automatique carte grille affiché',
    `<p>Le numéro se compose du <b>préfixe de l'artiste</b> + un <b>numéro séquentiel global</b> à la galerie. Il se pré-remplit ; si tu le laisses tel quel, le compteur avance. Le prochain numéro se règle dans <b>Réglages → Documents</b>.</p>
     <p>Il s'affiche aussi sous le nom de l'artiste sur les <b>cartes</b> de la page Œuvres (vue grille), et dans la vue liste.</p>`),
  A('oeuvres', 'Dimensions, format et orientation', 'hauteur largeur profondeur pouces cm format orientation petit moyen grand très grand',
    `<p>Saisis les dimensions en pouces (un sélecteur <b>po / cm</b> convertit l'affichage ; l'enregistrement reste toujours en pouces). Galeria en déduit :</p>
     <ul><li>l'<b>orientation</b> (verticale si H > L, horizontale si L > H, sinon carrée) ;</li>
     <li>le <b>format</b> : Petit (≤ 16"), Moyen (≤ 30"), Grand (≤ 42"), Très grand (> 42"), calculé sur √(H × L).</li></ul>
     <p>Les deux s'arrêtent de se recalculer dès que tu les modifies à la main. Le <b>format</b> sert ensuite à choisir la cote pour le prix.</p>
     <div class="attention">La <b>profondeur</b> (épaisseur du châssis) n'entre pas dans le calcul du format.</div>`),
  A('oeuvres', 'Médium, support et style : différences', 'médium support style figuratif abstrait toile huile acrylique différence prix',
    `<ul><li><b>Médium</b> (acrylique, huile…) : <b>influence le prix</b> via les cotes de l'artiste.</li>
     <li><b>Support</b> (toile, papier…) : descriptif seulement.</li>
     <li><b>Style</b> (Figuratif / Abstrait / Mi-figuratif) : descriptif et filtre ; <b>n'influence pas le prix</b> et se saisit à la main.</li></ul>
     <div class="attention">Si tu attendais un prix automatique, vérifie le <b>médium</b> (pas le style) : c'est lui qui doit correspondre à une cote.</div>`),
  A('oeuvres', 'Statut d\'une œuvre (disponible, réservé, vendu, prêté)', 'statut disponible réservé vendu prêté changer pastille menu clic rapide',
    `<p>Le statut indique où en est l'œuvre. Il passe à <b>vendu</b> automatiquement à l'enregistrement d'une vente. « Réservé » sert à mettre de côté (l'œuvre apparaît dans « à relancer » du tableau de bord).</p>
     <h4>Le changer en un clic</h4>
     <p>Sur la fiche, la <b>pastille de statut</b> s'ouvre comme un menu : Disponible, Vendue, Prêtée, En exposition. Le changement s'applique aussitôt, et un bandeau propose <b>Annuler</b> juste après. Plus besoin de passer par Modifier.</p>
     <p>Deux cas où la pastille reste une simple étiquette : quand une <b>vente est enregistrée</b> (le statut suit la vente) et quand l'œuvre est <b>réservée</b> (la carte Réservation a ses propres gestes : Convertir en vente, Libérer). Pour réserver, utilisez le bouton <b>Réserver</b> : une réservation demande un client.</p>
     <div class="astuce">Marquer « vendue » ici inscrit l'œuvre dans <b>Suivi → Ventes à enregistrer</b>, pour ne pas oublier de saisir la vente.</div>`),
  A('oeuvres', 'Réserver une œuvre pour un client', 'réservation réserver client échéance libérer convertir vente mettre de côté relancer',
    `<p>Sur une œuvre disponible, le bouton <b>Réserver</b> la met de côté pour un client.</p>
     <ol><li>Choisis le <b>client</b> (ou crée-le), une <b>date d'échéance</b> (optionnelle) et des <b>notes</b>.</li>
     <li>L'œuvre passe <b>« réservée »</b> et apparaît au tableau de bord (« Œuvres réservées »), avec un repère d'échéance (bientôt / dépassée).</li></ol>
     <p>Sur la <b>fiche de l'artiste</b>, elle quitte les <b>disponibles</b> pour les <b>réservées</b> (en rouge, sous le nom), et sa photo porte l'étiquette « Réservée » (le fichier, lui, reste dans le dossier <i>disponible</i> : la toile est encore à la galerie).</p>
     <p>Sur la fiche, la carte <b>Réservation</b> propose ensuite :</p>
     <ul><li><b>Convertir en vente</b> — ouvre le formulaire de vente déjà rempli avec le client ;</li>
     <li><b>Libérer</b> — remet l'œuvre disponible et efface la réservation.</li></ul>
     <p>La réservation est aussi effacée automatiquement si l'œuvre est vendue.</p>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Enregistrer une vente">Enregistrer une vente</a></div>`),
  A('oeuvres', 'Préparation : Sage 50, Stock, Site web', 'préparation sage stock site web cycle cocher étape',
    `<p>Sur la fiche œuvre, la carte <b>Préparation</b> suit trois étapes éditables d'un clic : <b>Sage 50</b> → <b>Stock</b> → <b>Site web</b> (la date se met à aujourd'hui à la coche).</p>
     <div class="attention"><b>Sage 50 est obligatoire avant de vendre</b> l'œuvre (voir « Vente refusée »).</div>`),
  A('oeuvres', 'Sujets (mots-clés de l\'œuvre)', 'sujets thèmes chips marine portrait paysage mots-clés',
    `<p>Dans le formulaire, les <b>sujets</b> sont des pastilles cliquables (marine, portrait, paysage…). Tu peux en ajouter. Ils servent à décrire et retrouver l'œuvre.</p>`),
  A('oeuvres', 'Photo de l\'œuvre', 'photo image importer recadrer carré coupée verticale site visionner agrandir original',
    `<p>Choisis une image : elle est gardée <b>entière</b>, sans recadrage. Sur la fiche, un clic sur l'image l'ouvre en grand. La photo sert aussi au certificat, au catalogue et à la pochette.</p>
     <p>Une image coupée en carré sur une fiche créée depuis le site ? Sur cette fiche, clique <b>Comparer avec le site</b>, puis <b>Reprendre l'image du site</b>.</p>
     <div class="attention">Sur une nouvelle œuvre, pense à <b>Enregistrer</b> après avoir ajouté la photo, sinon elle n'est pas conservée.</div>`),
  A('oeuvres', 'Lien vers la fiche du site web', 'url site web lien woocommerce boutique voir en ligne',
    `<p>Le champ <b>URL de la fiche sur le site</b> ajoute un bouton « Voir sur le site › » sous le prix, qui ouvre la page dans le navigateur.</p>`),
  A('oeuvres', 'Retirer une œuvre (la rendre à l\'artiste)', 'retrait retirer rendre extrant sortir catalogue réintégrer lot motif',
    `<p><b>Retirer</b> = sortir une œuvre du catalogue actif (ex. reprise par l'artiste), sans que ce soit une vente.</p>
     <ol><li>Fiche de l'œuvre → bouton <b>⋯</b> → <b>Retirer du catalogue…</b> → date + motif.</li>
     <li>Badge « Retirée », masquée des listes par défaut. Le bouton <b>Réintégrer</b> reste en haut de sa fiche.</li>
     <li>Retrait <b>en lot</b> : sur la liste, active le mode sélection puis « Retirer ».</li></ol>
     <p>Quand tu produis une <b>Annexe A de retrait</b> pour un artiste (fiche artiste → Documents), Galeria propose ensuite de <b>retirer directement ces œuvres</b> du catalogue, avec confirmation.</p>
     <div class="attention">Une œuvre <b>vendue</b> ne peut pas être retirée.</div>`),
  A('oeuvres', 'Trouver une œuvre (recherche, filtres, tri, affichage)', 'recherche filtre tri grille liste vignette taille statut format style',
    `<p>En haut : la <b>recherche</b> (titre, artiste, n° d'inventaire). Le bouton <b>Filtres</b> ouvre statut, artiste, type, format, style, et « Inclure les retirées ». Le <b>Tri</b> et la bascule <b>Grille / Liste</b> (avec taille des vignettes) sont à côté.</p>`),
  A('oeuvres', 'Archiver ou supprimer une œuvre', 'archiver supprimer œuvre vente refus impossible dépendance',
    `<p><b>Supprimer</b> se trouve dans le bouton <b>⋯</b> de la fiche, en rouge tout en bas. C'est définitif et <b>refusé si l'œuvre a une vente</b> (historique comptable). Dans ce cas, <b>retire</b>-la ou archive-la plutôt.</p>`),

  // ═══════ COTES & PRIX ═══════
  A('prix', 'Comment Galeria calcule le prix d\'une œuvre', 'prix calcul cote préférentiel courant formule po linéaire carré fixe médium taille format priorité',
    `<p>Le prix peut se calculer <b>automatiquement</b> à partir des <b>cotes de l'artiste</b> et des <b>dimensions</b>.</p>
     <h4>1. La cote utilisée</h4>
     <p>Une cote = un tarif par unité, défini par <b>médium</b> (ex. Acrylique, ou « Tous ») × <b>taille</b> (Petit / Moyen / Grand / Très grand, ou « Toutes »), avec une <b>unité</b> : pouce <b>linéaire</b> (H + L) ou pouce <b>carré</b> (H × L).</p>
     <p>Galeria prend la cote <b>la plus précise</b> qui correspond, dans cet ordre : (1) médium exact + taille exacte ; (2) « Tous » + taille exacte ; (3) médium exact + « Toutes » ; (4) « Tous » + « Toutes ».</p>
     <h4>2. Les deux prix</h4>
     <ul><li><b>Préférentiel</b> (sans cadre) = cote × base ;</li><li><b>Courant</b> (encadré) = (cote <b>+ 2 $</b> par unité) × base.</li></ul>
     <p><b>Pas de cadre</b> pour une sculpture, une reproduction, une <b>œuvre sur papier</b>, un <b>fusain</b> ou une <b>aquarelle</b> : le prix courant est alors le prix préférentiel. Galeria le reconnaît au <b>support</b> (« Papier ») et au <b>médium</b> de la fiche.</p>
     <p>Exemple : cote 25 $/po linéaire, œuvre 24 × 36 (base 60) → préférentiel 1 500 $, courant 1 620 $.</p>
     <div class="astuce">Les deux prix apparaissent sur la fiche ; le prix retenu se remplit tant que tu ne l'écris pas à la main.</div>
     <h4>3. Quand l'artiste donne son prix : la cote « Prix fixe »</h4>
     <p>Rien ne se calcule au pouce. Sur la fiche de l'œuvre, tape le <b>prix de l'artiste</b> : Galeria ajoute le cadre, <b>2 $ × (H + L)</b>, et remplit le prix courant. Exemple : prix de l'artiste 1 838 $, œuvre 24 × 36 → cadre 120 $, courant 1 958 $.</p>
     <p>Le prix de l'artiste n'est pas gardé à part : c'est toujours le prix courant moins le cadre. Si tu changes le prix courant à la main, le prix de l'artiste suit, et c'est ce montant que la facture artiste paiera. Pas de cadre pour une sculpture, une reproduction, une œuvre sur papier, un fusain ou une aquarelle.</p>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Pourquoi le prix ne se calcule pas automatiquement ?">Pourquoi le prix ne se calcule pas</a> · <a data-go="Configurer les cotes d'un artiste">Configurer les cotes</a></div>`),
  A('prix', 'Masquer le prix préférentiel sur les fiches d\'œuvre', 'masquer cacher prix préférentiel fiche œuvre client réglages affichage discrétion',
    `<p><b>Réglages → Application → Affichage</b> : la case « <b>Masquer le prix préférentiel sur les fiches d'œuvre</b> ». Utile quand l'écran est vu par le client qui est devant vous.</p>
     <p>La fiche n'affiche alors que le <b>prix courant</b> — en lecture comme en modification, formule comprise. Le <b>calculateur de prix</b> (Outils) continue de montrer les deux : on y va exprès.</p>
     <p>Une exception : pour un artiste à <b>prix fixe</b>, la case du prix de l'artiste reste visible quand on modifie la fiche, puisqu'il faut la remplir.</p>
     <div class="astuce">Rien n'est perdu ni modifié : c'est seulement un affichage. Décochez la case pour revoir le tarif préférentiel.</div>`),
  A('prix', 'Configurer les cotes d\'un artiste', 'cote configurer ajouter médium taille unité prix tarif tous repli fallback fixe',
    `<p>Les cotes se définissent sur la <b>fiche de l'artiste</b>, section <b>Conditions galerie</b>.</p>
     <ol><li><b>+ Ajouter une cote</b>.</li><li>Choisis le <b>médium</b> (précis ou « Tous »), la <b>taille</b> (précise ou « Toutes »), l'<b>unité</b> (linéaire / carré) et le <b>tarif</b> par unité.</li></ol>
     <p>Seules les cotes avec un tarif > 0 sont enregistrées.</p>
     <p>L'artiste donne son propre prix, œuvre par œuvre ? Choisis l'unité <b>Prix fixe</b> : la cote n'a pas de tarif, et le prix se tape sur la fiche de chaque œuvre. Galeria y ajoute 2 $ par pouce linéaire pour le cadre.</p>
     <div class="astuce"><b>Conseil :</b> crée toujours une cote de <b>repli</b> « Tous médiums / Toutes tailles ». Ainsi un prix est proposé même pour un médium inhabituel ou mal orthographié.</div>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Comment Galeria calcule le prix d'une œuvre">Comment le prix est calculé</a></div>`),
  A('prix', 'Le calculateur de prix (Outils)', 'outils calculateur prix dimensions simulation estimer',
    `<p><b>Outils → Calculateur de prix</b> : choisis un artiste et entre des dimensions pour voir les prix préférentiel et courant, avec la formule détaillée — sans créer d'œuvre. Le sélecteur po / cm est disponible.</p>`),
  A('prix', 'Le calculateur de commission (net versé à l\'artiste)', 'commission cote galerie versement net tps tvq reproduction frais peinture sculpture type',
    `<p><b>Outils → Calculateur de commission</b> projette le montant versé à l'artiste, taxes comprises.</p>
     <h4>La cote dépend du type d'œuvre</h4>
     <ul><li><b>Peinture</b> : 50 %</li><li><b>Sculpture</b> : 33 %</li><li><b>Reproduction</b> : 50 % <b>après déduction des frais de production</b> (la galerie récupère ses frais, puis 50/50 sur le reste)</li><li><b>Autre</b> : pourcentage libre</li></ul>
     <p>Coche les taxes que l'artiste perçoit ; ajoute les rabais éventuels. Le résultat affiche la part de l'artiste, les taxes et le total versé.</p>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Produire la facture artiste">Facture artiste</a></div>`),

  // ═══════ CLIENTS ═══════
  A('clients', 'Ajouter un client', 'créer client nouveau adresse courriel téléphone vente nouveau',
    `<ol><li><b>Clients → + Ajouter</b> (ou « + Nouveau client » pendant une vente).</li>
     <li>Saisis nom (obligatoire), prénom, adresse (pays / province), courriel, téléphone.</li>
     <li>Coche le <b>consentement courriel</b> si le client accepte d'être contacté.</li></ol>`),
  A('clients', 'Trier et filtrer les clients', 'trier tri ordre alphabétique filtre filtrer ville courriel consentement achat artiste acheté vente archivés montant',
    `<p>Sur la page <b>Clients</b>, et aussi quand tu choisis un client dans une <b>vente</b> :</p>
     <ul><li><b>Trier par</b> : nom, prénom, ville, dernier achat, montant acheté ou clients ajoutés récemment. Ton choix est retenu d'une fois à l'autre.</li>
     <li><b>Filtres</b> : ville, consentement aux courriels, achats et artiste acheté. Chaque filtre actif reste affiché sous la barre, avec un × pour l'enlever.</li>
     <li><b>Inclure les archivés</b> se trouve dans les Filtres de la page Clients. Une vente ne montre jamais les clients archivés.</li></ul>
     <p>Les filtres repartent à zéro quand tu quittes l'écran.</p>`),
  A('clients', 'Adresse du client (pays, province, code postal)', 'adresse pays province état code postal civique rue ville héritée',
    `<p>L'adresse est en champs séparés (numéro civique, rue, app., ville, pays, province/état, code postal). Le menu <b>Pays</b> ajuste la liste des provinces/états. Une ancienne adresse en texte libre, si présente, est affichée pour t'aider à la recopier.</p>`),
  A('clients', 'Consentement courriel (Loi 25)', 'consentement courriel loi 25 infolettre vernissage date contacter',
    `<p>Avant d'envoyer des courriels (invitations, infolettre), le client doit avoir donné son <b>consentement</b> : coche la case et la date (mise à aujourd'hui automatiquement). Un badge ✉ l'indique dans la liste. Ne coche que si le consentement est explicite.</p>`),
  A('clients', 'Le téléphone se met en forme tout seul', 'téléphone format numéro automatique',
    `<p>Saisis les 10 chiffres ; Galeria les met en forme <code>(xxx) xxx-xxxx</code> quand tu quittes le champ.</p>`),
  A('clients', 'Historique d\'achat d\'un client', 'historique achat ventes client total dépensé',
    `<p>La fiche client montre ses <b>achats</b> (œuvre, date, mode de paiement, n° de facture, total) et des statistiques (nombre d'achats, total dépensé, dernier achat, client depuis). Chaque ligne ouvre la fiche de l'œuvre.</p>`),
  A('clients', 'Supprimer une fiche client (Loi 25)', 'supprimer effacer client loi 25 vie privée refus vente comptable',
    `<p>Le droit à l'effacement (Loi 25) est respecté : tu peux <b>Supprimer</b> une fiche client (bouton <b>⋯</b> de sa fiche, en rouge). Mais si le client a des <b>ventes</b>, la suppression est <b>refusée</b> (raison comptable) — archive-le alors.</p>`),

  // ═══════ VENTES ═══════
  A('ventes', 'Enregistrer une vente', 'vendre vente prix taxes paiement facture client œuvre',
    `<ol><li>Sur une œuvre disponible : le bouton doré <b>Vendre</b> (ou <b>Ventes → + Ajouter</b>). Galeria demande d'abord confirmation, et propose <b>Modifier la fiche</b> si c'était plutôt pour changer un prix ou un titre.</li>
     <li>Choisis l'œuvre et le client (ou « + Nouveau client »).</li>
     <li>Vérifie le prix (pré-rempli), les taxes, les rabais, le mode de paiement.</li>
     <li><b>Enregistrer</b> : l'œuvre passe « vendue » et un numéro de facture est réservé.</li>
     <li>Galeria propose ensuite de <b>produire la pochette de vente</b>.</li></ol>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="La vente est refusée : « œuvre pas dans Sage 50 »">Vente refusée (Sage 50)</a></div>`),
  A('ventes', 'Prix, rabais et taxes d\'une vente', 'prix rabais artiste galerie taxes tps tvq sous-total total',
    `<p>Le <b>prix de vente</b> est pré-rempli depuis l'œuvre. Tu peux ajouter un <b>rabais artiste</b> et/ou un <b>rabais galerie</b> (bloc « Rabais (optionnels) »). La <b>TPS</b> et la <b>TVQ</b> s'activent avec leurs taux (depuis Réglages). Le total se recalcule en direct.</p>`),
  A('ventes', 'Numéro de facture', 'numéro facture séquence préfixe réservé',
    `<p>Le numéro (ex. <code>F-2026-001</code>) est proposé automatiquement et <b>réservé</b> à l'enregistrement. Tu peux le modifier. Le préfixe et le prochain numéro se règlent dans <b>Réglages → Documents</b>.</p>`),
  A('ventes', 'Type d\'achat, cadeau, langue', 'achat web personne cadeau langue lettre remerciement pochette français anglais',
    `<p>La vente note le <b>type d'achat</b> (en personne / web), si c'est un <b>cadeau</b>, et la <b>langue</b> (FR / EN). Ces trois choix déterminent quelle <b>lettre de remerciement</b> ira dans la pochette de vente.</p>`),
  A('ventes', 'Mode de paiement', 'paiement comptant chèque carte interac virement mode',
    `<p>Choisis le mode (comptant, chèque, carte, Interac, virement…). Pour le <b>suivi</b> des paiements échelonnés, utilise plutôt le statut de paiement (À faire / Partiel / Reçu) du cycle de vie.</p>`),
  A('ventes', 'Modifier ou annuler une vente', 'modifier supprimer annuler vente erreur corriger pochette dossier',
    `<p><b>Modifier</b> pour corriger une vente. <b>Supprimer</b> (bouton <b>⋯</b> de la fiche) pour l'annuler : l'œuvre redevient disponible, les certificats sont conservés (détachés), et Galeria propose d'<b>effacer le dossier de pochette</b> associé.</p>`),
  A('ventes', 'Suivre une commande après la vente', 'suivi paiement certificat emballage envoi livraison cycle commande complétée terminée sage inactif google artiste payé galerie expédier numéro inventaire',
    `<p>Sur la fiche de vente (et dans la section <b>Suivi</b>), l'avancement se suit en <b>deux groupes</b>, éditables d'un clic.</p>`
    + `<p><b>Pour le client</b> : <b>Paiement</b> (À faire / Partiel / Reçu), <b>Certificat</b>, <b>Emballage</b>, <b>Envoi</b>, <b>Livraison</b>.</p>`
    + `<p>L'étape <b>Certificat</b> se coche <b>toute seule</b> quand le certificat de la vente est produit dans Galeria (seul ou avec la pochette). Pour un certificat fait sur papier, cochez-la à la main. Si le certificat est supprimé, l'étape redevient à faire.</p>`
    + `<p><b>Côté galerie</b> : rendre l'œuvre <b>inactive dans Sage</b>, <b>mettre sa fiche à jour sur le site</b> (étape « M.A.J. site » : vendue, synchronisation Google retirée), et <b>payer l'artiste</b>.</p>`
    + `<p>Une vente n'est <b>terminée</b> que lorsque les deux groupes sont complets : elle reste dans le Suivi tant que l'artiste n'est pas payé. La tuile <b>Artistes à payer</b> les compte.</p>`
    + `<p>En haut du Suivi, le bloc <b>Expédition</b> suit l'ordre des étapes : <b>À encaisser</b>, puis <b>Certificats à produire</b>, <b>À emballer</b>, <b>À expédier</b>. Une œuvre n'est « à expédier » que <b>payée, certifiée et emballée</b>.</p>`
    + `<p>Chaque commande affiche le <b>numéro de l'œuvre</b> devant le nom de l'artiste ; la recherche du Suivi le trouve aussi.</p>`),

  // ═══════ DOCUMENTS ═══════
  A('documents', 'La section Documents', 'documents section liste index pdf tous types année filtres',
    `<p>La section <b>Documents</b> (barre de gauche) réunit les PDF produits, avec recherche, filtres et actions <b>Voir</b> / <b>Dossier</b> / <b>Re-générer</b>. Tous les PDF sont au <b>format Lettre</b>.</p>`),
  A('documents', 'Produire la pochette de vente', 'pochette documents lettre certificat présentation guide dossier client acheteur',
    `<p>La pochette réunit, dans un dossier par client/facture, tout ce qu'on remet à l'acheteur.</p>
     <ol><li>Fiche de la vente → <b>Produire la pochette de vente</b> (proposé aussi juste après l'enregistrement).</li>
     <li>Galeria assemble : <b>lettre de remerciement + fiche de l'œuvre</b>, <b>certificat</b> d'authenticité, <b>présentation</b> de l'artiste et <b>guide de l'acheteur</b>.</li>
     <li>Chaque document a <b>Voir</b> et <b>Ouvrir le dossier</b>.</li></ol>
     <div class="astuce">Le certificat manquant est créé automatiquement (valeur = prix de vente) ; la présentation est réutilisée si elle n'a pas changé.</div>`),
  A('documents', 'Produire un certificat d\'authenticité', 'certificat authenticité pdf œuvre numéro valeur signataire',
    `<p>Depuis la fiche d'œuvre ou de vente : crée un certificat (numéro auto, valeur, signataire, particularité). Le PDF se génère automatiquement. Une œuvre peut avoir plusieurs certificats ; un certificat peut exister sans vente.</p>`),
  A('documents', 'Numéro d\'un certificat', 'certificat numéro séquentiel artiste dernier délivré papier départ doublon 001',
    `<p>Le numéro se compose de trois parties : <b>n° d'inventaire de l'œuvre</b> – <b>numéro de l'artiste</b> – <b>n° de facture Sage</b>. Exemple : MAP2231-042-5567.</p>
     <p>Le numéro du milieu est propre à chaque artiste : il suit son <b>dernier certificat délivré</b>. Si l'artiste a déjà des certificats sur papier, ouvrez sa fiche, cliquez <b>Modifier</b> et inscrivez le numéro du dernier dans <b>Dernier certificat délivré</b>. Galeria continue au suivant.</p>
     <div class="attention">Faites-le <b>avant</b> son premier certificat dans Galeria : un certificat produit ne se renumérote pas. Galeria vous le rappelle au premier certificat de chaque artiste.</div>`),
  A('documents', 'Produire la facture artiste', 'facture artiste versement commission relevé cote type taxes préférentiel encadrement 2 $',
    `<p>Fiche de vente → <b>Produire la facture artiste</b> : le relevé du versement à l'artiste après commission et taxes. La <b>cote</b> dépend du type de l'œuvre (sculpture 33 %, sinon 50 %), et les taxes dépendent du régime fiscal de l'artiste.</p>
     <h4>Le prix de départ est le tarif préférentiel</h4>
     <p>Le prix affiché en galerie est le prix <b>courant</b> : la cote de l'artiste <b>+ 2 $ par unité</b> pour l'encadrement. L'encadrement étant le travail de la galerie, la facture part du prix <b>préférentiel</b> : Galeria retire ce supplément (2 $ × la base de la cote) avant la commission, sans l'écrire sur le document. Pour une cote à <b>prix fixe</b>, le supplément retiré est 2 $ × (H + L).</p>
     <p>Rien n'est retiré pour une <b>sculpture</b> ou une <b>reproduction</b> (jamais encadrées), ni pour une <b>œuvre sur papier</b>, un <b>fusain</b> ou une <b>aquarelle</b> (le support de la fiche est « Papier », ou le médium le dit), ni quand l'œuvre n'a pas de dimensions ou l'artiste pas de cote : le prix de vente sert alors tel quel.</p>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Préférentiel vs courant">Préférentiel vs courant</a></div>`),
  A('documents', 'Envoyer la facture à l\'artiste par courriel', 'courriel email outlook envoyer facture artiste pièce jointe brouillon',
    `<p>Une fois la facture artiste produite, Galeria propose de <b>préparer le courriel</b>. Plus tard : bouton <b>Envoyer par courriel…</b> sur la ligne de la facture.</p>
     <ol><li>Une fenêtre montre <b>à qui</b> (l'adresse de la fiche de l'artiste), <b>l'objet</b> et <b>la pièce jointe</b>.</li>
     <li><b>Ouvrir dans Outlook</b> : le courriel s'ouvre, facture jointe, texte prêt au-dessus de votre signature — en anglais si la fiche de l'artiste le demande.</li>
     <li>Relisez, ajustez au besoin, puis <b>Envoyer</b> dans Outlook. Galeria n'envoie jamais rien lui-même.</li></ol>
     <div class="astuce">Si la facture a été retouchée avec « Modifier ce document… » après avoir été produite, c'est la version modifiée qui est jointe — la fenêtre le dit.</div>`),
  A('documents', 'Modifier le message du courriel à l\'artiste', 'courriel message texte modèle modifier personnaliser accolades prénom titre date numéro réglages',
    `<p><b>Réglages → Documents → « Courriel à l'artiste »</b> : l'objet et le message proposés à chaque facture artiste. Le bouton <b>FR / EN</b> passe à la version anglaise.</p>
     <ol><li>À droite, l'aperçu montre le courriel <b>tel que l'artiste le recevra</b>, sur votre dernière facture produite.</li>
     <li>Les mots entre accolades — <b>{prénom}</b>, <b>{titre}</b>, <b>{date}</b>, <b>{numéro}</b> — sont remplacés par ceux de la vente. Les pastilles <b>Insérer</b> les posent au curseur.</li>
     <li><b>Enregistrer</b>, en bas de la page.</li></ol>
     <div class="astuce">Un mot entre accolades en <b>rouge</b> dans l'aperçu : Galeria ne le connaît pas, il partirait tel quel. « Revenir au texte d'origine » remet le message de départ ; un champ vidé revient aussi à ce texte.</div>`),
  A('documents', 'Catalogue, annexe A, présentation, rapport', 'catalogue annexe dépôt retrait présentation rapport pdf artiste imprimer',
    `<p>Depuis la fiche <b>artiste</b> : <b>Catalogue PDF</b> (6 œuvres/page), <b>Annexe A</b> (dépôt en rouge / retrait en bleu), <b>Présentation PDF</b>. Le <b>Rapport</b> journalier s'exporte depuis la section Rapport. Tous sont rangés par type dans le dossier de l'année.</p>`),
  A('documents', 'Modifier un document avant de l\'imprimer', 'modifier ce document version modifiée éditer corriger texte pdf wysiwyg retoucher saut de page',
    `<p>La plupart des documents proposent <b>« Modifier ce document… »</b> : une fenêtre éditable où tu corriges le texte (ex. enlever une ligne du CV, réorganiser un paragraphe), puis tu enregistres en PDF. <b>Les données de l'app ne changent pas</b> ; seul ce PDF est ajusté (il est enregistré comme « version modifiée »). Pour un document de pochette, il remplace le fichier dans le dossier.</p>
     <p>Dans la fenêtre d'édition, le bouton <b>« Insérer un saut de page »</b> pousse le texte qui suit le curseur sur une nouvelle page — pratique quand une section commence en bas d'une page.</p>`),
  A('documents', 'Re-générer un document', 'regénérer mettre à jour pdf actualiser document',
    `<p>Dans la section Documents (ou sur la fiche), <b>Re-générer</b> recrée le PDF avec les données actuelles (utile après une correction). L'ancien fichier est remplacé.</p>`),
  A('documents', 'Où sont rangés les documents', 'dossier fichiers pdf emplacement année type explorateur trouver',
    `<p>Dans <code>Documents\\Galeria\\Documents\\{année}\\{type}\\</code> — un sous-dossier par type : Certificats, Factures artiste, Catalogues, Annexes, Présentations, Rapports, Pochettes. Le bouton <b>Dossier</b> ouvre directement l'emplacement.</p>`),

  // ═══════ SUIVI ═══════
  A('suivi', 'La section Suivi', 'suivi cycle de vie actif complétées files attente préparation expédition',
    `<p><b>Suivi</b> rassemble les œuvres <b>à préparer</b> et les ventes <b>en cours</b>, avec un onglet <b>Complétées</b>. Un bandeau résume les files d'attente (à créer dans Sage, à mettre en stock, à publier, à encaisser, à emballer, à expédier, à livrer). Tout est éditable d'un clic et se sauvegarde aussitôt.</p>`),
  A('suivi', 'Classer ce qui est terminé', 'classer complété complète terminée disparaît disparu retirer suivi pas encore invite préparation commande',
    `<p>Rien ne quitte le Suivi sans que vous l'ayez demandé. Quand vous cochez la <b>dernière étape</b> d'une commande ou d'une œuvre à préparer, Galeria demande quoi faire.</p>
     <p><b>Classer</b> range la commande dans l'onglet <b>Complétées</b>. <b>Retirer du suivi</b> fait quitter la liste à l'œuvre, qui reste au catalogue. <b>Pas encore</b> laisse la ligne à sa place, avec un bouton pour le faire plus tard.</p>
     <p>Si la dernière étape est cochée depuis une fiche, rien n'est demandé : la ligne vous attend dans le Suivi, avec son bouton.</p>
     <div class="astuce">Classé trop vite ? Décochez une étape, dans l'onglet Complétées ou sur la fiche de l'œuvre : la ligne revient parmi les choses à faire.</div>`),
  A('suivi', 'Marquer une œuvre vendue et saisir la vente plus tard', 'vendue marquer statut vente à enregistrer plus tard oublier suivi comptoir',
    `<p>Vous pouvez mettre une œuvre à <b>vendue</b> tout de suite — sur sa fiche, en lot, ou depuis l'écran <b>Site web</b> — et enregistrer la vente quand vous avez le temps. Plus besoin de la remettre « disponible » avant.</p>
     <p>Elle apparaît alors dans <b>Suivi → Ventes à enregistrer</b>, tout en haut, avec un bouton <b>Enregistrer la vente</b> qui ouvre le formulaire, l'œuvre déjà choisie. Le même bouton est sur la fiche de l'œuvre.</p>
     <div class="astuce">La liste ne contient que les œuvres marquées vendues <b>dans Galeria</b> : les centaines d'œuvres vendues avant l'application, arrivées avec le catalogue, n'y figurent pas.</div>
     <p>Si vous remettez l'œuvre « disponible », elle quitte la liste. Et une œuvre qui a déjà sa vente enregistrée ne peut pas en recevoir une deuxième.</p>`),

  // ═══════ SITE WEB & SYNCHRONISATION ═══════
  A('web', 'Relier Galeria à votre site web', 'site web woocommerce wordpress connexion clés api rest lecture configurer adresse tester',
    `<p>Galeria peut <b>comparer</b> vos fiches avec la boutique de votre site web et vous aider à les tenir à jour. <b>Tout se fait en lecture seule : rien n'est jamais modifié sur le site.</b></p>
     <h4>À configurer une seule fois</h4>
     <ol><li><b>Réglages → Site web</b>.</li>
     <li>Dépliez « <b>Connexion au site</b> », entrez l'<b>adresse</b> du site et les <b>clés</b> (fournies par la personne qui gère le site).</li>
     <li><b>Enregistrer</b>, puis <b>Tester la connexion</b>.</li></ol>
     <p>Les clés sont <b>chiffrées</b> dans le coffre de Windows (jamais affichées). Une fois en place, la comparaison se fait depuis l'entrée <b>Site web</b> du menu de gauche.</p>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Obtenir les clés du site web (WordPress / WooCommerce)">Obtenir les clés du site, étape par étape</a></div>`),
  A('web', 'Obtenir les clés du site web (WordPress / WooCommerce)', 'clés obtenir créer wordpress woocommerce api rest consumer key secret lecture générer wp-admin étapes installer avancé permission',
    `<p>Pour relier Galeria au site, il faut créer une <b>clé d'accès en lecture</b> sur le site — <b>une seule fois</b>. C'est sans danger : cette clé permet seulement de <b>lire</b> le site ; Galeria ne peut rien y modifier.</p>
     <ol>
       <li><b>Ouvrir l'administration du site.</b> Dans un navigateur, allez à <code>galerievieuxstjean.com/wp-admin</code> et connectez-vous (identifiant et mot de passe WordPress).</li>
       <li>Dans le menu de gauche : <b>WooCommerce → Réglages</b> <i>(Settings)</i>.</li>
       <li>En haut, l'onglet <b>Avancé</b> <i>(Advanced)</i>, puis <b>API REST</b> <i>(REST API)</i>.</li>
       <li><b>Ajouter une clé</b> <i>(Add key)</i>, puis : <b>Description</b> = <code>Galeria</code> ; <b>Utilisateur</b> = votre compte ; <b>Permissions</b> = <b>« Lecture »</b> <i>(Read)</i>. Cliquez <b>Générer une clé d'API</b>.</li>
       <li><b>Copiez</b> les deux codes affichés : la <b>Clé du client</b> (<code>ck_…</code>) et le <b>Secret du client</b> (<code>cs_…</code>).</li>
       <li>Dans Galeria : <b>Réglages → Site web</b>, dépliez <b>« Connexion au site »</b>. Adresse : <code>https://galerievieuxstjean.com</code> ; collez la clé et le secret ; <b>Enregistrer</b> puis <b>Tester la connexion</b>.</li>
     </ol>
     <div class="attention">La clé et le secret ne s'affichent qu'<b>une seule fois</b> sur le site : copiez-les tout de suite. Perdus ? Retournez à l'étape 3, <b>supprimez</b> la clé « Galeria » et refaites-en une — rien n'est cassé.</div>
     <div class="astuce">La permission <b>« Lecture »</b> suffit : Galeria ne fait que lire le site. Une fois entrés, vos codes sont <b>chiffrés</b> dans l'application.</div>`),
  A('web', 'Comparer vos œuvres avec le site', 'comparer synchroniser œuvres différences reprendre valeur titre description prix statut filtres lot garder rafraîchir artiste seul chercher recherche',
    `<p>Dans le menu de gauche, <b>Site web</b> : choisissez <b>Œuvres</b>, puis <b>Comparer</b>. Galeria relie chaque œuvre à son produit par le <b>numéro d'inventaire</b> (= SKU du site). Trois tuiles résument le résultat — <b>Différences</b>, <b>Seulement dans Galeria</b>, <b>Seulement sur le site</b> — et un clic sur l'une affiche sa liste.</p>
     <p><b>Un seul artiste</b> : choisissez-le dans la liste <b>« Artiste »</b>. Galeria ne lit alors que ses produits (1 à 2 secondes au lieu d'une dizaine) et les résultats ne parlent que de lui. Depuis la fiche d'un artiste, <b>Comparer avec le site → Ses œuvres</b> fait la même chose en un clic.</p>
     <p>Le champ <b>Chercher</b> resserre l'affichage sur un titre ou un numéro d'inventaire, sans relire le site.</p>
     <ul><li><b>Reprendre la valeur du site →</b> remplace la valeur dans l'app. Pour le titre et la description, une fenêtre vous laisse d'abord <b>ajuster le texte avant de remplacer</b>.</li>
     <li><b>Garder la version de l'app</b> : la différence est mémorisée et ne revient plus, tant que le site ne change pas cette valeur.</li>
     <li>Les <b>filtres</b> et les cases à cocher permettent de <b>reprendre plusieurs valeurs en lot</b> : cochez (ou <b>Tout cocher</b>), puis <b>Reprendre la sélection</b>, en bas de l'écran.</li></ul>
     <div class="astuce">Les <b>brouillons</b> du site sont ignorés : une fiche que le site n'a pas publiée n'est pas une différence à corriger. La ligne du haut dit combien ont été écartés.</div>
     <p><b>Une œuvre réservée</b> ne doit plus être en vente sur le site. Si elle y est encore « en stock », la comparaison la signale : mettez sa disponibilité à <b>Disponible en galerie seulement</b> sur le site (ou marquez-la épuisée) le temps de la réservation. Une réservée « en galerie seulement » ou épuisée sur le site est considérée en ordre.</p>
     <h4>Se tromper n'est pas grave</h4>
     <p>Avant de remplacer quoi que ce soit, Galeria vous montre <b>ce qui remplace quoi</b> et attend votre accord (pour un titre ou une description, c'est la fenêtre où vous pouvez relire et ajuster le texte).</p>
     <p>Une fois la valeur reprise, un bandeau doré apparaît en haut : « <b>… valeur du site reprise. Annuler</b> ». Un clic sur <b>Annuler</b> remet ce que Galeria avait avant, et la différence revient dans la liste. Le bandeau tient jusqu'à votre geste suivant ou jusqu'à la prochaine comparaison.</p>
     <div class="astuce">Le bandeau ne garde que <b>le dernier geste</b> — y compris une reprise en lot (« 12 valeurs reprises du site. Annuler ») ou un changement de statut.</div>
     <div class="attention">Galeria ne fait que <b>lire</b> le site ; aucune modification n'y est apportée.</div>`),
  A('web', 'Œuvres présentes d\'un seul côté', 'seulement app site créer fiche corriger sku doublon retirer vendre supprimer manquante onglet',
    `<p>Sur l'écran de synchronisation, deux onglets listent ce qui est <b>d'un seul côté</b> :</p>
     <ul><li><b>Seulement sur le site</b> — pour chaque produit : <b>Créer la fiche</b> dans l'app (titre, description, prix et image repris du site ; vous choisissez l'artiste) ; ou <b>Corriger le SKU</b> si c'est en fait une œuvre existante mal numérotée (évite un doublon).</li>
     <li><b>Seulement dans Galeria</b> — pour chaque œuvre : <b>Retirer</b>, <b>Vendre</b> ou <b>Supprimer</b>.</li></ul>`),
  A('web', 'Synchroniser les artistes', 'artistes portfolio biographie démarche curriculum cv photo citation comparer reprendre créer fiche onglet nom',
    `<p>Dans <b>Site web</b>, choisissez <b>Fiches d'artistes</b>, puis <b>Comparer</b>. Galeria relie chaque artiste à sa page du site par le <b>nom</b> et compare <b>Biographie</b>, <b>Démarche</b>, <b>Curriculum (C.V.)</b>, <b>Citation</b> et <b>Photo</b>.</p>
     <p>La liste <b>« Artiste »</b> n'en affiche qu'un. Le choix suit quand vous passez d'Œuvres à Fiches d'artistes, et inversement.</p>
     <ul><li><b>Reprendre du site</b> (avec édition avant remplacement) ou <b>Garder la version de l'app</b>, champ par champ.</li>
     <li>Onglet <b>Seulement sur le site</b> → <b>Créer la fiche artiste</b> (bio, démarche, C.V. et photo repris du site).</li></ul>
     <p>Le C.V. du site (présenté en tableau) est repris en lignes lisibles « <b>année — description</b> ».</p>`),
  A('web', 'La citation de l\'artiste', 'citation extrait exergue biographie séparer champ dédié remplir manquant',
    `<p>Chaque artiste a un champ <b>Citation</b> (une phrase mise en exergue). Sur le site, la citation est rangée à part ; dans d'anciennes fiches, elle était parfois <b>incluse dans la biographie</b>.</p>
     <p>Dans <b>Site web → Fiches d'artistes</b>, une citation vide apparaît comme <b>manquant</b>. Quand vous la reprenez du site, Galeria la <b>retire aussi de la biographie</b> si elle y figurait, et vous le dit.</p>`),
  A('web', 'Adresse d\'une œuvre sur le site (code QR)', 'adresse lien url code qr cartel voir sur le site récupérer',
    `<p>L'adresse de la page d'une œuvre sur le site sert au <b>code QR des cartels</b> et au lien <b>Voir sur le site</b> de sa fiche.</p>
     <p>Rien à faire : Galeria la retrouve <b>à chaque comparaison des œuvres</b>, et <b>juste avant d'imprimer des cartels</b> pour les œuvres qui n'en ont pas encore. Une œuvre qui n'est pas encore en ligne sort sans code QR.</p>`),

  // ═══════ SAUVEGARDES & DONNÉES ═══════
  A('sauvegardes', 'Faire une sauvegarde maintenant', 'sauvegarde backup copie manuelle sauvegarder',
    `<p><b>Réglages → Sauvegardes → Sauvegarder maintenant</b>. Une copie horodatée est créée immédiatement.</p>`),
  A('sauvegardes', 'Sauvegardes automatiques', 'sauvegarde automatique fréquence rétention nombre copies dossier',
    `<p>Galeria sauvegarde tout seul à intervalle réglable (60 min par défaut) et <b>à la fermeture</b>. Tu choisis la <b>fréquence</b> (min. 5 min), le <b>nombre de copies</b> conservées (50 par défaut, les plus anciennes sont supprimées) et le <b>dossier</b> de destination.</p>`),
  A('sauvegardes', 'Restaurer une sauvegarde', 'restaurer récupérer perte données backup restore galerie.db revenir',
    `<ol><li><b>Ferme Galeria.</b></li>
     <li>Ouvre le dossier des sauvegardes (chemin indiqué dans <b>Réglages → Sauvegardes</b>).</li>
     <li>Repère la sauvegarde voulue (le nom contient la date).</li>
     <li>Copie-la par-dessus le fichier <code>galerie.db</code> du dossier de données (<code>Documents\\Galeria</code>).</li>
     <li>Rouvre Galeria.</li></ol>
     <div class="attention">Une restauration <b>écrase</b> les données actuelles. Dans le doute, contacte le soutien avant de remplacer un fichier.</div>`),
  A('sauvegardes', 'Où sont mes données', 'dossier données emplacement base galerie.db photos documents config',
    `<p>Tout vit dans <code>Documents\\Galeria</code> : la base <code>galerie.db</code>, les <b>Photos</b>, les <b>Documents</b> (PDF par année) et les <b>Sauvegardes</b>. <b>Réglages → À propos</b> affiche le chemin et un bouton pour l'ouvrir.</p>`),
  A('sauvegardes', 'Importer des données (CSV)', 'import csv airtable mettre à jour ajouter doublons artistes œuvres',
    `<p><b>Réglages → Import</b> : choisis le fichier CSV (artistes ou œuvres), vois l'aperçu, puis « <b>Ajouter seulement les nouveaux</b> » ou « <b>Mettre à jour</b> ». Galeria évite les doublons par nom et numéro d'inventaire, et fait une sauvegarde avant d'écrire.</p>`),

  // ═══════ RÉGLAGES & PROFIL ═══════
  A('reglages', 'Modifier les coordonnées de la galerie', 'profil galerie nom adresse logo tps tvq entête bas de page coordonnées',
    `<p>Bloc <b>profil</b> (bas de la barre) → <b>Profil de la galerie</b> : nom, adresse, téléphone, courriel, site, numéros TPS/TVQ, logo. Ces informations alimentent l'entête et le bas de page de <b>tous</b> les documents — modifie ici une fois, c'est répercuté partout.</p>`),
  A('reglages', 'Numéros de factures et de certificats', 'numéro préfixe facture certificat inventaire séquence prochain nomenclature',
    `<p><b>Réglages → Documents</b> : préfixe et prochain numéro pour factures client (F-…) et factures artiste (A-…), et le prochain numéro d'inventaire. Modifiable à tout moment, sans rien casser.</p>
     <p>Les <b>certificats</b> ne se règlent pas ici : ils se numérotent par artiste, depuis sa fiche (voir « Numéro d'un certificat »).</p>`),
  A('reglages', 'Taux de taxes et cote par défaut', 'tps tvq taux cote pourcentage commission défaut',
    `<p><b>Réglages → Documents</b> : activer/désactiver et régler la <b>TPS</b> (5 % par défaut), la <b>TVQ</b> (9,975 %), et le <b>pourcentage de cote</b> galerie par défaut (50 %).</p>`),
  A('reglages', 'Régler la taille de l\'affichage (zoom)', 'zoom affichage taille texte agrandir interface',
    `<p><b>Réglages → Affichage</b> : choisis le niveau de zoom de l'interface (de 80 % à 150 %). C'est appliqué immédiatement et retenu au prochain démarrage.</p>`),
  A('reglages', 'Mettre à jour l\'application', 'mise à jour update version installer nouvelle redémarrer',
    `<p>Quand une mise à jour existe, un avis discret apparaît en bas à droite : <b>tu choisis</b> quand télécharger et redémarrer (rien ne se fait sans ton accord). Tu peux aussi vérifier dans <b>Réglages → À propos → Vérifier les mises à jour</b>.</p>`),

  // ═══════ SÉCURITÉ ═══════
  A('securite', 'Confidentialité et Loi 25', 'loi 25 vie privée consentement données personnelles local effacement',
    `<p>Galeria garde tout en local et respecte la Loi 25 : suivi du <b>consentement courriel</b>, possibilité de <b>supprimer</b> une fiche client, aucune donnée envoyée en ligne.</p>`),
  A('securite', 'Protéger l\'ordinateur de la galerie', 'sécurité mot de passe session bitlocker verrouillage vol chiffrement',
    `<p>Comme l'ordinateur contient des renseignements de clients, protège-le : <b>mot de passe de session</b> Windows, <b>verrouillage automatique</b> après inactivité, et chiffrement <b>BitLocker</b> du disque. Garde aussi une sauvegarde hors site (clé USB chiffrée).</p>`),
  A('securite', 'Verrouiller l\'application par un code', 'verrou code nip déverrouillage verrouillage inactivité confidentialité personne de passage',
    `<p><b>Réglages → Sécurité</b> permet de protéger l'application par un <b>code de 4 à 6 chiffres</b>, pour qu'une personne de passage ne puisse pas consulter les fiches de clients.</p>
     <h4>Activer le verrou</h4><p>Saisis un code et confirme-le, puis « Enregistrer le code ». L'application demandera ce code <b>à l'ouverture</b>.</p>
     <h4>Verrouillage automatique</h4><p>Tu peux la faire se verrouiller seule après une période sans activité (5 à 30 minutes), et même quand on passe à un autre logiciel. Le compte à rebours se réarme dès qu'on bouge la souris ou tape au clavier.</p>
     <h4>Question de secours</h4><p>Dans la même page, tu peux définir une <b>question de secours</b> (facultative, mais fortement recommandée). Si le code est oublié, clique <b>« Code oublié ? »</b> sur l'écran de verrouillage : réponds à la question, choisis un nouveau code, et l'application s'ouvre. Les <b>accents, majuscules et espaces n'ont pas d'importance</b> dans la réponse.</p>
     <div class="attention">Choisis une réponse qu'un visiteur ne pourrait pas deviner — évite ce qui se trouve sur le site ou la page Facebook de la galerie. Après 3 mauvaises réponses, il faut patienter 30 secondes.</div>
     <h4>Code oublié sans question de secours ?</h4><p>Le code n'est <b>jamais conservé en clair</b>, donc personne ne peut le retrouver. Sans question de secours, il faut passer par la personne qui gère l'application (voir <b>Contacter le soutien</b>). Ce verrou empêche d'<b>ouvrir</b> l'application ; il ne chiffre pas encore le fichier de données (étape à venir).</p>`),

  // ═══════ PROBLÈMES COURANTS ═══════
  A('depannage', 'Pourquoi le prix ne se calcule pas automatiquement ?', 'prix auto ne se remplit pas cote manquante médium typo faute frappe format hors normes manuel style',
    `<p>Le prix proposé apparaît <b>seulement si</b> : l'artiste a des cotes, la hauteur et la largeur sont saisies, une cote correspond, et « cote hors-normes » n'est pas cochée. Causes possibles et solutions :</p>
     <h4>1. L'artiste n'a pas de cotes</h4><p>Fiche artiste → Conditions galerie → ajoute au moins une cote.</p>
     <h4>2. Hauteur ou largeur manquante</h4><p>Le calcul a besoin des <b>deux</b> (en pouces).</p>
     <h4>3. Le médium ne correspond à aucune cote — le piège le plus fréquent</h4>
     <p>La comparaison ignore <b>majuscules, accents et espaces</b> (« Acrylique » = « acrylique »), <b>mais</b> une <b>faute de frappe</b> (« acryllique ») ou une <b>variante</b> (« Acrylique sur toile » ≠ « Acrylique ») ne correspond pas.</p>
     <p><b>Solutions :</b> corrige le médium ; ou choisis-le dans le <b>menu ▾</b> (évite les typos) ; ou ajoute une cote pour ce médium ; ou crée une cote de repli <b>« Tous médiums »</b>.</p>
     <h4>4. Aucune cote ne couvre ce format</h4><p>Ajoute la cote du format manquant, ou une cote « Toutes tailles ».</p>
     <h4>5. « Cote hors-normes » est cochée</h4><p>Elle force un prix manuel ; décoche-la pour réactiver.</p>
     <h4>6. Un prix est déjà saisi</h4><p>Galeria n'écrase jamais un prix tapé à la main ; efface-le pour récupérer la suggestion.</p>
     <div class="attention">C'est le <b>médium</b> qui détermine le prix, <b>pas le « Style »</b> (Figuratif/Abstrait).</div>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Comment Galeria calcule le prix d'une œuvre">Comment le prix est calculé</a> · <a data-go="Configurer les cotes d'un artiste">Configurer les cotes</a></div>`),
  A('depannage', 'Le prix automatique a « gelé » et n\'évolue plus', 'prix figé gelé bloqué manuel format orientation ne change plus',
    `<p>C'est normal : dès que tu <b>modifies à la main</b> le prix (ou le format / l'orientation), Galeria <b>cesse</b> de le recalculer pour ne pas écraser ton choix. Efface la valeur saisie pour récupérer l'automatisme.</p>`),
  A('depannage', 'La vente est refusée : « œuvre pas dans Sage 50 »', 'vente refusée bloquée sage 50 garde-fou erreur enregistrer préparation',
    `<p>Une œuvre doit être marquée <b>« Créée dans Sage 50 »</b> avant d'être vendue.</p>
     <ol><li>Ouvre la fiche de l'œuvre.</li><li>Carte <b>Préparation</b> → marque l'étape <b>Sage 50</b>.</li><li>Reprends la vente.</li></ol>
     <p>L'avertissement apparaît dès la sélection de l'œuvre et indique son nom de référence (= numéro d'item Sage).</p>`),
  A('depannage', 'Impossible de vendre une œuvre déjà vendue', 'déjà vendue double vente statut vendu impossible deuxième',
    `<p>Ce qui bloque, c'est une <b>vente déjà enregistrée</b> pour cette œuvre — pas l'étiquette « vendu ». Si cette première vente était une erreur, <b>supprimez-la</b> d'abord, puis refaites-la.</p>
     <div class="astuce">Une œuvre simplement <b>marquée vendue</b>, sans vente enregistrée, se vend normalement : elle vous attend même dans <b>Suivi → Ventes à enregistrer</b>.</div>`),
  A('depannage', 'Je ne trouve plus une œuvre, un artiste ou un client', 'introuvable disparu archivé retiré filtre recherche caché masqué',
    `<p>Vérifie, dans l'ordre :</p>
     <ol><li>une <b>recherche</b> ou un <b>filtre</b> encore actif (réinitialise) ;</li>
     <li>la fiche est peut-être <b>archivée</b> ou <b>retirée</b> (masquées par défaut) : ouvre les <b>Filtres</b> et coche « Inclure les archivés / retirées » ;</li>
     <li>essaie une partie du nom seulement.</li></ol>`),
  A('depannage', 'Pourquoi certaines œuvres sont-elles grisées ?', 'grisé grisée grisées estompé estompée pâle opacité retirée retirées archive badge inclure',
    `<p>Une œuvre affichée en <b>grisé</b> avec un badge <b>« Retirée »</b> a été <b>retirée du catalogue actif</b> (rendue à l'artiste). Elle reste visible uniquement parce que l'option <b>« Inclure les retirées »</b> est cochée dans les Filtres.</p>
     <ul><li><b>Pour les masquer</b> : ouvre les <b>Filtres</b> et décoche « Inclure les retirées ».</li>
     <li><b>Pour en remettre une au catalogue</b> : ouvre sa fiche → <b>Réintégrer</b> (le grisé et le badge disparaissent).</li></ul>
     <p>Autre cas : en <b>mode sélection</b> (bouton « Retirer »), les œuvres <b>vendues</b> et celles déjà retirées s'affichent grisées car elles ne peuvent pas être sélectionnées.</p>
     <div class="voir-aussi"><b>Voir aussi :</b> <a data-go="Retirer une œuvre (la rendre à l'artiste)">Retirer une œuvre</a></div>`),
  A('depannage', 'Impossible de supprimer (œuvre, artiste, client)', 'suppression refusée bloquée dépendances liées ventes œuvres certificats archiver',
    `<p>La suppression est <b>bloquée</b> quand des éléments dépendent de la fiche : un artiste avec des œuvres, une œuvre ou un client avec des ventes/certificats. <b>Archive</b> la fiche (elle disparaît des listes sans casser l'historique), ou retire d'abord les éléments liés.</p>`),
  A('depannage', 'Acrobat affiche « Font Capture » à l\'ouverture d\'un PDF', 'pdf acrobat erreur font capture plante lecteur edge ouvre',
    `<p>C'est un <b>avertissement connu d'Acrobat</b> qui apparaît quelques secondes après l'ouverture de n'importe quel PDF généré. <b>Le PDF est valide</b> et imprimable. Si l'avis te gêne, ouvre le PDF avec <b>Microsoft Edge</b>.</p>`),
  A('depannage', '« Impossible de générer/remplacer le PDF »', 'pdf verrouillé occupé ebusy fermer visionneur régénérer',
    `<p>Le fichier est probablement <b>encore ouvert</b> dans un lecteur (Acrobat). <b>Ferme</b> le PDF puis réessaie. Galeria ajoute aussi un horodatage aux noms pour éviter les conflits.</p>`),
  A('depannage', 'La photo de l\'œuvre ne s\'affiche pas', 'photo image manquante vide ne s\'affiche pas enregistrer',
    `<p>Le plus souvent, l'image a été choisie mais pas <b>enregistrée</b> : sur une nouvelle œuvre, clique <b>Enregistrer</b> après l'avoir choisie. Si le fichier d'origine a été déplacé hors du dossier Photos, ré-importe-le.</p>`),
  A('depannage', 'Les taxes sont absentes ou fausses sur la facture artiste', 'taxes tps tvq manquantes facture artiste percoit taux numéros',
    `<p>Elles dépendent de l'<b>artiste</b> : ouvre sa fiche et vérifie qu'il <b>perçoit les taxes</b> et que ses <b>numéros TPS/TVQ</b> sont saisis et valides. Les <b>taux</b> viennent de <b>Réglages → Documents</b>.</p>`),
  A('depannage', 'La reproduction est facturée sans déduire les frais', 'reproduction frais production commission facture artiste 50',
    `<p>La déduction automatique des frais de production sur la <b>facture artiste</b> est <b>en cours de développement</b>. En attendant, utilise le <b>calculateur de commission</b> (Outils) pour le montant exact, ou la « version modifiée » de la facture.</p>`),
  A('depannage', 'Le format / l\'orientation restent vides', 'format orientation vide saisie héritée dimensions texte ancien',
    `<p>Pour les œuvres anciennes dont les dimensions étaient en <b>texte libre</b> (« Saisie héritée : … »), le format et l'orientation ne se calculent pas. Saisis les dimensions en <b>H / L / P</b> (champs séparés) pour réactiver le calcul.</p>`),
  A('depannage', 'L\'application ne démarre pas', 'démarrage plantage ouvre pas bloqué splash écran',
    `<ol><li>Ferme complètement et relance.</li><li>Redémarre l'ordinateur.</li><li>Vérifie l'espace disque disponible.</li><li>Si le problème persiste, contacte le soutien — ne supprime rien dans le dossier de données.</li></ol>`),
  A('depannage', 'Le téléphone ne se met pas en forme', 'téléphone format numéro mise en forme chiffres',
    `<p>Le formatage s'applique en <b>quittant</b> le champ. Saisis seulement les chiffres ; Galeria ajoute les séparateurs.</p>`),

  // ═══════ GLOSSAIRE ═══════
  A('glossaire', 'Cote — les deux sens', 'glossaire cote définition commission tarif',
    `<p><b>1. Cote de tarif</b> (artiste) : le prix par unité (médium × taille) qui sert à calculer le prix d'une œuvre.<br><b>2. Cote de la galerie</b> : la commission en % prélevée sur une vente (apparaît sur la facture artiste).</p>`),
  A('glossaire', 'Préférentiel vs courant', 'glossaire préférentiel courant prix encadré sans cadre',
    `<p><b>Préférentiel</b> = prix sans encadrement. <b>Courant</b> = prix encadré ; il ajoute 2 $ par unité à la cote. Une œuvre que la galerie n'encadre pas (sculpture, reproduction, papier, fusain, aquarelle) n'a qu'un seul prix.</p>
     <p>La <b>facture artiste</b> se fait toujours au tarif préférentiel : le supplément d'encadrement revient à la galerie.</p>`),
  A('glossaire', 'Format (Petit / Moyen / Grand / Très grand)', 'glossaire format taille petit moyen grand très grand seuils',
    `<p>Catégorie de taille calculée sur √(H × L) : Petit ≤ 16", Moyen ≤ 30", Grand ≤ 42", Très grand > 42". Sert à choisir la cote.</p>`),
  A('glossaire', 'Cote hors-normes', 'glossaire cote hors normes exception prix manuel',
    `<p>Case sur l'œuvre indiquant un cas exceptionnel : le prix est <b>saisi à la main</b> et le calcul automatique est désactivé.</p>`),
  A('glossaire', 'Facture artiste vs facture client', 'glossaire facture artiste client différence',
    `<p><b>Facture artiste</b> (A-…) : relevé du versement de la galerie à l'artiste après commission.<br><b>Facture client</b> (F-…) : facture de la galerie à l'acheteur.</p>`),
  A('glossaire', 'Pochette de vente', 'glossaire pochette dossier documents acheteur',
    `<p>Le dossier de documents remis à l'acheteur : lettre + fiche de l'œuvre, certificat, présentation de l'artiste, guide.</p>`),
  A('glossaire', 'Annexe A (dépôt / retrait)', 'glossaire annexe consignation dépôt retrait',
    `<p>Document signé artiste + galeriste confirmant la <b>consignation</b> (dépôt) ou la <b>reprise</b> (retrait) d'œuvres.</p>`),

  // ═══════ SOUTIEN ═══════
  A('soutien', 'Signaler un problème', 'signaler probleme bug bogue rapport erreur envoyer dave ne fonctionne pas',
    `<p>Quelque chose ne fonctionne pas ? Le bouton ci-dessous prépare un message pour Dave avec
     les informations techniques dont il a besoin — <b>vous n'avez rien à chercher</b>.</p>
     <p style="text-align:center;margin:18px 0;">
       <button type="button" class="aide-btn-signaler" data-signaler>Signaler un problème…</button>
     </p>
     <p>Galeria y joint la version, la page que vous aviez à l'écran, la taille de votre catalogue et
     les dernières erreurs enregistrées. <b>Jamais le nom d'un client, jamais un montant, jamais votre
     code de verrouillage.</b> Vous pouvez tout lire avant d'envoyer.</p>
     <div class="astuce">Le message s'ouvre dans <b>Outlook</b>, déjà rempli : il ne vous reste qu'à cliquer sur <b>Envoyer</b>.</div>`),
  A('soutien', 'Contacter le soutien', 'soutien contact aide courriel support version dossier données',
    `<p>Pour toute question que cette aide ne couvre pas :</p>
     <ul><li><b>Courriel :</b> <a data-mail>belisledave@gmail.com</a></li>
     <li><b>Version de l'application :</b> Galeria <span data-version>—</span> (voir Réglages → À propos)</li>
     <li><b>Dossier des données :</b> <a data-dossier>Ouvrir dans l'Explorateur</a></li></ul>
     <div class="astuce">En cas de souci de données, fais d'abord une <b>sauvegarde</b> et n'efface rien dans le dossier de données.</div>`),
  A('soutien', 'Débloquer un code de verrouillage oublié', 'code oublié verrou bloqué débloquer réinitialiser config.json dernier recours administrateur',
    `<p>Si le code du verrou est oublié <b>et</b> qu'aucune question de secours n'a été définie, il n'y a pas de moyen de le retrouver : le code n'est jamais conservé en clair. Voici le dernier recours, à faire par la personne qui gère l'application.</p>
     <ol><li><b>Ferme Galeria.</b></li>
     <li>Ouvre le fichier <code>config.json</code> dans <code>Documents\\Galeria</code> (avec le Bloc-notes).</li>
     <li>Repère le bloc <code>"securite": { … }</code> et efface-le en entier, virgule comprise.</li>
     <li>Enregistre le fichier et rouvre Galeria : elle s'ouvrira sans code.</li></ol>
     <div class="attention">Cette manœuvre <b>ne touche pas aux données</b> (ni œuvres, ni clients, ni ventes) — seulement aux réglages de sécurité. Dans le doute, copie <code>config.json</code> ailleurs avant de le modifier.</div>
     <div class="astuce">Pour ne plus jamais avoir à faire ça : définis une <b>question de secours</b> dans Réglages → Sécurité.</div>`),
];

// ── Nouveautés : un article par version, ENGENDRÉ à partir de VERSIONS ──
//
// Rien n'est recopié : la source reste `src/app/nouveautes.js`, celle qui
// alimente la fenêtre affichée après une mise à jour. Une nouvelle version
// apparaît donc ici toute seule, et ne peut pas se désynchroniser.
//
// Un article PAR VERSION plutôt qu'un seul article-liste : la recherche de
// l'aide trouve alors « exposition » ou « cartel » dans la version qui l'a
// apportée.
for (let i = 0; i < VERSIONS.length; i++) {
  const v = VERSIONS[i];
  // Pour rejouer la fenêtre de CETTE version seulement, on se présente comme
  // quelqu'un qui en était resté à la version précédente.
  const precedente = VERSIONS[i + 1] ? VERSIONS[i + 1].version : '0.0.0';
  const corps = v.diapos.map((d) => `<h4>${d.titre}</h4><p>${d.texte}</p>`).join('');
  ARTICLES.push(A(
    'nouveautes',
    `Version ${v.version}`,
    `nouveautés version ${v.version} mise à jour changements ${v.diapos.map((d) => d.titre).join(' ')}`,
    `<p style="margin-bottom:14px;">
       <button type="button" class="aide-btn-revoir" data-revoir="${precedente}" data-jusqua="${v.version}">Revoir en grand</button>
     </p>${corps}`
  ));
}

// ── Outils ──
const COURRIEL_SOUTIEN = 'belisledave@gmail.com';
const sansAccents = (s) => String(s || '').normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
const txtBrut = (html) => html.replace(/<[^>]+>/g, ' ');
const echapReg = (q) => q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let infosApp = { version: '', dataDir: '' };
let selId = ARTICLES[0].id;
let query = '';
let ouverts = new Set([ARTICLES[0].cat]);
let overlay, elListe, elArticle, elQ;

const svgChev = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>';

function score(a, q) {
  const t = sansAccents(a.titre), k = sansAccents(a.motscles), c = sansAccents(txtBrut(a.corps));
  if (t.includes(q)) return 3; if (k.includes(q)) return 2; if (c.includes(q)) return 1; return 0;
}
function resultats() {
  return ARTICLES.map((a) => ({ a, s: score(a, query) })).filter((x) => x.s > 0).sort((x, y) => y.s - x.s);
}
function itemNav(a) {
  const prob = a.cat === 'depannage' ? '<span class="pastille">⚠</span>' : '';
  return `<button class="aide-nav-item ${a.id === selId ? 'actif' : ''}" data-id="${a.id}">${prob}${a.titre}</button>`;
}

function rendreNav() {
  if (query) {
    const res = resultats();
    if (!res.length) { elListe.innerHTML = `<div class="aide-nav-vide">Aucune réponse. Essaie d'autres mots, ou écris au soutien.</div>`; return; }
    elListe.innerHTML = `<div class="aide-res-cat">${res.length} résultat${res.length > 1 ? 's' : ''}</div>` + res.map(({ a }) => itemNav(a)).join('');
  } else {
    let html = '';
    for (const [cat, lib] of CATS) {
      const items = ARTICLES.filter((a) => a.cat === cat);
      if (!items.length) continue;
      const open = ouverts.has(cat);
      html += `<div class="aide-cat ${open ? 'ouvert' : ''}" data-cat="${cat}">
        <button class="aide-cat-tete" data-cat="${cat}">${svgChev}<span>${lib}</span><span class="cnt">${items.length}</span></button>
        <div class="aide-cat-items">${items.map(itemNav).join('')}</div>
      </div>`;
    }
    elListe.innerHTML = html;
    elListe.querySelectorAll('.aide-cat-tete').forEach((b) => b.addEventListener('click', () => {
      const c = b.dataset.cat; if (ouverts.has(c)) ouverts.delete(c); else ouverts.add(c); rendreNav();
    }));
  }
  elListe.querySelectorAll('.aide-nav-item').forEach((b) => b.addEventListener('click', () => {
    selId = b.dataset.id;
    const a = ARTICLES.find((x) => x.id === selId); if (a) ouverts.add(a.cat);
    rendre();
  }));
}

function surligner(html, q) {
  if (!q) return html;
  const re = new RegExp('(' + echapReg(q) + ')', 'ig');
  return html.replace(/>([^<]+)</g, (m, t) => '>' + t.replace(re, '<mark>$1</mark>') + '<');
}

function rendreArticle() {
  const a = ARTICLES.find((x) => x.id === selId) || ARTICLES[0];
  const corps = query ? surligner(a.corps, query) : a.corps;
  elArticle.innerHTML = `
    <span class="aide-art-cat">${CAT_LIB[a.cat]}</span>
    <h3 class="aide-art-titre">${a.titre}</h3>
    <div class="aide-art-corps">${corps}</div>`;
  // Liens « voir aussi » → ouvrent l'article cible
  elArticle.querySelectorAll('[data-go]').forEach((lien) => lien.addEventListener('click', (e) => {
    e.preventDefault();
    const cible = ARTICLES.find((x) => x.titre === lien.dataset.go);
    if (cible) { selId = cible.id; ouverts.add(cible.cat); query = ''; elQ.value = ''; rendre(); }
  }));
  // Article Soutien : version + liens dynamiques
  const elVersion = elArticle.querySelector('[data-version]');
  if (elVersion) elVersion.textContent = infosApp.version || '—';
  const elMail = elArticle.querySelector('[data-mail]');
  if (elMail) elMail.addEventListener('click', (e) => { e.preventDefault(); window.api.ouvrirUrl('mailto:' + COURRIEL_SOUTIEN); });
  const elDossier = elArticle.querySelector('[data-dossier]');
  if (elDossier) elDossier.addEventListener('click', (e) => { e.preventDefault(); if (infosApp.dataDir) window.api.ouvrirDossier(infosApp.dataDir); });
  const elSignaler = elArticle.querySelector('[data-signaler]');
  if (elSignaler) elSignaler.addEventListener('click', ouvrirSignalement);
  // « Revoir en grand » : rejoue la fenêtre de nouveautés de cette version,
  // exactement comme elle est apparue après la mise à jour. On ferme l'aide
  // d'abord, sinon les deux fenêtres se superposeraient.
  const elRevoir = elArticle.querySelector('[data-revoir]');
  if (elRevoir) {
    elRevoir.addEventListener('click', () => {
      const depuis = elRevoir.dataset.revoir;
      const jusqua = elRevoir.dataset.jusqua;
      ouvrir(false);
      lancerNouveautes(depuis, { jusqua });
    });
  }
  elArticle.scrollTop = 0;
}

// ── Signaler un problème ───────────────────────────────────────────────────
// Le rapport est CONSTRUIT ici, MONTRÉ, puis remis à Outlook. Galeria n'envoie
// rien elle-même : l'envoi reste un geste de l'utilisateur, ce qui vaut à la
// fois consentement et vérification.
//
// Contrainte technique : un lien `mailto:` passe par la ligne de commande de
// Windows, qui a une longueur limite. Au-delà, Outlook s'ouvre vide ou pas du
// tout. On plafonne donc le corps du message, et l'utilisateur garde le texte
// entier dans le presse-papier.
// ⚠ La limite porte sur l'ADRESSE ENCODÉE, pas sur le texte.
// Erreur commise et corrigée le 2026-09-06 : je plafonnais le texte brut à
// 1800 caractères. Le premier vrai signalement des parents en faisait 1713 —
// donc non tronqué — mais 2450 une fois encodé, au-dessus de la limite de
// Windows. Le lien échouait en SILENCE et le courriel ne s'ouvrait pas.
// L'encodage multiplie la longueur par ~1,4 sur du français (accents en
// %C3%A9, sauts de ligne en %0A) : on ne peut donc pas la deviner, il faut la
// mesurer sur l'URL finale.
const TAILLE_MAX_URL = 1900;

// Construit l'adresse mailto en RÉDUISANT le corps jusqu'à ce que l'URL tienne.
function construireMailto(objet, corps) {
  const base = `mailto:${COURRIEL_SOUTIEN}?subject=${encodeURIComponent(objet)}&body=`;
  const suffixe = '\n\n[…] Message raccourci. Le texte complet est dans le presse-papier : collez-le ici (Ctrl+V).';
  let url = base + encodeURIComponent(corps);
  if (url.length <= TAILLE_MAX_URL) return { url, tronque: false };

  // On coupe par dichotomie plutôt qu'en devinant un ratio : l'encodage
  // dépend du texte, et une phrase pleine d'accents coûte plus qu'une autre.
  let bas = 0;
  let haut = corps.length;
  while (bas < haut) {
    const milieu = Math.ceil((bas + haut) / 2);
    const essai = base + encodeURIComponent(corps.slice(0, milieu) + suffixe);
    if (essai.length <= TAILLE_MAX_URL) bas = milieu; else haut = milieu - 1;
  }
  return { url: base + encodeURIComponent(corps.slice(0, bas) + suffixe), tronque: true };
}

// Nom de section en FRANÇAIS pour chaque page. Le signalement disait jusqu'ici
// « artiste-fiche (n° 17) » : un nom de route, écrit pour le code, illisible
// dans un courriel (Dave, 2026-09-08).
const PAGES_LISIBLES = {
  accueil: 'Accueil',
  'artistes-liste': 'Liste des artistes',
  'artiste-fiche': 'Fiche artiste',
  'oeuvres-liste': 'Liste des œuvres',
  'oeuvre-fiche': 'Fiche d’œuvre',
  'expositions-liste': 'Liste des expositions',
  'exposition-fiche': 'Fiche d’exposition',
  'clients-liste': 'Liste des clients',
  'client-fiche': 'Fiche client',
  'ventes-liste': 'Liste des ventes',
  'vente-fiche': 'Fiche de vente',
  suivi: 'Suivi',
  documents: 'Documents',
  rapport: 'Rapport',
  reglages: 'Réglages',
  'profil-galerie': 'Réglages — profil de la galerie',
  outils: 'Outils',
  'web-sync': 'Site web — Œuvres',
  'web-sync-artistes': 'Site web — Artistes',
};

// La page telle qu'un humain la nommerait, en y joignant le TITRE RÉELLEMENT
// AFFICHÉ à l'écran : « Fiche artiste — Pam Comeau » vaut mieux que
// « artiste-fiche (n° 17) », et dit exactement ce que la personne regardait.
// Le titre est lu dans le document plutôt que rechargé de la base : c'est ce
// qu'elle avait sous les yeux, et ça n'ajoute aucun aller-retour.
function pageLisible(route) {
  if (!route) return '(page inconnue)';
  const section = PAGES_LISIBLES[route.nom] || route.nom;
  let titre = '';
  try {
    const el = document.querySelector(
      '#contenu .hero-artiste-nom, #contenu .entete-page-titre, #contenu h1, #contenu h2');
    titre = el ? el.textContent.trim().replace(/\s+/g, ' ').slice(0, 60) : '';
  } catch { /* le nom de section suffit */ }
  // Un titre déjà contenu dans le nom de section n'apporte rien : la page des
  // œuvres s'intitule « Œuvres » et donnerait « Liste des œuvres — Œuvres ».
  const plat = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (titre && !plat(section).includes(plat(titre))) return `${section} — ${titre}`;
  return route.id != null ? `${section} (n° ${route.id})` : section;
}

async function ouvrirSignalement() {
  const { routeCourante } = await import('./router.js');
  const { confirmer, alerter, demanderTexte } = await import('./dialogue.js');

  const route = routeCourante();
  // `demanderTexte` offre un champ d'une ligne : on s'en tient à une phrase,
  // ce qui est de toute façon ce qu'on obtient de quelqu'un qui signale un
  // problème en pleine journée de travail.
  const description = await demanderTexte({
    title: 'Signaler un problème',
    message: "En une phrase, qu'est-ce qui s'est passé ? Par exemple : « j'ai cliqué sur Produire la pochette et rien ne s'est passé ».",
    placeholder: 'Ce qui ne fonctionne pas…',
    okLabel: 'Continuer',
  });
  if (description == null) return; // annulé

  let texte = '';
  try {
    const r = await window.api.soutienRapport({
      description,
      contexte: {
        page: pageLisible(route),
        ecran: `${window.screen.width}×${window.screen.height}`,
      },
    });
    texte = r.texte;
  } catch (err) {
    await alerter({ type: 'error', title: 'Rapport impossible', message: String(err && err.message || err) });
    return;
  }

  const rep = await confirmer({
    type: 'question',
    title: 'Envoyer ce signalement ?',
    message: 'Voici exactement ce qui sera envoyé à Dave. Rien d\'autre ne partira.',
    detail: texte,
    buttons: ['Ouvrir le courriel', 'Enregistrer le fichier', 'Annuler'],
    defaultId: 0,
    cancelId: 2,
  });
  if (rep === 2 || rep == null) return;

  if (rep === 1) {
    try {
      const r = await window.api.soutienEnregistrerRapport(texte);
      if (!r?.cancelled) {
        await alerter({
          type: 'succes',
          title: 'Signalement enregistré',
          message: 'Le fichier est prêt. Joignez-le à un courriel pour Dave.',
          detail: r.chemin,
        });
      }
    } catch (err) {
      await alerter({ type: 'error', title: 'Enregistrement impossible', message: String(err && err.message || err) });
    }
    return;
  }

  // Outlook. Le texte entier va aussi dans le presse-papier : si le message
  // ressort raccourci, un simple collage le complète.
  // L'objet porte la page : dans une boîte de réception, il dit déjà de quoi
  // il s'agit avant même d'ouvrir le message.
  const objet = `Galeria ${infosApp.version || ''} — problème sur « ${pageLisible(route)} »`;
  try { await navigator.clipboard.writeText(texte); } catch { /* sans conséquence */ }

  // Les lignes « at ... » des traces d'appel sont retirées du COURRIEL : elles
  // occupent l'essentiel de la place et ne disent presque rien de plus que le
  // message d'erreur qui les précède. Elles restent dans le presse-papier et
  // dans le fichier enregistré.
  const allege = texte.split('\n').filter((l) => !/^\s+at\s/.test(l)).join('\n');
  const { url, tronque } = construireMailto(objet, allege);
  try {
    // `ouvrirUrl` ne renvoie pas d'erreur si aucun logiciel de courriel n'est
    // installé — Windows ouvre alors une fenêtre vide, ou rien. D'où le texte
    // systématiquement mis dans le presse-papier juste au-dessus : c'est le
    // filet, pas un extra.
    const r = await window.api.ouvrirUrl(url);
    if (r && r.ok === false) throw new Error(r.erreur || 'URL refusée');
    if (tronque) {
      await alerter({
        type: 'info',
        title: 'Message ouvert',
        message: 'Le message était long : il a été raccourci.',
        detail: 'Le texte complet est dans le presse-papier — collez-le dans le courriel avec Ctrl+V avant d\'envoyer.',
      });
    }
  } catch {
    await alerter({
      type: 'warning',
      title: "Le logiciel de courriel n'a pas répondu",
      message: 'Le texte du signalement est dans le presse-papier.',
      detail: `Collez-le dans un courriel à ${COURRIEL_SOUTIEN} (Ctrl+V).`,
    });
  }
}

function rendre() { rendreNav(); rendreArticle(); }

function ouvrir(o) {
  overlay.style.display = o ? 'flex' : 'none';
  if (o) setTimeout(() => elQ && elQ.focus(), 50);
}

function construirePanneau() {
  overlay = document.createElement('div');
  overlay.className = 'overlay-modale aide';
  overlay.id = 'aide-overlay';
  overlay.style.display = 'none';
  overlay.innerHTML = `
    <div class="aide-panneau" role="dialog" aria-label="Aide">
      <div class="aide-entete">
        <h2>Aide</h2>
        <button class="aide-fermer" id="aide-fermer" type="button" aria-label="Fermer">✕</button>
      </div>
      <div class="aide-corps">
        <div class="aide-nav">
          <div class="aide-nav-haut">
            <div class="aide-recherche">
              <svg class="loupe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>
              <input type="search" id="aide-q" placeholder="Rechercher de l'aide…" autocomplete="off">
            </div>
            <button class="aide-tuto-btn" id="aide-tuto" type="button">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Revoir le tutoriel
            </button>
          </div>
          <div class="aide-liste" id="aide-liste"></div>
          <div class="aide-nav-pied">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>
            <span>Besoin d'aide ? <a href="#" id="aide-pied-mail">${COURRIEL_SOUTIEN}</a></span>
          </div>
        </div>
        <div class="aide-article" id="aide-article"></div>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  elListe = overlay.querySelector('#aide-liste');
  elArticle = overlay.querySelector('#aide-article');
  elQ = overlay.querySelector('#aide-q');

  overlay.querySelector('#aide-fermer').addEventListener('click', () => ouvrir(false));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) ouvrir(false); });
  elQ.addEventListener('input', (e) => {
    query = sansAccents(e.target.value);
    const res = resultats();
    if (res.length && !res.some(({ a }) => a.id === selId)) selId = res[0].a.id;
    rendre();
  });
  overlay.querySelector('#aide-tuto').addEventListener('click', () => {
    ouvrir(false);        // ferme l'aide
    lancerTutoriel();     // puis relance la visite guidée
  });
  overlay.querySelector('#aide-pied-mail').addEventListener('click', (e) => {
    e.preventDefault(); window.api.ouvrirUrl('mailto:' + COURRIEL_SOUTIEN);
  });
}

export function initialiserAide() {
  // Bouton « ? » flottant, présent sur toutes les pages. Il ne mène plus
  // directement à l'aide : il déplie DEUX choix, parce que le signalement de
  // problème y était enterré parmi quarante articles et que personne ne va
  // chercher dans l'aide pour dire que l'aide ne sert à rien.
  //
  // Le « ? » est conservé : c'est ce que les parents ont appris à chercher.
  const fab = document.createElement('button');
  fab.className = 'aide-fab';
  fab.id = 'aide-fab';
  fab.type = 'button';
  fab.title = 'Aide et soutien';
  fab.setAttribute('aria-label', 'Aide et soutien');
  fab.setAttribute('aria-expanded', 'false');
  fab.textContent = '?';

  const pile = document.createElement('div');
  pile.className = 'aide-pile';
  pile.id = 'aide-pile';
  pile.hidden = true;
  pile.innerHTML = `
    <button type="button" class="aide-pile-btn" data-action="signaler">
      <span class="aide-pile-ic ic-pb">!</span>Signaler un problème
    </button>
    <button type="button" class="aide-pile-btn" data-action="aide">
      <span class="aide-pile-ic ic-aide">?</span>Consulter l'aide
    </button>`;

  document.body.appendChild(pile);
  document.body.appendChild(fab);

  construirePanneau();
  rendre();

  // Récupère version + dossier de données (pour l'article Soutien).
  window.api.appInfos().then((i) => { if (i) { infosApp = i; if (overlay.style.display !== 'none') rendreArticle(); } }).catch(() => {});

  const deplier = (ouvert) => {
    pile.hidden = !ouvert;
    fab.classList.toggle('ouvert', ouvert);
    fab.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    // La croix dit comment refermer ; le « ? » seul laisserait croire qu'un
    // second clic ouvrirait autre chose.
    fab.textContent = ouvert ? '✕' : '?';
  };

  fab.addEventListener('click', (e) => {
    e.stopPropagation();
    deplier(pile.hidden);
  });

  pile.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    deplier(false);
    if (btn.dataset.action === 'aide') ouvrir(true);
    else ouvrirSignalement();
  });

  // Un clic ailleurs referme, comme les autres menus de Galeria.
  document.addEventListener('click', () => { if (!pile.hidden) deplier(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (overlay.style.display !== 'none') { ouvrir(false); return; }
    if (!pile.hidden) deplier(false);
  });
}
