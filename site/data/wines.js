// Source unique des cuvées : fiches produits (/vins/<domaine>/<cuvée>), prix serveur (data/catalog.js),
// panier et page commande (/assets/js/wines-data.js), sitemap et liens « Du même domaine ».
//
// Ajouter une cuvée = ajouter une entrée dans WINES (et son domaine dans DOMAINES s'il est nouveau),
// déposer la photo de bouteille dans assets/images/, puis redémarrer le serveur.
//
// Champs « html » : HTML de confiance écrit par nous (liens, &nbsp;), inséré tel quel dans la page.
// Tous les autres textes sont échappés au rendu.
//
// statut : 'en-stock' | 'bientot-epuise' | 'rupture' (commandable, livré plus tard, arrivee 'AAAA-MM-JJ' estimée) | 'precommande' (avec arrivee 'AAAA-MM-JJ') | 'epuise'

const { DOMAINES } = require('./domaines');

const LIENS_MALBEC = [
  { href: '/chroniques/malbec-argentin-histoire-terroirs', texte: "Le Malbec argentin : histoire et terroirs d'un cépage venu de Cahors" },
  { href: '/chroniques/accords-mets-vins-malbec-argentin', texte: 'Accords mets-vins avec un Malbec argentin' },
  { href: '/chroniques/malbec-argentin-garde-vieillissement', texte: 'Le Malbec argentin se garde-t-il ? Garde et apogée' },
  { href: '/chroniques/malbec-cahors-ou-argentin', texte: 'Malbec de Cahors ou argentin : un cépage, deux vins' }
];

const WINES = [
  {
    id: 'poesia-2014',
    slug: 'poesia-2014',
    domaine: 'bodega-poesia',
    nom: 'Poesía',
    millesime: 2014,
    nomComplet: 'Poesía 2014',
    nomStripe: 'Poesia 2014',
    prix: 4500,
    statut: 'bientot-epuise',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Malbec', part: 60 }, { nom: 'Cabernet Sauvignon', part: 40 }],
    vendanges: 'Manuelles',
    elevage: '24 mois',
    garde: '25 ans',
    scores: [
      { note: 94, source: 'Wine Advocate' },
      { note: 94, source: 'James Suckling' }
    ],
    image: { src: '/assets/images/bout-poesia.webp', width: 221, height: 900, alt: 'Bouteille de Poesía 2014, vin argentin de Mendoza' },
    og: '/assets/images/og/poesia-2014.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Poesía 2014 — Vin argentin de Mendoza | 94 pts | Andivino',
      description: 'Poesía 2014, assemblage Malbec-Cabernet Sauvignon de la Bodega Poesía à Luján de Cuyo. 94 pts Wine Advocate et 94 James Suckling. Commandez en ligne.',
      ogTitle: 'Poesía 2014 — Vin argentin de Mendoza | Andivino',
      ogDescription: 'Assemblage Malbec-Cabernet Sauvignon de la Bodega Poesía, Luján de Cuyo. 94 pts Wine Advocate.'
    },
    // Texte court du panier et de la page commande.
    resume: "Poesía s'exprime avec distinction et profondeur à travers une robe rouge rubis intense.",
    // Description du balisage Product.
    descriptionSchema: "Poesía s'exprime avec distinction et profondeur à travers une robe rouge rubis intense. Assemblage 60% Malbec — 40% Cabernet Sauvignon, Luján de Cuyo, Mendoza.",
    proprietes: [
      ['Cépages', '60 % Malbec, 40 % Cabernet Sauvignon'],
      ['Vendanges', 'Manuelles'],
      ['Vignes', 'Plantées en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux'],
      ['Altitude', '900 m'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Garde', '25 ans']
    ],
    leadHtml: "<strong>Poesía 2014</strong> est un vin rouge argentin de la Bodega Poesía, à Luján de Cuyo (Mendoza)&nbsp;: un assemblage de 60&nbsp;% Malbec et 40&nbsp;% Cabernet Sauvignon issu de vignes plantées en 1935 en franc de pied et vendangées à la main. Élevé 24 mois en fût de chêne, il se garde 25 ans. Il est noté 94 points par Wine Advocate et 94 par James Suckling. 45&nbsp;€ la bouteille.",
    notesHtml: "Robe rouge rubis intense. Au nez, la framboise, la cerise noire et la mûre se mêlent au pain grillé, au moka et au cèdre, avec des touches minérales, épicées et florales. La bouche, soyeuse et fraîche, s'étire sur des tanins fins jusqu'à une finale longue, nette et raffinée.",
    fiche: [
      ['Origine', 'Bodega Poesía, Luján de Cuyo – Mendoza, Argentine', true],
      ['Cépages', '60 % Malbec, 40 % Cabernet Sauvignon'],
      ['Vendanges', 'Manuelles'],
      ['Superficie', '13 ha plantés en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux'],
      ['Cuves de fermentation', 'Inox et fûts de chêne'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Garde', '25 ans']
    ],
    serviceHtml: [
      "Servez-le entre 16 et 17&nbsp;°C, jamais trop chaud&nbsp;: la chaleur ferait ressortir l'alcool et écraserait le fruit. Élevé 24 mois en fût de chêne, il gagne à passer une bonne heure en carafe.",
      "Nous le conseillons avec des plats de caractère&nbsp;: un gibier, une viande longuement mijotée, puis un fromage affiné (Comté de 24 mois, vieux Manchego) ou un carré de chocolat noir à 70&nbsp;% pour finir. D'autres idées dans nos <a href=\"/chroniques/accords-mets-vins-malbec-argentin\">accords mets-vins avec un Malbec argentin</a>.",
      'Pour le goûter avant de commander, il est {degustation}.'
    ],
    terroirHtml: [
      "Les raisins viennent de vignes plantées en 1935 en franc de pied, jamais greffées, sur le sol sablo-argileux de Luján de Cuyo, à 900 mètres d'altitude. Pour aller plus loin&nbsp;:"
    ],
    liens: LIENS_MALBEC
  },
  {
    id: 'helene-2016',
    slug: 'cuvee-helene-2016',
    domaine: 'bodega-poesia',
    nom: 'Poesía — Cuvée Hélène',
    millesime: 2016,
    nomComplet: 'Poesía — Cuvée Hélène 2016',
    nomStripe: 'Poesia - Cuvee Helene 2016',
    prix: 3600,
    // Plus une bouteille en stock le 7 décembre 2026 : toujours commandable, livrée après Noël.
    // arrivee : estimation, lue seulement par le flux Google Merchant (availability_date du « backorder »).
    statut: 'rupture',
    arrivee: '2026-12-28',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Malbec', part: 60 }, { nom: 'Cabernet Sauvignon', part: 40 }],
    vendanges: 'Manuelles',
    elevage: '18 à 24 mois',
    garde: '25 ans',
    scores: [
      { note: '92+', source: 'Wine Advocate' },
      { note: 91, source: 'James Suckling' }
    ],
    image: { src: '/assets/images/bout-helene-2016.webp', width: 234, height: 900, alt: 'Bouteille de la Cuvée Hélène 2016, vin argentin de Mendoza' },
    zoom: { src: '/assets/images/bout-helene-2016-hd.webp', width: 483, height: 1856 },
    og: '/assets/images/og/cuvee-helene-2016.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Poesía — Cuvée Hélène 2016, vin de Mendoza | Andivino',
      description: "Cuvée Hélène 2016 de la Bodega Poesía : Malbec et Cabernet Sauvignon d'une parcelle plantée en 1935 à Luján de Cuyo, élevés 18 à 24 mois en fût de chêne.",
      ogTitle: 'Poesía — Cuvée Hélène 2016, vin de Mendoza | Andivino',
      ogDescription: 'Assemblage Malbec-Cabernet Sauvignon de la Bodega Poesía, Luján de Cuyo, Mendoza.'
    },
    resume: "D'une robe rouge sombre et brillante, le vin offre un nez subtil et complexe de framboise noire, moka et espresso.",
    descriptionSchema: "D'une robe rouge sombre et brillante, un nez subtil et complexe de framboise noire, moka et espresso. Assemblage 60% Malbec — 40% Cabernet Sauvignon, Luján de Cuyo, Mendoza.",
    proprietes: [
      ['Cépages', '60 % Malbec, 40 % Cabernet Sauvignon'],
      ['Vendanges', 'Manuelles'],
      ['Vignes', 'Parcelle de 1 ha plantée en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux'],
      ['Altitude', '900 m'],
      ['Élevage', '18 à 24 mois en fût de chêne français'],
      ['Garde', '25 ans']
    ],
    leadHtml: "<strong>Poesía — Cuvée Hélène 2016</strong> est un vin rouge argentin de la Bodega Poesía, à Luján de Cuyo (Mendoza)&nbsp;: 60&nbsp;% Malbec et 40&nbsp;% Cabernet Sauvignon issus d'une parcelle d'un hectare plantée en 1935 en franc de pied, vendangée à la main. Élevée 18 à 24 mois en fût de chêne français, elle se garde 25 ans. Elle est notée 92+ par Wine Advocate et 91 par James Suckling. 36&nbsp;€ la bouteille.",
    notesHtml: "Robe rouge sombre et brillante, nez de framboise noire, de moka et d'espresso relevé d'une note florale. La bouche, pure et mûre, mêle baies noires, épices fines et un boisé fumé, sans excès de torréfaction. La finale, longue et persistante, repose sur des tanins nobles et harmonieux.",
    fiche: [
      ['Origine', 'Bodega Poesía, Luján de Cuyo – Mendoza, Argentine', true],
      ['Cépages', '60 % Malbec, 40 % Cabernet Sauvignon'],
      ['Vendanges', 'Manuelles'],
      ['Superficie', '1 ha planté en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux'],
      ['Cuves de fermentation', 'Inox et fûts de chêne'],
      ['Élevage', '18 à 24 mois en fût de chêne français'],
      ['Garde', '25 ans']
    ],
    serviceHtml: [
      "Servez-la entre 16 et 17&nbsp;°C, après une bonne heure en carafe. Les plats mijotés et les viandes marquées lui vont bien&nbsp;: magret de canard, agneau de sept heures, joue de bœuf braisée, daube. D'autres idées dans nos <a href=\"/chroniques/accords-mets-vins-malbec-argentin\">accords mets-vins avec un Malbec argentin</a>.",
      'Pour la goûter avant de commander, elle est {degustation:e}.'
    ],
    terroirHtml: [
      "Entre le Clos des Andes, 100&nbsp;% Malbec de garde 15 ans, et Poesía 2014, le plus ancien millésime, elle offre la garde de Poesía (25 ans) à un prix plus doux. Pour en savoir plus sur ce terroir et cet assemblage&nbsp;:"
    ],
    liens: LIENS_MALBEC
  },
  {
    id: 'clos-2017',
    slug: 'clos-des-andes-2017',
    domaine: 'bodega-poesia',
    nom: 'Clos des Andes',
    millesime: 2017,
    nomComplet: 'Clos des Andes 2017',
    nomStripe: 'Clos des Andes 2017',
    prix: 2200,
    statut: 'en-stock',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Malbec', part: 100 }],
    vendanges: 'Manuelles',
    elevage: '12 mois',
    garde: '15 ans',
    scores: [],
    image: { src: '/assets/images/bout-cda.webp', width: 212, height: 900, alt: 'Bouteille de Clos des Andes 2017, Malbec argentin de Mendoza' },
    og: '/assets/images/og/clos-des-andes-2017.jpg',
    maj: '2026-12-06',
    seo: {
      title: 'Clos des Andes 2017 — Malbec argentin de Mendoza | Andivino',
      description: 'Clos des Andes 2017, 100% Malbec de vieilles vignes franc de pied (1935) à Luján de Cuyo, Mendoza. Vendanges manuelles, élevage 12 mois en fût de chêne.',
      ogTitle: 'Clos des Andes 2017 — Malbec argentin de Mendoza | Andivino',
      ogDescription: '100% Malbec de vieilles vignes franc de pied (1935) à Luján de Cuyo, Mendoza.'
    },
    resume: "Le Clos des Andes dévoile un bouquet ample et expressif, marqué par des arômes de cerise noire mûre et de cassis, relevés d'une subtile note de chocolat noir.",
    descriptionSchema: "Bouquet ample et expressif marqué par des arômes de cerise noire mûre et de cassis, relevés d'une subtile note de chocolat noir. 100% Malbec, Luján de Cuyo, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Malbec'],
      ['Vendanges', 'Manuelles'],
      ['Vignes', '2 ha plantés en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux'],
      ['Altitude', '900 m'],
      ['Élevage', '12 mois en fût de chêne'],
      ['Garde', '15 ans']
    ],
    leadHtml: "<strong>Clos des Andes 2017</strong> est un Malbec argentin de la Bodega Poesía, à Luján de Cuyo (Mendoza)&nbsp;: 100&nbsp;% Malbec issu de vignes plantées en 1935 en franc de pied et vendangées à la main. Élevé 12 mois en fût de chêne, il se garde 15 ans. 22&nbsp;€ la bouteille.",
    notesHtml: "Un bouquet ample de cerise noire mûre et de cassis, relevé d'une note de chocolat noir. La bouche, mi-corsée, déroule la prune noire et la mûre sur des tanins souples. La finale, douce et veloutée, gagne en finesse à l'aération.",
    fiche: [
      ['Origine', 'Bodega Poesía, Luján de Cuyo – Mendoza, Argentine', true],
      ['Cépages', '100 % Malbec'],
      ['Vendanges', 'Manuelles'],
      ['Superficie', '2 ha plantés en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux'],
      ['Cuves de fermentation', 'Inox et fûts de chêne'],
      ['Élevage', '12 mois en fût de chêne'],
      ['Garde', '15 ans']
    ],
    serviceHtml: [
      "Servez-le entre 16 et 17&nbsp;°C&nbsp;; une petite carafe de trente minutes suffit. Son accord naturel est la viande grillée au feu de bois&nbsp;: c'est devant une bavette saisie à la braise que le Clos des Andes se montre le plus réussi. D'autres idées dans nos <a href=\"/chroniques/accords-mets-vins-malbec-argentin\">accords mets-vins avec un Malbec argentin</a>.",
      'Pour le goûter avant de commander, il est {degustation}.'
    ],
    terroirHtml: [
      "Le sol sablo-argileux et les 900 mètres d'altitude du piedmont andin lui donnent sa maturité et sa fraîcheur. Pour comprendre ce terroir&nbsp;:"
    ],
    liens: LIENS_MALBEC
  }
  ,
  // ── Carmelo Patti (Perdriel, Luján de Cuyo) : catalogue 2026, précommande, arrivée janvier 2027 ──
  {
    id: 'cp-malbec-2019',
    slug: 'malbec-2019',
    domaine: 'carmelo-patti',
    nom: 'Carmelo Patti Malbec',
    millesime: 2019,
    nomComplet: 'Carmelo Patti Malbec 2019',
    nomStripe: 'Carmelo Patti Malbec 2019',
    prix: 3200,
    statut: 'a-venir',
    arrivee: '2027-01-04',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Malbec', part: 100 }],
    vendanges: 'Manuelles',
    elevage: '24 mois',
    garde: '35 ans',
    scores: [
      { note: 93, source: 'Wine Advocate' },
      { note: 95, source: 'Descorchados' }
    ],
    image: { src: '/assets/images/bout-carmelo-patti-malbec-2019-v6-900.webp', width: 227, height: 900, alt: 'Bouteille de Carmelo Patti Malbec 2019, vin argentin de Luján de Cuyo' },
    zoom: { src: '/assets/images/bout-carmelo-patti-malbec-2019-v6.webp', width: 504, height: 2000 },
    og: '/assets/images/og/carmelo-patti-malbec-2019.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Carmelo Patti Malbec 2019, Luján de Cuyo | 95 pts | Andivino',
      description: 'Carmelo Patti Malbec 2019 : 100 % Malbec de Perdriel (Luján de Cuyo), 24 mois en fût, sans collage ni filtration. 93 pts Wine Advocate, 95 Descorchados.',
      ogTitle: 'Carmelo Patti Malbec 2019 — Luján de Cuyo | Andivino',
      ogDescription: 'Le Malbec de garde de Carmelo Patti, en exclusivité en France chez Andivino.'
    },
    resume: "Un Malbec de tradition : fruits rouges et noirs mûrs, sous-bois, tabac et épices douces, une finale longue et délicatement épicée.",
    descriptionSchema: "Ce Malbec s'exprime avec authenticité et caractère à travers une robe rouge profond aux reflets bleutés. 100 % Malbec, Perdriel, Luján de Cuyo, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Malbec'],
      ['Vendanges', 'Manuelles'],
      ['Sol', 'Sablo-argileux'],
      ['Altitude', '960 m'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Garde', '35 ans']
    ],
    leadHtml: "<strong>Carmelo Patti Malbec 2019</strong> est un Malbec argentin de la bodega Carmelo Patti, à Perdriel (Luján de Cuyo, Mendoza)&nbsp;: 100&nbsp;% Malbec né à 960 mètres d'altitude, vendangé à la main, élevé 24 mois en fût de chêne et mis en bouteille sans collage ni filtration. Il se garde 35 ans. Il est noté 93 points par Wine Advocate et 95 par Descorchados. 32&nbsp;€ la bouteille, en exclusivité en France chez Andivino, en précommande pour une arrivée en janvier 2027.",
    notesHtml: "Robe rouge profond aux reflets bleutés&nbsp;; au nez, la fraise, la cerise, le cassis et la prune croisent le sous-bois, le tabac, les épices douces, le cacao et la menthe. La bouche, souple et ronde, d'une fraîcheur vive, porte un fruit juteux sur des tanins fins et caressants. La finale est longue, douce et délicatement épicée.",
    fiche: [
      ['Origine', 'Carmelo Patti, Perdriel, Luján de Cuyo – Mendoza, Argentine', true],
      ['Cépages', '100 % Malbec'],
      ['Vendanges', 'Manuelles'],
      ['Altitude', '960 m'],
      ['Sol', 'Sablo-argileux'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Mise en bouteille', 'Sans collage ni filtration'],
      ['Garde', '35 ans']
    ],
    terroirHtml: [
      "Les raisins viennent de Perdriel, au cœur de Luján de Cuyo, à 960 mètres d'altitude, sur un sol sablo-argileux. Carmelo Patti les vinifie avec des levures indigènes, élève ses vins en cuve béton puis en barriques, et les met en bouteille sans collage ni filtration. Il ne les libère que lorsqu'il les juge prêts, souvent cinq ans après la récolte. Son Malbec a été élu meilleur Malbec du monde en 2007. Pour aller plus loin&nbsp;:"
    ],
    liens: [{ href: '/vins/carmelo-patti', texte: 'Carmelo Patti, un vigneron de garde à Luján de Cuyo' }, ...LIENS_MALBEC]
  },
  {
    id: 'cp-cabernet-sauvignon-2018',
    slug: 'cabernet-sauvignon-2018',
    domaine: 'carmelo-patti',
    nom: 'Carmelo Patti Cabernet Sauvignon',
    millesime: 2018,
    nomComplet: 'Carmelo Patti Cabernet Sauvignon 2018',
    nomStripe: 'Carmelo Patti Cabernet Sauvignon 2018',
    prix: 3400,
    statut: 'a-venir',
    arrivee: '2027-01-04',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Cabernet Sauvignon', part: 100 }],
    vendanges: 'Manuelles',
    elevage: '24 mois',
    garde: '35 ans',
    scores: [
      { note: 95, source: 'Wine Advocate' },
      { note: 94, source: 'Descorchados' }
    ],
    image: { src: '/assets/images/bout-carmelo-patti-cabernet-sauvignon-2018-900.webp', width: 226, height: 900, alt: 'Bouteille de Carmelo Patti Cabernet Sauvignon 2018, vin argentin de Luján de Cuyo' },
    zoom: { src: '/assets/images/bout-carmelo-patti-cabernet-sauvignon-2018-v4.webp', width: 502, height: 2000 },
    og: '/assets/images/og/carmelo-patti-cabernet-sauvignon-2018.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Carmelo Patti Cabernet Sauvignon 2018 | 95 pts WA | Andivino',
      description: 'Carmelo Patti Cabernet Sauvignon 2018 : 100 % Cabernet Sauvignon de Luján de Cuyo, 24 mois en fût, garde 35 ans. 95 pts Wine Advocate, 94 Descorchados.',
      ogTitle: 'Carmelo Patti Cabernet Sauvignon 2018 | Andivino',
      ogDescription: 'Le Cabernet Sauvignon culte de Carmelo Patti, en exclusivité en France chez Andivino.'
    },
    resume: "Un Cabernet de grande tradition : groseille, framboise, cassis et cerise, des notes d'épices et de café, une acidité vive.",
    descriptionSchema: "Ce Cabernet Sauvignon s'exprime avec finesse à travers une robe rouge profond, nuancée de reflets rouge feu. 100 % Cabernet Sauvignon, Perdriel, Luján de Cuyo, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Cabernet Sauvignon'],
      ['Vendanges', 'Manuelles'],
      ['Sol', 'Sablo-argileux'],
      ['Altitude', '960 m'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Garde', '35 ans']
    ],
    leadHtml: "<strong>Carmelo Patti Cabernet Sauvignon 2018</strong> est un vin rouge argentin de la bodega Carmelo Patti, à Perdriel (Luján de Cuyo, Mendoza)&nbsp;: 100&nbsp;% Cabernet Sauvignon vendangé à la main, élevé 24 mois en fût de chêne et mis en bouteille sans collage ni filtration. Il se garde 35 ans. Il est noté 95 points par Wine Advocate et 94 par Descorchados. 34&nbsp;€ la bouteille, en exclusivité en France chez Andivino, en précommande pour une arrivée en janvier 2027.",
    notesHtml: "Robe rouge profond aux reflets rouge feu, signe d'une lente évolution en bouteille. Le nez associe groseille, framboise, cassis et cerise aux épices, aux fruits secs et au café, sur un fond légèrement terrien. La bouche, fine et tendue par une acidité vive, s'étire sur des tanins fondus jusqu'à une finale persistante aux accents minéraux.",
    fiche: [
      ['Origine', 'Carmelo Patti, Perdriel, Luján de Cuyo – Mendoza, Argentine', true],
      ['Cépages', '100 % Cabernet Sauvignon'],
      ['Vendanges', 'Manuelles'],
      ['Altitude', '960 m'],
      ['Sol', 'Sablo-argileux'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Mise en bouteille', 'Sans collage ni filtration'],
      ['Garde', '35 ans']
    ],
    terroirHtml: [
      "Les raisins viennent de Perdriel, au cœur de Luján de Cuyo, à 960 mètres d'altitude, sur un sol sablo-argileux. Carmelo Patti les vinifie avec des levures indigènes, élève ses vins en cuve béton puis en barriques, et les met en bouteille sans collage ni filtration. Il ne les libère que lorsqu'il les juge prêts, souvent cinq ans après la récolte. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/carmelo-patti', texte: 'Carmelo Patti, un vigneron de garde à Luján de Cuyo' }, { href: '/chroniques/malbec-argentin-garde-vieillissement', texte: 'Le Malbec argentin se garde-t-il ? Garde et apogée' }]
  },
  {
    id: 'cp-cabernet-franc-2021',
    slug: 'cabernet-franc-2021',
    domaine: 'carmelo-patti',
    nom: 'Carmelo Patti Cabernet Franc',
    millesime: 2021,
    nomComplet: 'Carmelo Patti Cabernet Franc 2021',
    nomStripe: 'Carmelo Patti Cabernet Franc 2021',
    prix: 3200,
    statut: 'a-venir',
    arrivee: '2027-01-04',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Cabernet Franc', part: 100 }],
    vendanges: 'Manuelles',
    elevage: '24 mois',
    garde: '30 ans',
    scores: [{ note: 93, source: 'Wine Advocate' }],
    image: { src: '/assets/images/bout-carmelo-patti-cabernet-franc-2021-900.webp', width: 212, height: 900, alt: 'Bouteille de Carmelo Patti Cabernet Franc 2021, vin argentin de Luján de Cuyo' },
    zoom: { src: '/assets/images/bout-carmelo-patti-cabernet-franc-2021-v3.webp', width: 472, height: 2000 },
    og: '/assets/images/og/carmelo-patti-cabernet-franc-2021.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Carmelo Patti Cabernet Franc 2021, Luján de Cuyo | Andivino',
      description: 'Carmelo Patti Cabernet Franc 2021 : 100 % Cabernet Franc de Perdriel (Luján de Cuyo), 24 mois en fût de chêne, garde 30 ans. 93 pts Wine Advocate.',
      ogTitle: 'Carmelo Patti Cabernet Franc 2021 | Andivino',
      ogDescription: 'Le Cabernet Franc de Carmelo Patti, en exclusivité en France chez Andivino.'
    },
    resume: "Fraise, framboise et cassis, les notes de poivron doux, de menthol et de feuille de tabac du cépage, une bouche souple et digeste.",
    descriptionSchema: "Ce Cabernet Franc s'exprime avec fraîcheur et singularité à travers une robe rouge grenat. 100 % Cabernet Franc, Perdriel, Luján de Cuyo, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Cabernet Franc'],
      ['Vendanges', 'Manuelles'],
      ['Sol', 'Sablo-argileux'],
      ['Altitude', '960 m'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Garde', '30 ans']
    ],
    leadHtml: "<strong>Carmelo Patti Cabernet Franc 2021</strong> est un vin rouge argentin de la bodega Carmelo Patti, à Perdriel (Luján de Cuyo, Mendoza)&nbsp;: 100&nbsp;% Cabernet Franc vendangé à la main, élevé 24 mois en fût de chêne et mis en bouteille sans collage ni filtration. Il se garde 30 ans. Il est noté 93 points par Wine Advocate. 32&nbsp;€ la bouteille, en exclusivité en France chez Andivino, en précommande pour une arrivée en janvier 2027.",
    notesHtml: "Robe rouge grenat&nbsp;; au nez, la fraise, la framboise et le cassis rencontrent les notes du cépage, poivron doux, menthol et feuille de tabac, avec des touches fumées et épicées. La bouche, souple et digeste, porte un fruit croquant sur des tanins délicats, entre réglisse et cassis. La finale est longue et harmonieuse.",
    fiche: [
      ['Origine', 'Carmelo Patti, Perdriel, Luján de Cuyo – Mendoza, Argentine', true],
      ['Cépages', '100 % Cabernet Franc'],
      ['Vendanges', 'Manuelles'],
      ['Altitude', '960 m'],
      ['Sol', 'Sablo-argileux'],
      ['Élevage', '24 mois en fût de chêne'],
      ['Mise en bouteille', 'Sans collage ni filtration'],
      ['Garde', '30 ans']
    ],
    terroirHtml: [
      "Les raisins viennent de Perdriel, au cœur de Luján de Cuyo, à 960 mètres d'altitude, sur un sol sablo-argileux. Carmelo Patti les vinifie avec des levures indigènes, élève ses vins en cuve béton puis en barriques, et les met en bouteille sans collage ni filtration. Il ne les libère que lorsqu'il les juge prêts. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/carmelo-patti', texte: 'Carmelo Patti, un vigneron de garde à Luján de Cuyo' }, { href: '/chroniques/malbec-argentin-garde-vieillissement', texte: 'Le Malbec argentin se garde-t-il ? Garde et apogée' }]
  },
  // ── Gualtallary Wines (Tupungato, Valle de Uco) : catalogue 2026, précommande, arrivée janvier 2027 ──
  {
    id: 'altus-malbec-2026',
    slug: 'altus-reserva-malbec-2026',
    domaine: 'gualtallary-wines',
    nom: 'Altus Reserva Malbec',
    millesime: 2026,
    nomComplet: 'Altus Reserva Malbec 2026',
    nomStripe: 'Gualtallary Altus Reserva Malbec 2026',
    prix: 1500,
    statut: 'a-venir',
    arrivee: '2027-01-04',
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Malbec', part: 100 }],
    elevage: '6 mois',
    garde: '5 ans',
    scores: [],
    image: { src: '/assets/images/bout-altus-malbec-2026.webp', width: 225, height: 900, alt: 'Bouteille de Gualtallary Altus Reserva Malbec 2026, vin argentin de la Valle de Uco' },
    zoom: { src: '/assets/images/bout-altus-malbec-2026-hd.webp', width: 441, height: 1764 },
    og: '/assets/images/og/altus-malbec-2026.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Altus Reserva Malbec 2026, Malbec de Gualtallary | Andivino',
      description: 'Altus Reserva Malbec 2026 de Gualtallary Wines : 100 % Malbec né à 1500 m dans la Valle de Uco (Mendoza), 6 mois en fût de chêne. Cerise, prune, poivre. 15 €.',
      ogTitle: 'Altus Reserva Malbec 2026 — Gualtallary, Valle de Uco | Andivino',
      ogDescription: 'Un Malbec de haute altitude, né à 1500 mètres au pied des Andes.'
    },
    resume: "Un Malbec de haute altitude : cerise, prune et framboise, des épices douces et du poivre, une bouche souple et fraîche.",
    descriptionSchema: "Ce Malbec de Gualtallary s'exprime avec éclat et gourmandise à travers une robe rouge intense aux reflets pourpres. 100 % Malbec, Gualtallary, Valle de Uco, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Malbec'],
      ['Sol', 'Alluvial, riche en carbonate de calcium'],
      ['Altitude', '1500 m'],
      ['Élevage', '6 mois en fût de chêne'],
      ['Garde', '5 ans']
    ],
    leadHtml: "<strong>Altus Reserva Malbec 2026</strong> est un Malbec argentin de Gualtallary Wines, à Tupungato (Valle de Uco, Mendoza)&nbsp;: 100&nbsp;% Malbec né à 1500 mètres d'altitude sur des sols alluviaux calcaires, élevé 6 mois en fût de chêne. Il se garde 5 ans. 15&nbsp;€ la bouteille, en précommande pour une arrivée en janvier 2027.",
    notesHtml: "Robe rouge intense aux reflets pourpres, nez de cerise, de prune et de framboise fraîches, relevé d'épices douces et de poivre. La bouche, souple et fraîche, a du volume et un fruit juteux sur des tanins fondus. La finale est harmonieuse et équilibrée.",
    fiche: [
      ['Origine', 'Gualtallary Wines, Tupungato, Valle de Uco – Mendoza, Argentine', true],
      ['Cépages', '100 % Malbec'],
      ['Altitude', '1500 m'],
      ['Sol', 'Alluvial, riche en carbonate de calcium'],
      ['Élevage', '6 mois en fût de chêne'],
      ['Garde', '5 ans'],
      ['Vinification', "Macarena Giménez, avec les conseils d'Alberto Antonini", true]
    ],
    terroirHtml: [
      "Gualtallary, dans la Valle de Uco, est l'un des secteurs les plus prisés de Mendoza. L'altitude et les sols alluviaux, à forte teneur en carbonate de calcium, y donnent des vins tendus et salins, à l'acidité franche&nbsp;: un Malbec plus frais que le Malbec solaire auquel l'Argentine est souvent réduite. Pour aller plus loin&nbsp;:"
    ],
    liens: [{ href: '/vins/gualtallary-wines', texte: "Gualtallary Wines, vins d'altitude de la Valle de Uco" }, ...LIENS_MALBEC]
  },
  {
    id: 'gran-chardonnay-2024',
    slug: 'gran-chardonnay-2024',
    domaine: 'gualtallary-wines',
    nom: 'Gran Chardonnay',
    millesime: 2024,
    nomComplet: 'Gran Chardonnay 2024',
    nomStripe: 'Gualtallary Gran Chardonnay 2024',
    prix: 2400,
    statut: 'a-venir',
    arrivee: '2027-01-04',
    couleur: 'Blanc',
    format: '75 cl',
    cepages: [{ nom: 'Chardonnay', part: 100 }],
    elevage: '8 mois',
    garde: '15 ans',
    scores: [
      { note: 96, source: 'Decanter WWA 2026' },
      { note: 92, source: 'Vinous' }
    ],
    image: { src: '/assets/images/bout-gran-chardonnay-2024.webp', width: 113, height: 424, alt: 'Bouteille de Gualtallary Gran Chardonnay, vin blanc argentin de la Valle de Uco' },
    og: '/assets/images/og/gran-chardonnay-2024.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Gran Chardonnay 2024 de Gualtallary | 96 pts | Andivino',
      description: "Gran Chardonnay 2024 de Gualtallary Wines : Chardonnay d'altitude à 1600 m (Valle de Uco), 8 mois en fût de chêne français. 96 pts Decanter, 92 Vinous.",
      ogTitle: 'Gran Chardonnay 2024 — Gualtallary, Valle de Uco | Andivino',
      ogDescription: "Un Chardonnay d'altitude racé, 96 points aux Decanter World Wine Awards 2026."
    },
    resume: "Un Chardonnay d'altitude : ananas, mangue et fruit de la passion, agrumes et fleurs blanches, une touche de vanille et de noisette grillée.",
    descriptionSchema: "Ce Gran Chardonnay s'exprime avec éclat et élégance à travers une robe jaune brillant aux légers reflets verts. 100 % Chardonnay, Gualtallary, Valle de Uco, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Chardonnay'],
      ['Sol', 'Alluvial, riche en carbonate de calcium'],
      ['Altitude', '1600 m'],
      ['Élevage', '8 mois en fût de chêne français'],
      ['Garde', '15 ans']
    ],
    leadHtml: "<strong>Gran Chardonnay 2024</strong> est un vin blanc argentin de Gualtallary Wines, à Tupungato (Valle de Uco, Mendoza)&nbsp;: 100&nbsp;% Chardonnay issu de vignes à 1600 mètres d'altitude, élevé 8 mois en fût de chêne français. Il se garde 15 ans. Il a obtenu 96 points aux Decanter World Wine Awards 2026 et 92 chez Vinous. 24&nbsp;€ la bouteille, en précommande pour une arrivée en janvier 2027.",
    notesHtml: "Robe jaune brillant aux reflets verts&nbsp;; au nez, l'ananas, la mangue et le fruit de la passion se mêlent aux agrumes, aux fleurs blanches, à la vanille et à la noisette grillée. La bouche, ample et concentrée, est tendue par une acidité juteuse, sur un boisé délicat et bien intégré. La finale est longue et raffinée.",
    fiche: [
      ['Origine', 'Gualtallary Wines, Tupungato, Valle de Uco – Mendoza, Argentine', true],
      ['Cépages', '100 % Chardonnay'],
      ['Altitude', '1600 m'],
      ['Sol', 'Alluvial, riche en carbonate de calcium'],
      ['Élevage', '8 mois en fût de chêne français'],
      ['Garde', '15 ans'],
      ['Vinification', "Macarena Giménez, avec les conseils d'Alberto Antonini", true]
    ],
    terroirHtml: [
      "Les raisins viennent de Gualtallary, dans la Valle de Uco, l'un des secteurs les plus prisés de Mendoza&nbsp;: des vignes à 1600 mètres d'altitude, sur des sols alluviaux riches en carbonate de calcium, qui donnent des vins tendus et salins, à l'acidité franche. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/gualtallary-wines', texte: "Gualtallary Wines, vins d'altitude de la Valle de Uco" }]
  },
  {
    id: 'altus-torrontes-2026',
    slug: 'altus-torrontes-2026',
    domaine: 'gualtallary-wines',
    nom: 'Altus Torrontés',
    millesime: 2026,
    nomComplet: 'Altus Torrontés 2026',
    nomStripe: 'Gualtallary Altus Torrontes 2026',
    prix: 1500,
    statut: 'a-venir',
    arrivee: '2027-01-04',
    couleur: 'Blanc',
    format: '75 cl',
    cepages: [{ nom: 'Torrontés', part: 100 }],
    elevage: 'Cuve inox, sans bois',
    garde: '3 ans',
    scores: [],
    image: { src: '/assets/images/bout-altus-torrontes-2026.webp', width: 229, height: 900, alt: 'Bouteille de Gualtallary Altus Torrontés 2026, vin blanc argentin de la Valle de Uco' },
    zoom: { src: '/assets/images/bout-altus-torrontes-2026-hd.webp', width: 450, height: 1771 },
    og: '/assets/images/og/altus-torrontes-2026.jpg',
    maj: '2026-11-23',
    seo: {
      title: 'Altus Torrontés 2026, vin blanc de Gualtallary | Andivino',
      description: "Altus Torrontés 2026 de Gualtallary Wines (Valle de Uco, Mendoza) : 100 % Torrontés à 1600 m, cuve inox. Fleur d'oranger, jasmin, agrumes. 15 € la bouteille.",
      ogTitle: 'Altus Torrontés 2026 — Gualtallary, Valle de Uco | Andivino',
      ogDescription: "Un Torrontés d'altitude vibrant, idéal avec des empanadas, la cuisine asiatique et les poissons."
    },
    resume: "Une robe or pâle, un nez de fleur d'oranger, de jasmin et d'agrumes, une bouche sèche, vive et désaltérante.",
    descriptionSchema: "Ce Torrontés de Gualtallary s'exprime avec fraîcheur à travers une robe or pâle aux reflets verts. 100 % Torrontés, Gualtallary, Valle de Uco, Mendoza.",
    proprietes: [
      ['Cépages', '100 % Torrontés'],
      ['Sol', 'Alluvial, riche en carbonate de calcium'],
      ['Altitude', '1600 m'],
      ['Élevage', 'Cuve inox, sans bois'],
      ['Garde', '3 ans']
    ],
    leadHtml: "<strong>Altus Torrontés 2026</strong> est un vin blanc argentin de Gualtallary Wines, à Tupungato (Valle de Uco, Mendoza)&nbsp;: 100&nbsp;% Torrontés, le grand cépage blanc d'Argentine, issu de vignes à 1600 mètres d'altitude et vinifié en cuve inox, sans bois. Il se garde 3 ans. 15&nbsp;€ la bouteille, en précommande pour une arrivée en janvier 2027.",
    notesHtml: "Robe or pâle aux reflets verts, nez de fleur d'oranger, de jasmin, de zeste d'orange et de pamplemousse. La bouche, sèche et vive, s'étire sur une belle tension acide. La finale est nette, persistante et désaltérante.",
    fiche: [
      ['Origine', 'Gualtallary Wines, Tupungato, Valle de Uco – Mendoza, Argentine', true],
      ['Cépages', '100 % Torrontés'],
      ['Altitude', '1600 m'],
      ['Sol', 'Alluvial, riche en carbonate de calcium'],
      ['Élevage', 'Cuve inox, sans bois'],
      ['Garde', '3 ans'],
      ['Vinification', "Macarena Giménez, avec les conseils d'Alberto Antonini", true]
    ],
    serviceHtml: [
      "Un Torrontés d'altitude vibrant, idéal avec des empanadas, la cuisine asiatique, les poissons et les fromages doux."
    ],
    terroirHtml: [
      "Les raisins viennent de Gualtallary, dans la Valle de Uco, l'un des secteurs les plus prisés de Mendoza&nbsp;: des vignes à 1600 mètres d'altitude, sur des sols alluviaux riches en carbonate de calcium, qui donnent des vins tendus et salins, à l'acidité franche. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/gualtallary-wines', texte: "Gualtallary Wines, vins d'altitude de la Valle de Uco" }, { href: '/chroniques/torrontes-vin-blanc-argentin', texte: "Le Torrontés, le vin blanc de l'Argentine : goût, terroirs, accords" }]
  }
,

  // Humberto Canale (Patagonie) : les deux premières cuvées retenues. Prix fixés le 7 décembre 2026 (Riesling 27 €,
  // Pinot Noir 34 €) ; millésime et date d'arrivée à venir (millesime: '', arrivee: null) ; faits repris de bodegahcanale.com (fiches des vins) et des étiquettes.
  {
    id: 'hc-old-vineyard-riesling',
    slug: 'old-vineyard-riesling',
    domaine: 'humberto-canale',
    nom: 'Humberto Canale Old Vineyard Riesling',
    millesime: '',
    nomComplet: 'Humberto Canale Old Vineyard Riesling',
    nomStripe: 'Humberto Canale Old Vineyard Riesling',
    prix: 2700,
    statut: 'a-venir',
    arrivee: null,
    couleur: 'Blanc',
    format: '75 cl',
    cepages: [{ nom: 'Riesling', part: 100 }],
    garde: '4 ans',
    scores: [],
    image: { src: '/assets/images/bout-hc-old-vineyard-riesling.webp', width: 221, height: 753, alt: 'Bouteille de Humberto Canale Old Vineyard Riesling, vin blanc de Patagonie issu de vignes de 1937' },
    og: '/assets/images/og/hc-old-vineyard-riesling.jpg',
    maj: '2026-12-02',
    seo: {
      title: 'Old Vineyard Riesling, Humberto Canale (Patagonie) | Andivino',
      description: "Old Vineyard Riesling de Humberto Canale : Riesling de la Finca La Morita, plantée en 1937, la plus vieille de Patagonie. Agrumes, pêche blanche.",
      ogTitle: 'Old Vineyard Riesling — Humberto Canale, Patagonie | Andivino',
      ogDescription: 'Le plus vieux Riesling de Patagonie, sur des vignes de 1937 : frais, minéral, une acidité élégante.'
    },
    resume: "Un Riesling de vignes de 1937 : agrumes, pêche blanche et une pointe tropicale, une bouche fraîche, minérale, à l'acidité élégante.",
    descriptionSchema: "Old Vineyard Riesling de Humberto Canale : 100 % Riesling de la Finca La Morita, plantée en 1937 à General Roca, dans le Haut-Valle du Río Negro (Patagonie, Argentine).",
    proprietes: [
      ['Cépages', '100 % Riesling'],
      ['Parcelle', 'Finca La Morita, plantée en 1937'],
      ['Garde', '4 ans']
    ],
    leadHtml: "<strong>Old Vineyard Riesling</strong> est un vin blanc de Humberto Canale, la plus ancienne bodega de Patagonie&nbsp;: 100&nbsp;% Riesling de la Finca La Morita, plantée en 1937 à General Roca, la plus vieille vigne de Riesling de Patagonie. Il se garde 4 ans. Bientôt disponible chez Andivino.",
    notesHtml: "Robe jaune aux reflets verts et acier. Le nez mêle les agrumes, une touche tropicale et la pêche blanche, sur un fond minéral. La bouche, fraîche et fruitée, s'appuie sur une acidité élégante et une minéralité marquée.",
    fiche: [
      ['Origine', 'Humberto Canale, General Roca, Haut-Valle du Río Negro – Patagonie, Argentine', true],
      ['Cépages', '100 % Riesling'],
      ['Parcelle', 'Finca La Morita'],
      ['Vignes', 'Plantées en 1937'],
      ['Garde', '4 ans'],
      ['Tirage', 'Bouteilles numérotées', true]
    ],
    terroirHtml: [
      "Le Riesling vient de la Finca La Morita, plantée en 1937 à General Roca&nbsp;: la plus ancienne plantation de Riesling de Patagonie. Dans le Haut-Valle du Río Negro, le climat désertique, les vents frais de l'ouest et les grands écarts de température entre le jour et la nuit gardent au raisin sa fraîcheur et son acidité. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/humberto-canale', texte: 'Humberto Canale, la plus ancienne bodega de Patagonie' }]
  },
  {
    id: 'hc-gran-reserva-pinot-noir',
    slug: 'gran-reserva-pinot-noir',
    domaine: 'humberto-canale',
    nom: 'Humberto Canale Gran Reserva Pinot Noir',
    millesime: '',
    nomComplet: 'Humberto Canale Gran Reserva Pinot Noir',
    nomStripe: 'Humberto Canale Gran Reserva Pinot Noir',
    prix: 3400,
    statut: 'a-venir',
    arrivee: null,
    couleur: 'Rouge',
    format: '75 cl',
    cepages: [{ nom: 'Pinot Noir', part: 100 }],
    elevage: '12 mois en barriques neuves de chêne français et américain',
    garde: '6 ans',
    scores: [],
    image: { src: '/assets/images/bout-hc-gran-reserva-pinot-noir.webp', width: 222, height: 772, alt: 'Bouteille de Humberto Canale Pinot Noir, vin rouge de Patagonie' },
    og: '/assets/images/og/hc-gran-reserva-pinot-noir.jpg',
    maj: '2026-12-02',
    seo: {
      title: 'Gran Reserva Pinot Noir, Humberto Canale | Andivino',
      description: "Gran Reserva Pinot Noir de Humberto Canale : Pinot Noir de vignes de plus de 35 ans en Patagonie, 12 mois en barriques. Fruits, épices, vanille.",
      ogTitle: 'Gran Reserva Pinot Noir — Humberto Canale, Patagonie | Andivino',
      ogDescription: "Un Pinot Noir de Patagonie élevé 12 mois en barrique : velouté, épicé, une longue finale."
    },
    resume: "Un Pinot Noir de Patagonie élevé en barrique : robe rubis, nez fruité et épicé, bouche veloutée aux notes de vanille, de tabac et de noix.",
    descriptionSchema: "Gran Reserva Pinot Noir de Humberto Canale : 100 % Pinot Noir de vignes de plus de 35 ans à General Roca, élevé 12 mois en barriques neuves de chêne français et américain. Haut-Valle du Río Negro, Patagonie, Argentine.",
    proprietes: [
      ['Cépages', '100 % Pinot Noir'],
      ['Vignes', 'Plus de 35 ans'],
      ['Élevage', '12 mois en barriques neuves de chêne français et américain'],
      ['Garde', '6 ans']
    ],
    leadHtml: "<strong>Gran Reserva Pinot Noir</strong> est un vin rouge de Humberto Canale, la plus ancienne bodega de Patagonie&nbsp;: 100&nbsp;% Pinot Noir de vignes de plus de 35 ans à General Roca, élevé 12 mois en barriques neuves de chêne français et américain. Il se garde 6 ans. Bientôt disponible chez Andivino.",
    notesHtml: "Robe rubis intense. Le nez est fruité et épicé. En bouche, un corps moyen et une texture veloutée, des notes de vanille, de tabac et de noix, et une longue finale.",
    fiche: [
      ['Origine', 'Humberto Canale, General Roca, Haut-Valle du Río Negro – Patagonie, Argentine', true],
      ['Cépages', '100 % Pinot Noir'],
      ['Vignes', 'Plus de 35 ans'],
      ['Élevage', '12 mois en barriques neuves, chêne français et américain', true],
      ['Garde', '6 ans']
    ],
    terroirHtml: [
      "Le Pinot Noir est l'un des cépages emblématiques de Humberto Canale, qui fut en 1999 la première bodega de Patagonie à l'élever en barrique. Les raisins viennent des vignes du domaine à General Roca, âgées de plus de 35 ans, dans le climat sec et venteux du Haut-Valle du Río Negro. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/humberto-canale', texte: 'Humberto Canale, la plus ancienne bodega de Patagonie' }]
  },
  {
    id: 'hc-estate-1909-sauvignon-blanc',
    slug: 'estate-1909-sauvignon-blanc',
    domaine: 'humberto-canale',
    nom: 'Humberto Canale Estate 1909 Sauvignon Blanc',
    millesime: '',
    nomComplet: 'Humberto Canale Estate 1909 Sauvignon Blanc',
    nomStripe: 'Humberto Canale Estate 1909 Sauvignon Blanc',
    prix: null,
    statut: 'a-venir',
    arrivee: null,
    couleur: 'Blanc',
    format: '75 cl',
    cepages: [{ nom: 'Sauvignon Blanc', part: 100 }],
    garde: '3 ans',
    scores: [],
    image: { src: '/assets/images/bout-hc-estate-1909-sauvignon-blanc.webp', width: 198, height: 772, alt: 'Bouteille de Humberto Canale Estate 1909 Sauvignon Blanc, vin blanc de Patagonie' },
    og: '/assets/images/og/hc-estate-1909-sauvignon-blanc.jpg',
    maj: '2026-12-02',
    seo: {
      title: 'Estate 1909 Sauvignon Blanc, Humberto Canale | Andivino',
      description: "Estate 1909 Sauvignon Blanc de Humberto Canale : Sauvignon Blanc du Haut-Valle du Río Negro, en Patagonie. Agrumes, ananas, fruit de la passion.",
      ogTitle: 'Estate 1909 Sauvignon Blanc — Humberto Canale, Patagonie | Andivino',
      ogDescription: "Un Sauvignon Blanc de Patagonie, sec, rond et frais, aux notes d'agrumes et de fruits tropicaux."
    },
    resume: "Un Sauvignon Blanc de Patagonie : agrumes, ananas, mangue et fruit de la passion, une bouche sèche, souple et ronde.",
    descriptionSchema: "Estate 1909 Sauvignon Blanc de Humberto Canale : 100 % Sauvignon Blanc des vignes du domaine à General Roca, dans le Haut-Valle du Río Negro (Patagonie, Argentine).",
    proprietes: [
      ['Cépages', '100 % Sauvignon Blanc'],
      ['Vignes', 'Vignes du domaine, General Roca'],
      ['Garde', '3 ans']
    ],
    leadHtml: "<strong>Estate 1909 Sauvignon Blanc</strong> est un vin blanc de Humberto Canale, la plus ancienne bodega de Patagonie&nbsp;: 100&nbsp;% Sauvignon Blanc des vignes du domaine à General Roca, dans la gamme Estate 1909 qui rend hommage au fondateur, pionnier de la Patagonie. Il se garde 3 ans. Bientôt disponible chez Andivino.",
    notesHtml: "Robe jaune pâle aux reflets verts. Le nez s'ouvre sur les agrumes, puis de légères notes d'ananas, de mangue et de fruit de la passion. La bouche, sèche, souple et ronde, s'appuie sur une acidité équilibrée et une longue finale.",
    fiche: [
      ['Origine', 'Humberto Canale, General Roca, Haut-Valle du Río Negro – Patagonie, Argentine', true],
      ['Cépages', '100 % Sauvignon Blanc'],
      ['Vignes', 'Vignes du domaine'],
      ['Gamme', 'Estate 1909'],
      ['Garde', '3 ans']
    ],
    terroirHtml: [
      "La gamme Estate 1909 rend hommage à Humberto Canale, pionnier de la Patagonie, installé dans le Haut-Valle du Río Negro depuis 1909. Ce Sauvignon Blanc vient des vignes du domaine à General Roca, où le climat désertique, les vents frais de l'ouest et les grands écarts de température entre le jour et la nuit préservent la fraîcheur du raisin. Pour découvrir le domaine&nbsp;:"
    ],
    liens: [{ href: '/vins/humberto-canale', texte: 'Humberto Canale, la plus ancienne bodega de Patagonie' }]
  }

];

const STATUTS = {
  'en-stock': { label: 'En stock', schema: 'https://schema.org/InStock', cta: 'Commander', achetable: true },
  'bientot-epuise': { label: 'Bientôt épuisé', schema: 'https://schema.org/LimitedAvailability', cta: 'Commander', achetable: true },
  // Rupture de stock, commande acceptée, livraison après Noël (Cuvée Hélène 2016, décembre 2026).
  rupture: { label: 'Livré après Noël', schema: 'https://schema.org/BackOrder', cta: 'Commander', achetable: true },
  precommande: { label: 'Précommande', schema: 'https://schema.org/PreOrder', cta: 'Précommander', achetable: true },
  epuise: { label: 'Épuisé', schema: 'https://schema.org/OutOfStock', cta: null, achetable: false },
  // Annoncée, pas encore en vente (novembre 2026 : pas de précommande hors Poesía, la livraison à l'arrivée étant trop compliquée).
  'a-venir': { label: 'Bientôt disponible', schema: 'https://schema.org/OutOfStock', cta: null, achetable: false }
};

const SITE = 'https://andivino.fr';
const wineUrl = (w) => `/vins/${w.domaine}/${w.slug}`;
const cepagesTexte = (w) => w.cepages.map((c) => (c.part === 100 ? `100 % ${c.nom}` : `${c.part} % ${c.nom}`)).join(', ');
// Prix ronds affichés sans centimes (22 €), sinon avec (22,50 €).
// Prix facultatif pour une cuvée annoncée (« a-venir ») : rien n'est affiché tant qu'il n'est pas fixé.
const prixTexte = (cents) => (cents == null ? '' : cents % 100 === 0 ? `${cents / 100} €` : `${(cents / 100).toFixed(2).replace('.', ',')} €`);

// Validation au chargement : une erreur de saisie plante le démarrage plutôt que de produire une fiche cassée.
for (const w of WINES) {
  // image : facultative (null tant que la photo de la bouteille manque ; la fiche montre alors le domaine).
  // Une cuvée « a-venir » peut attendre son prix, son millésime et sa date d'arrivée (prix: null, millesime: '', arrivee: null) :
  // elle s'affiche alors « Bientôt disponible », sans prix, et reste hors des flux Google Merchant et Wine-Searcher.
  const facultatifs = w.statut === 'a-venir' ? ['prix', 'millesime'] : [];
  for (const k of ['id', 'slug', 'domaine', 'nom', 'millesime', 'nomComplet', 'nomStripe', 'prix', 'statut', 'og', 'seo', 'leadHtml', 'notesHtml', 'fiche']) {
    if (facultatifs.includes(k)) continue;
    if (w[k] === undefined || w[k] === null || w[k] === '') throw new Error(`data/wines.js : ${w.id || '?'} sans « ${k} »`);
  }
  if (!DOMAINES[w.domaine]) throw new Error(`data/wines.js : domaine inconnu « ${w.domaine} » pour ${w.id}`);
  if (!STATUTS[w.statut]) throw new Error(`data/wines.js : statut inconnu « ${w.statut} » pour ${w.id}`);
  if ((w.statut === 'precommande' || w.statut === 'rupture' || (w.statut === 'a-venir' && w.arrivee)) && !/^\d{4}-\d{2}-\d{2}$/.test(w.arrivee || '')) throw new Error(`data/wines.js : ${w.id} (${w.statut}) sans date d'arrivée (arrivee: 'AAAA-MM-JJ')`);
  if (!(w.statut === 'a-venir' && w.prix == null) && (!Number.isInteger(w.prix) || w.prix <= 0)) throw new Error(`data/wines.js : prix invalide pour ${w.id} (en centimes)`);
}
if (new Set(WINES.map((w) => w.id)).size !== WINES.length) throw new Error('data/wines.js : id en double');

module.exports = { WINES, DOMAINES, STATUTS, SITE, wineUrl, cepagesTexte, prixTexte };
