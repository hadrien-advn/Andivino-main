// Gabarit des fiches produits (/vins/<domaine>/<cuvée>), rendu par le serveur depuis data/wines.js.
// Une seule mise en page pour toutes les cuvées : modifier ce fichier modifie toutes les fiches.
const { WINES, DOMAINES, STATUTS, SITE, wineUrl, cepagesTexte, prixTexte } = require('../data/wines');
const { COFFRET, coffretOuvert } = require('../data/coffret');
const { packshot } = require('./merchant-feed');
const { SHIPPING_SERVICE_ID } = require('./shipping-offers');
// Variantes -800 / -1200 d'une photo (si présentes dans assets/images) : le téléphone charge la petite.
const fsImages = require('fs');
const pathImages = require('path');
function srcset(src, largeur) {
  const m = /^(.*)\.webp$/.exec(src);
  if (!m) return '';
  const tailles = [800, 1200].filter((w) => fsImages.existsSync(pathImages.join(__dirname, '..', `${m[1]}-${w}.webp`)));
  if (!tailles.length) return '';
  return ` srcset="${tailles.map((w) => `${m[1]}-${w}.webp ${w}w`).join(', ')}, ${src} ${largeur}w" sizes="(max-width: 860px) 100vw, 33vw"`;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Espaces insécables avant « % », « € », « : » dans les textes simples (déjà échappés).
const fine = (s) => esc(s).replace(/ (%|€|:|;|\?|!)/g, '&nbsp;$1');
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const moisArrivee = (iso) => { const [y, m] = iso.split('-').map(Number); return `${MOIS[m - 1]} ${y}`; };
const prixSchema = (cents) => (cents / 100).toFixed(2);
// Feuille de papier froissé (visuels de la page dégustation) propre à chaque cuvée : la même sur la page
// domaine et sur la fiche, et deux cuvées voisines dans data/wines.js n'ont jamais la même.
const PAPIERS = ['feuille-1.webp', 'feuille-2.webp', 'feuille-3.webp', 'feuille-4.webp'];
// --papier-s : la même feuille en 400 px, pour les étagères sur téléphone (feuille de 170 à 250 px).
const papier = (w) => {
  const f = PAPIERS[Math.max(0, WINES.indexOf(w)) % PAPIERS.length];
  return `--papier:url('/assets/images/papier/${f}');--papier-s:url('/assets/images/papier/${f.replace('.webp', '-400.webp')}')`;
};

function statutDe(w) {
  const s = STATUTS[w.statut];
  const label = w.statut === 'precommande' ? `Précommande · arrivée prévue en ${moisArrivee(w.arrivee)}`
    : w.statut === 'a-venir' ? (w.arrivee ? `Arrivée prévue en ${moisArrivee(w.arrivee)}` : s.label) : s.label;
  return { ...s, label };
}

function jsonLd(w, d) {
  const url = SITE + wineUrl(w);
  const s = statutDe(w);
  const offer = {
    '@type': 'Offer',
    url,
    priceCurrency: 'EUR',
    price: prixSchema(w.prix),
    availability: s.schema,
    itemCondition: 'https://schema.org/NewCondition',
    seller: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Andivino', url: `${SITE}/` },
    // Grille relais et seuil de gratuité : politique de l'organisation (lib/shipping-offers.js), référencée par son @id.
    shippingDetails: { '@type': 'OfferShippingDetails', hasShippingService: { '@id': SHIPPING_SERVICE_ID } },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'FR',
      returnPolicyCountry: 'FR',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 14,
      returnMethod: 'https://schema.org/ReturnByMail',
      returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      merchantReturnLink: `${SITE}/legal/cgv`
    }
  };
  if (w.statut === 'precommande') offer.availabilityStarts = `${w.arrivee}T00:00:00+01:00`;
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: w.nomComplet,
    sku: w.id,
    description: w.descriptionSchema,
    // Packshot carré sur fond blanc d'abord : c'est l'image que Google Shopping préfère.
    image: [packshot(w), w.og, (w.zoom || w.image) && (w.zoom || w.image).src].filter(Boolean).map((src) => SITE + src).filter((x, i, a) => a.indexOf(x) === i),
    brand: { '@type': 'Brand', name: d.nom },
    manufacturer: {
      '@type': 'Organization',
      '@id': d.schemaId,
      name: d.nom,
      address: { '@type': 'PostalAddress', addressLocality: d.appellation, addressRegion: d.region, addressCountry: d.pays }
    },
    countryOfOrigin: { '@type': 'Country', name: 'Argentine' },
    category: `Vin ${w.couleur.toLowerCase()} argentin`,
    additionalProperty: (w.proprietes || []).map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    offers: offer
  };
  if (w.scores && w.scores.length) product.award = w.scores.map((x) => `${x.source} ${x.note}/100`);
  const crumbs = [
    { name: 'Accueil', item: `${SITE}/` },
    { name: 'Les vins', item: `${SITE}/vins-argentins` },
    ...(d.page ? [{ name: d.nom, item: SITE + d.page }] : []),
    { name: w.nomComplet, item: url }
  ];
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item }))
  };
  // La page qui porte le produit, avec sa date de mise à jour (Product n'a pas de dateModified).
  const page = {
    '@context': 'https://schema.org',
    '@type': 'ItemPage',
    '@id': `${url}#webpage`,
    url,
    name: w.seo.title,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': `${SITE}/#website` },
    // Cuvée annoncée sans prix : pas de Product (Google le compterait comme élément produit invalide,
    // faute d'offre), seulement la page qui en parle. Le Product revient dès que le prix est saisi.
    ...(w.prix != null ? { mainEntity: { '@id': `${url}#product` } } : { about: { '@type': 'Thing', name: w.nomComplet, description: w.descriptionSchema } }),
    ...(w.maj ? { dateModified: w.maj } : {})
  };
  // « </ » ne doit jamais apparaître dans un <script>.
  const out = (o) => JSON.stringify(o, null, 2).replace(/<\//g, '<\\/');
  return [...(w.prix != null ? [product] : []), page, breadcrumb].map((o) => `<script type="application/ld+json">\n${out(o)}\n</script>`).join('\n');
}

function buyBlock(w, s) {
  if (w.statut === 'a-venir') {
    return `<p class="pdp-out">${w.arrivee ? `Cette cuvée arrive en France en ${moisArrivee(w.arrivee)}.` : 'Cette cuvée arrive bientôt en France.'} Elle n'est pas encore en vente&nbsp;: elle le sera à son arrivée.</p>
      <a href="/newsletter" class="pdp-cta pdp-cta--alt">Être prévenu de sa mise en vente</a>`;
  }
  if (!s.achetable) {
    return `<p class="pdp-out">Cette cuvée est épuisée pour le moment.</p>
      <a href="/newsletter" class="pdp-cta pdp-cta--alt">Être prévenu de son retour</a>`;
  }
  return `<form class="pdp-form" id="pdp-form" action="/commande" method="get">
        <input type="hidden" name="ajout" value="${esc(w.id)}">
        <div class="pdp-qty">
          <button type="button" class="pdp-qty-btn" data-qty-step="-1" aria-label="Une bouteille de moins">−</button>
          <input type="number" name="qte" id="pdp-qte" value="1" min="1" max="36" inputmode="numeric" aria-label="Nombre de bouteilles">
          <button type="button" class="pdp-qty-btn" data-qty-step="1" aria-label="Une bouteille de plus">+</button>
        </div>
        <button type="submit" class="pdp-cta" id="pdp-cta">${esc(s.cta === 'Commander' ? 'Ajouter au panier' : s.cta)}</button>
      </form>`;
}

function card(w, avecDomaine) {
  const d = DOMAINES[w.domaine];
  const s = statutDe(w);
  return `<div class="pdp-card">
      ${w.image ? `<div class="pdp-card-visual" style="${papier(w)}"><img src="${esc(w.image.src)}" width="${w.image.width}" height="${w.image.height}" alt="" loading="lazy"></div>` : (d.logo ? `<img class="pdp-card-logo" src="${esc(d.logo.src)}" width="${d.logo.width}" height="${d.logo.height}" alt="" loading="lazy">` : '')}
      ${avecDomaine ? `<p class="pdp-card-dom">${esc(d.nom)}</p>` : ''}
      <h3 class="pdp-card-name"><a href="${wineUrl(w)}">${esc(w.nomComplet)}</a></h3>
      <p class="pdp-card-cep">${fine(cepagesTexte(w))}</p>
      <p class="pdp-card-price">${fine(prixTexte(w.prix))}${w.statut !== 'en-stock' ? ` <span>${esc(s.label)}</span>` : ''}</p>
    </div>`;
}

const NAV = `<nav>
  <a href="/" class="nl">
    <img src="/assets/images/logo-ecusson.webp" alt="Andivino" width="116" height="150" class="nav-logo-img"><img src="/assets/images/logotype-andivino.webp" alt="" width="530" height="80" class="nav-text-img">
  </a>
  <ul class="nlinks">
    <li><a href="/vins-argentins">Les vins</a></li>
    <li><a href="/chroniques">Chroniques</a></li>
  </ul>
  <a href="/vins-argentins" class="back-link">← Les vins</a>
</nav>`;

function footer() {
  // Un lien par domaine (et non par cuvée) : la colonne reste courte quel que soit le nombre de vins.
  const vins = Object.values(DOMAINES).filter((d) => d.page).map((d) => `<a href="${d.page}">${esc(d.nom)}</a>`).join('');
  return `<footer>
  <div class="ft-in">
    <div class="ft-br">
      <div class="ft-brand-row">
        <img src="/assets/images/logo-ecusson.webp" alt="Andivino" width="116" height="150" class="ft-logo-mark">
        <img src="/assets/images/logotype-andivino.webp" alt="" width="530" height="80" class="ft-logo-text">
      </div>
      <p>Importateur de vins argentins de Mendoza et de Patagonie, en exclusivité en France : Bodega Poesía, Carmelo Patti, Gualtallary Wines et Humberto Canale.</p>
    </div>
    <div class="ft-col"><h4>Navigation</h4><a href="/#philosophie">Notre histoire</a><a href="/vins-argentins">Les vins</a><a href="/degustation">Dégustations</a><a href="/chroniques">Chroniques</a></div>
    <div class="ft-col"><h4>Commander</h4>${vins}<a href="/vins-argentins">Particuliers (B2C)</a><a href="/vin-argentin-paris">Livraison à Paris</a><a href="/professionnels">Professionnels (B2B)</a><a href="/legal/cgv">Livraison &amp; CGV</a></div>
    <div class="ft-col"><h4>Contact</h4><a href="mailto:contact@andivino.fr">contact@andivino.fr</a><a href="/newsletter">Newsletter</a><p class="ft-note">L'abus d'alcool est dangereux pour la santé. À consommer avec modération.</p></div>
  </div>
  <div class="ft-btm">
    <p>© 2026 Andivino — Tous droits réservés</p>
    <div class="ft-links"><a href="/legal/mentions-legales">Mentions légales</a><a href="/legal/cgv">CGV</a></div>
  </div>
</footer>`;
}

function renderProductPage(w) {
  const d = DOMAINES[w.domaine];
  const s = statutDe(w);
  const url = SITE + wineUrl(w);
  const lieu = `${d.appellation}, ${d.region}`;
  const sub = [`Vin ${w.couleur.toLowerCase()}`, cepagesTexte(w), w.format].filter(Boolean).join(' · ');
  const statusClass = { 'en-stock': 'ok', 'bientot-epuise': 'low', rupture: 'low', precommande: 'pre', 'a-venir': 'pre', epuise: 'out' }[w.statut];
  const degust = (txt) => txt
    .replace('{degustation:e}', (d.degustationHtml || '').replace(/^servi /, 'servie '))
    .replace('{degustation}', d.degustationHtml || '');
  const autres = WINES.filter((x) => x.domaine === w.domaine && x.id !== w.id);
  const related = autres.length ? autres : WINES.filter((x) => x.id !== w.id);
  const crumbDomaine = d.page ? `<a href="${d.page}">${esc(d.nom)}</a>` : esc(d.nom);
  const preorderNote = w.statut === 'precommande'
    ? `<li><strong>Précommande</strong> Vos bouteilles vous sont remises dès leur arrivée en France, prévue en ${moisArrivee(w.arrivee)}.</li>`
    : w.statut === 'rupture'
      ? `<li><strong>Livré après Noël</strong> Cette cuvée est en rupture de stock. Vous pouvez la commander dès maintenant&nbsp;: elle vous sera livrée après Noël.</li>`
      : '';

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(w.seo.title)}</title>
<meta name="description" content="${esc(w.seo.description)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="${url}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="Andivino">
<meta property="og:title" content="${esc(w.seo.ogTitle || w.seo.title)}">
<meta property="og:description" content="${esc(w.seo.ogDescription || w.seo.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${esc(w.og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon-32.png">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/images/favicon-64.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/images/favicon-180.png">
<link rel="preload" href="/assets/fonts/dm-sans-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/fonts.css">
<link rel="stylesheet" href="/assets/css/chronicles.css">
<link rel="stylesheet" href="/assets/css/product.css">
<link rel="stylesheet" href="/assets/css/footer.css">
<link rel="stylesheet" href="/assets/css/legal-banners.css">
${jsonLd(w, d)}
</head>
<body class="pdp-page">
${NAV}

<main id="contenu">
<div class="breadcrumb pdp-crumb"><a href="/">Accueil</a> / <a href="/vins-argentins">Les vins</a> / ${crumbDomaine} / ${esc(w.nomComplet)}</div>

<article class="pdp">
  <section class="pdp-top" aria-labelledby="pdp-titre">
    ${w.image ? `<div class="pdp-media">
      <div class="pdp-visual" style="${papier(w)}" data-zoom="${esc((w.zoom || w.image).src)}"><img src="${esc(w.image.src)}" width="${w.image.width}" height="${w.image.height}" fetchpriority="high" alt="${esc(w.image.alt)}" draggable="false"><span class="pdp-lens" aria-hidden="true"></span></div>
      <p class="pdp-zoom-hint" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><span class="pdp-zoom-hint-m">Maintenez le doigt pour zoomer</span><span class="pdp-zoom-hint-d">Survolez la bouteille pour lire l'étiquette</span></p>
    </div>` : `<figure class="pdp-media pdp-media--domaine">
      <img src="${esc((d.image || d.logo).src)}" width="${(d.image || d.logo).width}" height="${(d.image || d.logo).height}" fetchpriority="high" alt="${esc((d.image || d.logo).alt)}">
      <figcaption>Photo de la bouteille à venir</figcaption>
    </figure>`}
    <div class="pdp-buy">
      <p class="pdp-eyebrow">${d.page ? `<a href="${d.page}">${esc(d.nom)}</a>` : esc(d.nom)} · ${esc(lieu)}</p>
      <h1 class="pdp-title" id="pdp-titre">${esc(w.nomComplet)}</h1>
      <p class="pdp-sub">${fine(sub)}</p>
      <div class="pdp-price-row">
        ${w.prix != null ? `<p class="pdp-price">${fine(prixTexte(w.prix))} <span>TTC · ${esc(w.format || 'la bouteille')}</span></p>` : `<p class="pdp-price pdp-price--avenir">${esc(w.format || '75 cl')}</p>`}
        <p class="pdp-status pdp-status--${statusClass}">${esc(s.label)}</p>
      </div>
      ${buyBlock(w, s)}
      ${coffretOuvert() && COFFRET.offert === w.id ? `<p class="pdp-noel noel-promo"><span class="pdp-noel-t">Offert pour Noël</span> Le ${esc(w.nomComplet)} est offert dans notre coffret, avec une Poesía 2014 et une Cuvée Hélène 2016, jusqu'au 12&nbsp;décembre. <a href="${COFFRET.page}">Le coffret de Noël</a></p>` : ''}
      ${coffretOuvert() && COFFRET.achetes.includes(w.id) ? (() => { const autre = WINES.find((x) => x.id === COFFRET.achetes.find((id) => id !== w.id)); return `<p class="pdp-noel noel-promo"><span class="pdp-noel-t">Offert pour Noël</span> Avec ${autre.id === 'helene-2016' ? 'une Cuvée Hélène 2016' : 'une Poesía 2014'}, le Clos des Andes 2017 vous est offert, jusqu'au 12&nbsp;décembre. <a href="${COFFRET.page}">Le coffret de Noël</a></p>`; })() : ''}
${s.achetable ? `      <ul class="pdp-reassure">
        ${preorderNote}
        ${w.statut === 'rupture' ? `<li><strong>Livraison et retours</strong> Après Noël, dès le retour en stock&nbsp;: remise en main propre à <a href="/vin-argentin-paris">Paris et petite couronne</a>, ou expédition en point relais en France métropolitaine. Retour possible sous 14 jours après la remise (bouteilles non ouvertes).</li>` : w.statut === 'precommande' ? `<li><strong>Livraison et retours</strong> Remise en main propre à <a href="/vin-argentin-paris">Paris et petite couronne</a>, ou expédition en France métropolitaine, dès l'arrivée des bouteilles. Retour possible sous 14 jours après la remise (bouteilles non ouvertes).</li>` : `<li><strong>Livraison et retours</strong> <span data-delivery-note>Remise en main propre sous 7 jours à <a href="/vin-argentin-paris">Paris et petite couronne</a>. Retour possible sous 14 jours (bouteilles non ouvertes). Pas d'expédition ailleurs pour l'instant : <a href="mailto:contact@andivino.fr">écrivez-nous</a>.</span></li>`}
        <li><strong>Paiement sécurisé</strong> Par Stripe, confirmation immédiate par email. Vente réservée aux personnes majeures.</li>
      </ul>` : ''}
      <dl class="pdp-facts" aria-label="Fiche technique">
        ${w.fiche.map(([k, v, wide]) => `<div${wide ? ' class="wide"' : ''}><dt>${esc(k)}</dt><dd>${fine(v)}</dd></div>`).join('\n        ')}
      </dl>
      <div class="pdp-body art-body">
        <h2>Notes de dégustation</h2>
        <p>${w.notesHtml}</p>

    ${(w.serviceHtml || []).length ? `
        <h2>Service et accords</h2>
        ${w.serviceHtml.map((p) => `<p>${degust(p)}</p>`).join('\n    ')}
    ` : ''}${(w.terroirHtml || []).length ? `
        <h2>Le terroir et la parcelle</h2>
        ${w.terroirHtml.map((p) => `<p>${p}</p>`).join('\n    ')}
        ${(w.liens || []).length ? `<ul>\n      ${w.liens.map((l) => `<li><a href="${esc(l.href)}">${esc(l.texte)}</a></li>`).join('\n      ')}\n    </ul>` : ''}
    ` : ''}
      </div>
    </div>
  </section>


  <section class="pdp-related" aria-labelledby="pdp-related-t">
    <h2 id="pdp-related-t">${autres.length ? `Les autres cuvées ${/^Bodega /.test(d.nom) ? 'de la' : 'du domaine'} ${esc(d.nom)}` : 'Nos autres cuvées'}</h2>
    <div class="pdp-cards">
    ${related.map((x) => card(x, !autres.length)).join('\n    ')}
    </div>
    <p class="pdp-all"><a href="/vins-argentins">Voir toutes nos cuvées</a></p>
  </section>
</article>

${s.achetable ? `<div class="pdp-sticky" id="pdp-sticky" hidden>
  <div class="pdp-sticky-info"><span class="pdp-sticky-name">${esc(w.nomComplet)}</span><span class="pdp-sticky-price">${fine(prixTexte(w.prix))}</span></div>
  <button type="submit" form="pdp-form" class="pdp-cta">${esc(s.cta === 'Commander' ? 'Ajouter' : s.cta)}</button>
</div>` : ''}
</main>

${footer()}

<script src="/assets/js/degustations.js" defer></script>
<script src="/assets/js/product.js" defer></script>
<script src="/assets/js/nav-autohide.js" defer></script>
<script src="/assets/js/vendor/lenis.min.js" defer></script>
<script src="/assets/js/smooth-scroll.js" defer></script>
<script src="/assets/js/legal-banners.js" defer></script>
</body>
</html>
`;
}

// Données exposées au navigateur (panier, page commande, confirmation) : /assets/js/wines-data.js
function winesDataJs() {
  const data = WINES.map((w) => ({
    id: w.id,
    nom: w.nom,
    millesime: w.millesime,
    prix: w.prix == null ? null : w.prix / 100,
    reduction: 0,
    bodega: DOMAINES[w.domaine].nom,
    appellation: `${DOMAINES[w.domaine].appellation}, ${DOMAINES[w.domaine].region}`,
    cepages: cepagesTexte(w),
    description: w.resume || '',
    statut: w.statut,
    arrivee: w.statut === 'precommande' ? w.arrivee : null,
    achetable: STATUTS[w.statut].achetable,
    url: wineUrl(w),
    image: w.image ? w.image.src : null
  }));
  // Coffret de Noël (data/coffret.js) : le panier le traite comme une cuvée ; assets/js/coffret.js regroupe une
  // Poesía 2014 et une Cuvée Hélène 2016 en coffret et le défait si l'offre est close.
  data.push({
    id: COFFRET.id,
    nom: COFFRET.nom,
    millesime: '',
    prix: COFFRET.prix / 100,
    reduction: 0,
    bodega: 'Poesía 2014 · Cuvée Hélène 2016 · Clos des Andes 2017 offert',
    appellation: 'Luján de Cuyo, Mendoza',
    cepages: '',
    description: 'Une Poesía 2014 et une Cuvée Hélène 2016, le Clos des Andes 2017 offert.',
    statut: 'en-stock',
    arrivee: null,
    achetable: true,
    url: COFFRET.page,
    image: '/assets/images/coffret-noel-2026-carre.webp',
    bouteilles: COFFRET.bouteilles,
    coffret: { achetes: COFFRET.achetes, offert: COFFRET.offert, fin: COFFRET.fin }
  });
  return `// Généré par le serveur depuis data/wines.js.\nwindow.ANDIVINO_WINES = ${JSON.stringify(data).replace(/<\//g, '<\\/')};\n`;
}


// ── Pages domaine : /vins/<domaine> ──
function renderDomainPage(d) {
  const url = SITE + d.page;
  const vins = WINES.filter((w) => w.domaine === d.slug);
  const dejaEnLigne = new Set(vins.map((w) => w.nomComplet));
  const aVenir = (d.aVenir || []).filter((c) => !dejaEnLigne.has(`${c.nom} ${c.millesime}`));
  const autres = Object.values(DOMAINES).filter((x) => x.slug !== d.slug && x.page);
  const visuel = d.image || d.logo;
  const winery = {
    '@context': 'https://schema.org',
    '@type': 'Winery',
    '@id': d.schemaId,
    name: d.nom,
    url,
    description: d.seo.description,
    address: { '@type': 'PostalAddress', addressLocality: d.lieu.split(',')[0].trim(), addressRegion: d.region, addressCountry: d.pays },
    ...(visuel ? { image: SITE + visuel.src } : {}),
    ...(d.fondateur ? { founder: { '@type': 'Person', name: d.fondateur.nom, jobTitle: d.fondateur.role } } : {})
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Les vins', item: `${SITE}/vins-argentins` },
      { '@type': 'ListItem', position: 3, name: d.nom, item: url }
    ]
  };
  const page = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: d.seo.title,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': d.schemaId },
    ...(d.maj ? { dateModified: d.maj } : {})
  };
  const blocs = [winery, page, breadcrumb];
  if (vins.length) {
    blocs.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Vins de ${d.nom} importés par Andivino`,
      itemListElement: vins.map((w, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + wineUrl(w), name: w.nomComplet }))
    });
  }
  const ld = blocs.map((o) => `<script type="application/ld+json">\n${JSON.stringify(o, null, 2).replace(/<\//g, '<\\/')}\n</script>`).join('\n');
  // Le nom du domaine est déjà en titre : « Carmelo Patti Malbec » devient « Malbec ».
  const nomCourt = (w) => (w.nom.startsWith(d.nom + ' ') ? w.nom.slice(d.nom.length + 1) : w.nom);
  const bouteille = (w, i) => {
    const s = statutDe(w);
    const notes = (w.scores || []).map((x) => `<span>${x.note}&nbsp;pts ${esc(x.source)}</span>`).join(' · ');
    return `<li class="dm-item">
        <div class="dm-visual" style="${papier(w)}">${w.image ? `<img src="${esc(w.image.src)}" width="${w.image.width}" height="${w.image.height}" alt="${esc(w.image.alt)}" loading="${i < 3 ? 'eager' : 'lazy'}">` : ''}</div>
        <p class="dm-meta">${esc(w.couleur)} · garde ${fine(w.garde)}</p>
        <h3 class="dm-nm"><a href="${wineUrl(w)}">${esc(nomCourt(w))} <span>${w.millesime}</span></a></h3>
        <p class="dm-cep">${fine(cepagesTexte(w))}</p>
        <p class="dm-scores">${notes}</p>
        <p class="dm-px">${fine(prixTexte(w.prix))}${w.statut !== 'en-stock' ? `<span class="dm-flag dm-flag--${w.statut}">${esc(s.label)}</span>` : ''}</p>
      </li>`;
  };
  // Vignette d'un autre domaine : son logo, à défaut sa première bouteille.
  const vignette = (x) => {
    const b = WINES.find((w) => w.domaine === x.slug && w.image);
    const v = x.logo || (b && b.image);
    return v ? `<img class="${x.logo ? 'dm-v-logo' : 'dm-v-btl'}" src="${esc(v.src)}" width="${v.width}" height="${v.height}" alt="" loading="lazy">` : '<span></span>';
  };
  // La photo principale du domaine se pose en grand sous le titre ; la galerie du bas reprend les autres.
  const plaque = d.image || null;
  const photos = (plaque ? (d.galerie || []) : [d.image, ...(d.galerie || [])]).filter(Boolean);
  // Domaine dont les cuvées ne sont pas encore choisies : l'annonce passe après le récit, en bloc court.
  const enSelection = !vins.length && !aVenir.length && d.selection;
  const nbMots = ['', 'Un vin', 'Deux vins', 'Trois vins', 'Quatre vins', 'Cinq vins', 'Six vins'];
  const titreCave = vins.length && nbMots[vins.length] ? `${nbMots[vins.length]} <em>du domaine</em>` : 'Les vins <em>du domaine</em>';
  const fleche = '<svg class="dm-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(d.seo.title)}</title>
<meta name="description" content="${esc(d.seo.description)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Andivino">
<meta property="og:title" content="${esc(d.seo.title)}">
<meta property="og:description" content="${esc(d.seo.description)}">
<meta property="og:url" content="${url}">
${visuel ? `<meta property="og:image" content="${SITE}${esc(visuel.src)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/images/favicon-32.png">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/images/favicon-64.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/images/favicon-180.png">
<link rel="preload" href="/assets/fonts/dm-sans-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/cormorant-garamond-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/fonts.css">
<link rel="stylesheet" href="/assets/css/chronicles.css">
<link rel="stylesheet" href="/assets/css/footer.css">
<link rel="stylesheet" href="/assets/css/legal-banners.css">
<link rel="stylesheet" href="/assets/css/domaine.css">
${ld}
</head>
<body class="dom-page">
${NAV}

<main id="contenu" class="dm">
  <header class="dm-hero dm-wrap">
    <div class="breadcrumb dm-crumb"><a href="/">Accueil</a> / <a href="/vins-argentins">Les vins</a> / ${esc(d.nom)}</div>
    <div class="dm-hero-g">
      <div class="dm-id">
        <h1 class="dm-title">${esc(d.nom)}</h1>
        <p class="dm-lieu">${esc(d.lieu)}</p>
        ${d.accroche ? `<p class="dm-accroche">${esc(d.accroche)}</p>` : ''}
      </div>
      <p class="dm-lead">${d.leadHtml}</p>
    </div>
  </header>
${enSelection ? '' : `
  <section class="dm-cave dm-wrap" aria-labelledby="dm-cave-t">
    <h2 id="dm-cave-t" class="dm-h2">${titreCave}</h2>
    ${vins.length ? `<ul class="dm-shelf">
      ${vins.map(bouteille).join('\n      ')}
    </ul>` : ''}
    ${aVenir.length ? `<ul class="dm-avenir">
      ${aVenir.map((c) => `<li><span class="dm-avenir-nom">${esc(c.nom)} <span>${esc(c.millesime)}</span></span><span class="dm-avenir-cep">${fine(c.cepages)}</span><span class="dm-avenir-prix">${fine(prixTexte(c.prix))}</span></li>`).join('\n      ')}
    </ul>
    <p class="dm-note">Arrivée en France prévue en janvier 2027. Pour être prévenu de l'ouverture des commandes, <a href="/newsletter">inscrivez-vous à la newsletter</a>.</p>` : ''}
    ${vins.some((w) => COFFRET.composition.some((c) => c.id === w.id)) ? '<!--coffret:lien:dm-note-->' : ''}
    <p class="dm-all"><a href="/vins-argentins">Toutes nos cuvées ${fleche}</a></p>
  </section>
`}
  <!-- Les cuvées d'abord, juste sous le titre ; la grande photo du domaine vient ensuite, avant le récit. -->
${plaque ? `
  <figure class="dm-plaque dm-wrap"><div class="dm-plaque-in"><img${plaque.cadrage ? ` class="dm-pos-${esc(plaque.cadrage)}"` : ''} src="${esc(plaque.src)}"${srcset(plaque.src, plaque.width).replace('(max-width: 860px) 100vw, 33vw', '(max-width: 1260px) 100vw, 1160px')} width="${plaque.width}" height="${plaque.height}" alt="${esc(plaque.alt)}" loading="lazy" decoding="async"></div></figure>
` : ''}
  <section class="dm-recit" aria-label="Le domaine ${esc(d.nom)}">
    <div class="dm-recit-g dm-wrap">
      <div class="dm-texte art-body">
        ${(d.sections || []).map((sec) => `<h2>${esc(sec.titre)}</h2>\n        ${sec.html.map((p) => `<p>${p}</p>`).join('\n        ')}${sec.portrait ? `\n        <figure class="dm-portrait"><img src="${esc(sec.portrait.src)}"${srcset(sec.portrait.src, sec.portrait.width).replace('(max-width: 860px) 100vw, 33vw', '(max-width: 960px) 100vw, 640px')} width="${sec.portrait.width}" height="${sec.portrait.height}" alt="${esc(sec.portrait.alt)}" loading="lazy" decoding="async">${sec.portrait.legende ? `<figcaption>${esc(sec.portrait.legende)}</figcaption>` : ''}</figure>` : ''}${sec.carte ? `\n        <figure class="dm-carte"><img src="${esc(sec.carte.src)}" width="${sec.carte.width}" height="${sec.carte.height}" alt="${esc(sec.carte.alt)}" loading="lazy" decoding="async">${sec.carte.legende ? `<figcaption>${esc(sec.carte.legende)}</figcaption>` : ''}</figure>` : ''}`).join('\n\n        ')}
      </div>
      <aside class="dm-fiche" aria-labelledby="dm-fiche-t">
        ${d.logo ? `<img class="dm-seal" src="${esc(d.logo.src)}" width="${d.logo.width}" height="${d.logo.height}" alt="${esc(d.logo.alt)}" loading="lazy">` : ''}
        <div class="dm-sheet${d.logo ? ' dm-sheet--seal' : ''}">
          <h2 id="dm-fiche-t">Le domaine <em>en bref</em></h2>
          <dl>
            ${(d.faits || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${fine(v)}</dd></div>`).join('\n            ')}
          </dl>
        </div>
      </aside>
    </div>
  </section>
${enSelection ? `
  <section class="dm-cave dm-cave--sel dm-wrap" aria-labelledby="dm-cave-t">
    <h2 id="dm-cave-t" class="dm-h2">Les vins <em>à venir</em></h2>
    <p class="dm-sel">Nous choisissons en ce moment les cuvées que nous importerons en France. Pour être prévenu de leur arrivée, <a href="/newsletter">inscrivez-vous à la newsletter</a>.</p>
  </section>
` : ''}${photos.length ? `
  <section class="dm-photos dm-wrap dm-photos--${Math.min(photos.length, 3)}" aria-label="Le domaine en images">
    ${photos.slice(0, 3).map((g, i) => `<figure><img${g.cadrage ? ` class="dm-pos-${esc(g.cadrage)}"` : ''} src="${esc(g.src)}"${srcset(g.src, g.width)} width="${g.width}" height="${g.height}" alt="${esc(g.alt)}" loading="lazy"></figure>`).join('\n    ')}
  </section>
` : ''}${autres.length ? `
  <section class="dm-autres dm-wrap" aria-labelledby="dm-autres-t">
    <h2 id="dm-autres-t" class="dm-h2">Nos autres <em>domaines</em></h2>
    <ul data-n="${Math.min(autres.length, 3)}">
      ${autres.map((x) => `<li><a href="${x.page}">${vignette(x)}<span class="dm-autres-txt"><span class="dm-autres-nom">${esc(x.nom)}</span><span class="dm-autres-lieu">${esc(x.lieu)}</span></span>${fleche}</a></li>`).join('\n      ')}
    </ul>
  </section>
` : ''}</main>

${footer()}

<script src="/assets/js/degustations.js" defer></script>
<script src="/assets/js/nav-autohide.js" defer></script>
<script src="/assets/js/vendor/lenis.min.js" defer></script>
<script src="/assets/js/smooth-scroll.js" defer></script>
<script src="/assets/js/legal-banners.js" defer></script>
</body>
</html>
`;
}

module.exports = { renderProductPage, renderDomainPage, winesDataJs, papier };
