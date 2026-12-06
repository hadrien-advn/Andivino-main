// Domaines importés : pages /vins/<domaine> (lib/product-page.js, renderDomainPage) et rattachement des cuvées.
// Faits repris du catalogue Andivino 2026 et de la page d'accueil ; ne rien ajouter qui n'y figure pas.
// Champs « html » : HTML de confiance, inséré tel quel. sections[].carte : image placée sous les paragraphes de la section. aVenir : cuvées annoncées dont la fiche n'existe pas encore.
// selection : domaine annoncé dont les cuvées ne sont pas encore choisies (page du domaine, catalogue et page pros l'annoncent).

const DOMAINES = {
  'bodega-poesia': {
    slug: 'bodega-poesia',
    nom: 'Bodega Poesía',
    appellation: 'Luján de Cuyo',
    region: 'Mendoza',
    pays: 'AR',
    lieu: 'Luján de Cuyo, Mendoza',
    schemaId: 'https://andivino.fr/#bodega-poesia',
    page: '/vins/bodega-poesia',
    maj: '2026-12-06',
    degustationHtml: 'servi avec les deux autres cuvées de la Bodega Poesía lors de notre <a href="/degustation">dégustation de vins argentins à Paris</a>',
    seo: {
      title: 'Bodega Poesía, vins de Luján de Cuyo (Mendoza) | Andivino',
      description: 'La Bodega Poesía, à Luján de Cuyo : 13 ha de Malbec et Cabernet Sauvignon plantés en 1935 en franc de pied, à 900 m. Clos des Andes, Cuvée Hélène, Poesía.'
    },
    accroche: 'Vignes de 1935 en franc de pied, à 900 mètres',
    leadHtml: "La <strong>Bodega Poesía</strong> est un domaine de Luján de Cuyo, dans la province de Mendoza (Argentine)&nbsp;: 13 hectares de Malbec et de Cabernet Sauvignon plantés en 1935 en franc de pied, à 900 mètres d'altitude. Andivino importe en exclusivité en France trois de ses vins&nbsp;: Clos des Andes 2017, la Cuvée Hélène 2016 et Poesía 2014.",
    image: { src: '/assets/images/poarg3.webp', width: 1800, height: 1200, alt: 'Vignes de Malbec de la Bodega Poesía, à Luján de Cuyo (Mendoza)' },
    logo: { src: '/assets/images/logo-bodega-poesia-embleme-300.webp', width: 300, height: 262, alt: 'Emblème de la Bodega Poesía, Mendoza Argentina' },
    galerie: [
      { src: '/assets/images/poarg1.webp', width: 1800, height: 1200, alt: 'Chai et installations de la Bodega Poesía, Mendoza' }
    ],
    faits: [
      ['Appellation', 'Luján de Cuyo (Primera Zona)'],
      ['Altitude', '900 m'],
      ['Superficie', '13 ha'],
      ['Vignes', 'Plantées en 1935, franc de pied'],
      ['Sol', 'Sablo-argileux sur graves'],
      ['Culture', 'Biocontrôle'],
      ['Vendanges', 'Manuelles'],
      ['Production', 'Environ 13 000 bouteilles par an']
    ],
    sections: [
      {
        titre: 'Le domaine',
        html: [
          "Née en 2000 d'une rencontre entre passion bordelaise et terroir argentin, la Bodega Poesía est établie dans la Primera Zona de Luján de Cuyo, première appellation d'origine officiellement reconnue en Amérique latine. Ses vieilles vignes, parmi les plus anciennes de la région, donnent un vin confidentiel&nbsp;: à peine 13&nbsp;000 bouteilles par an, saluées par Wine Advocate et James Suckling."
        ]
      },
      {
        titre: 'Le terroir',
        carte: { src: '/assets/images/map-mendoza.webp', width: 866, height: 1000, alt: 'Carte de Mendoza : la Bodega Poesía entre Chacras de Coria et Luján de Cuyo, au pied de la cordillère des Andes', legende: 'La Bodega Poesía, au pied des Andes, entre Chacras de Coria et Luján de Cuyo' },
        html: [
          "Le Malbec et le Cabernet Sauvignon poussent sur un sol sablo-argileux posé sur un sous-sol de graves, qui assure un drainage optimal et donne de la profondeur au vin. Les vignes, plantées en 1935 en franc de pied, s'épanouissent face à l'Aconcagua et à ses neiges éternelles, entre des oliviers bicentenaires, avec les contrastes thermiques du piedmont andin.",
      "Pour situer Luján de Cuyo dans le vignoble de Mendoza, lisez <a href=\"/chroniques/vin-de-mendoza\">notre chronique sur le vin de Mendoza</a>, et pour les autres régions d'Argentine, <a href=\"/chroniques/vin-argentin-guide\">notre guide du vin argentin</a>."
        ]
      },
      {
        titre: 'À la vigne et au chai',
        html: [
          "La vigne est conduite en biocontrôle et vendangée entièrement à la main, avec une sélection parcelle par parcelle. Les barriques, foudres et cuves en inox ont été importés d'Europe par les fondateurs, avec la même exigence qu'à Bordeaux. La philosophie est simple&nbsp;: laisser le terroir parler."
        ]
      }
    ],
    aVenir: []
  },

  'carmelo-patti': {
    slug: 'carmelo-patti',
    nom: 'Carmelo Patti',
    // Le vigneron (homonyme d'autres personnes : toujours « vigneron, Mendoza » à côté du nom).
    fondateur: { nom: 'Carmelo Patti', role: 'Vigneron, fondateur de la bodega (1989)' },
    appellation: 'Luján de Cuyo',
    region: 'Mendoza',
    pays: 'AR',
    lieu: 'Perdriel, Luján de Cuyo, Mendoza',
    schemaId: 'https://andivino.fr/#carmelo-patti',
    page: '/vins/carmelo-patti',
    maj: '2026-12-02',
    seo: {
      title: 'Bodega Carmelo Patti (Mendoza) en exclusivité | Andivino',
      description: 'Carmelo Patti, bodega de Perdriel (Luján de Cuyo) fondée en 1989 : levures indigènes, sans collage ni filtration. Malbec, Cabernet Sauvignon et Cabernet Franc.'
    },
    accroche: 'Un vigneron de garde, en exclusivité en France',
    leadHtml: "<strong>Carmelo Patti</strong> est une bodega de Perdriel, à Luján de Cuyo (Mendoza), fondée en 1989 par le vigneron du même nom. Ses vins, longuement élevés et libérés seulement lorsqu'il les juge prêts, comptent parmi les plus reconnus d'Argentine. Andivino les importe en exclusivité en France&nbsp;: Malbec 2019, Cabernet Sauvignon 2018 et Cabernet Franc 2021.",
    logo: { src: '/assets/images/logo-carmelo-patti.webp', width: 273, height: 320, alt: 'Blason de la bodega Carmelo Patti' },
    faits: [
      ['Lieu', 'Perdriel, Luján de Cuyo'],
      ['Fondation', '1989'],
      ['Altitude', '960 m'],
      ['Sol', 'Sablo-argileux'],
      ['Fermentation', 'Levures indigènes'],
      ['Élevage', 'Cuve béton, puis barriques majoritairement usées'],
      ['Mise en bouteille', 'Sans collage ni filtration'],
      ['Distinction', 'Élu meilleur Malbec du monde en 2007']
    ],
    sections: [
      {
        titre: 'Le vigneron',
        html: [
          "Né en Sicile et arrivé en Argentine enfant, Carmelo Patti est une figure majeure du vin de Mendoza. Il a été l'un des artisans du renouveau du vin de garde argentin avant de lancer sa propre bodega en 1989. Son Malbec a été élu meilleur Malbec du monde en 2007."
        ]
      },
      {
        titre: 'Une méthode qui n\'a pas changé',
        html: [
          "Levures indigènes, élevage en cuve béton puis en barriques majoritairement usées, mise en bouteille sans collage ni filtration&nbsp;: la méthode de Carmelo Patti n'a pas bougé depuis ses débuts. Il ne libère ses vins que lorsqu'il les juge prêts, souvent cinq ans après la récolte."
        ]
      },
      {
        titre: 'Le terroir',
        html: [
          "Les vignes poussent à 960 mètres d'altitude à Perdriel, au cœur de Luján de Cuyo, sur un sol sablo-argileux. Les vins qui en naissent sont faits pour durer&nbsp;: de 30 à 35 ans de garde selon les cuvées.",
      "Pourquoi ces vins vieillissent si bien&nbsp;: lisez <a href=\"/chroniques/malbec-argentin-garde-vieillissement\">le Malbec argentin se garde-t-il&nbsp;?</a> Pour situer Luján de Cuyo dans le vignoble de Mendoza, voyez <a href=\"/chroniques/vin-de-mendoza\">notre chronique sur le vin de Mendoza</a>."
        ]
      }
    ],
    aVenir: [
      { nom: 'Carmelo Patti Malbec', millesime: 2019, cepages: '100 % Malbec', prix: 3200 },
      { nom: 'Carmelo Patti Cabernet Sauvignon', millesime: 2018, cepages: '100 % Cabernet Sauvignon', prix: 3400 },
      { nom: 'Carmelo Patti Cabernet Franc', millesime: 2021, cepages: '100 % Cabernet Franc', prix: 3200 }
    ]
  },

  'gualtallary-wines': {
    slug: 'gualtallary-wines',
    nom: 'Gualtallary Wines',
    appellation: 'Valle de Uco',
    region: 'Mendoza',
    pays: 'AR',
    lieu: 'Tupungato, Valle de Uco, Mendoza',
    schemaId: 'https://andivino.fr/#gualtallary-wines',
    page: '/vins/gualtallary-wines',
    maj: '2026-12-02',
    seo: {
      title: 'Gualtallary Wines, vins d\'altitude de la Valle de Uco | Andivino',
      description: 'Gualtallary Wines, à Tupungato (Valle de Uco) : vignes de 1250 à 1600 m sur sols calcaires, conseil Alberto Antonini. Torrontés, Malbec et Chardonnay.'
    },
    accroche: 'Vins d\'altitude, tendus et salins',
    leadHtml: "<strong>Gualtallary Wines</strong> est un domaine de Tupungato, dans la Valle de Uco (Mendoza), dont les vignes s'étagent entre 1250 et 1600 mètres d'altitude. Ses vins, tendus et salins, sont vinifiés par Macarena Giménez avec les conseils d'Alberto Antonini. Andivino importe en exclusivité en France trois de ses vins&nbsp;: Altus Torrontés 2026, Altus Reserva Malbec 2026 et Gran Chardonnay 2024.",
    image: { src: '/assets/images/banque/entree-gualtallary-wines-volcan-tupungato.webp', width: 2000, height: 1333, alt: "Panneau Gualtallary Wines à l'entrée du domaine, sommet enneigé des Andes au fond" },
    logo: { src: '/assets/images/logo-gualtallary-300.webp', width: 300, height: 264, alt: 'Logo de Gualtallary Wines' },
    galerie: [
      { src: '/assets/images/banque/poteaux-vigne-sommet-enneige-aube.webp', width: 2000, height: 1178, alt: "Poteaux de palissage dans les vignes de Gualtallary, sommet enneigé rosi par l'aube" },
      { src: '/assets/images/banque/alberto-antonini-degustation-cuverie.webp', width: 2000, height: 1333, alt: 'Alberto Antonini, conseil de Gualtallary Wines, en dégustation dans la cuverie' }
    ],
    faits: [
      ['Lieu', 'Gualtallary, Tupungato, Valle de Uco'],
      ['Altitude', '1250 à 1600 m'],
      ['Sols', 'Alluviaux, riches en carbonate de calcium'],
      ['Vignoble', 'Plus de 100 ha en propriété'],
      ['Conduite', 'En espalier'],
      ['Culture', 'En conversion biologique'],
      ['Vinification', 'Macarena Giménez'],
      ['Conseil', 'Alberto Antonini']
    ],
    sections: [
      {
        titre: 'Le terroir de Gualtallary',
        html: [
          "Gualtallary est un secteur viticole de Tupungato, dans la Valle de Uco (province de Mendoza, Argentine), où les vignes s'étagent entre 1250 et 1600 mètres d'altitude sur des sols alluviaux riches en carbonate de calcium.",
          "Gualtallary incarne le front pionnier de la viticulture argentine, sur l'un des secteurs les plus prisés de Mendoza, juste en face des parcelles de Catena Zapata. L'altitude et les sols alluviaux, à forte teneur en carbonate de calcium, y donnent des vins tendus, salins, à l'acidité franche&nbsp;: un profil qui tranche avec le Malbec solaire auquel l'Argentine est souvent réduite.",
      "Pour situer la Valle de Uco dans le vignoble de Mendoza, lisez <a href=\"/chroniques/vin-de-mendoza\">notre chronique sur le vin de Mendoza</a>, et pour le grand blanc du domaine, <a href=\"/chroniques/torrontes-vin-blanc-argentin\">notre chronique sur le Torrontés</a>."
        ]
      },
      {
        titre: 'Le domaine',
        html: [
          "Le domaine compte plus de 100 hectares de vignoble en propriété, conduits en espalier, et s'est engagé dans la conversion en viticulture biologique."
        ]
      },
      {
        titre: 'Au chai',
        html: [
          "La vinification est signée Macarena Giménez, épaulée par les conseils du vigneron italien Alberto Antonini, référence internationale de la viticulture d'altitude."
        ]
      }
    ],
    aVenir: [
      { nom: 'Altus Torrontés', millesime: 2026, cepages: '100 % Torrontés', prix: 1500 },
      { nom: 'Altus Reserva Malbec', millesime: 2026, cepages: '100 % Malbec', prix: 1500 },
      { nom: 'Gran Chardonnay', millesime: 2024, cepages: '100 % Chardonnay', prix: 2400 }
    ]
  },
  // Prochain domaine : la sélection des cuvées est en cours (selection: true). Pas encore de vins ni d'aVenir ;
  // la page du domaine, le catalogue et la page pros l'annoncent. Faits repris du site de la bodega
  // (bodegahcanale.com : nosotros, terroir) et de Forbes Argentina (septembre 2024) pour les vieilles vignes.
  'humberto-canale': {
    slug: 'humberto-canale',
    nom: 'Humberto Canale',
    appellation: 'Patagonie',
    region: 'Río Negro',
    pays: 'AR',
    lieu: 'General Roca, Río Negro, Patagonie',
    schemaId: 'https://andivino.fr/#humberto-canale',
    page: '/vins/humberto-canale',
    maj: '2026-12-02',
    selection: true,
    seo: {
      title: 'Humberto Canale, bodega de Patagonie depuis 1909 | Andivino',
      description: "Humberto Canale, fondée en 1909 dans le Haut-Valle du Río Negro, la plus ancienne bodega de Patagonie : 160 ha, Riesling de 1937, Sémillon de 1942."
    },
    accroche: 'La plus ancienne bodega de Patagonie, depuis 1909',
    leadHtml: "<strong>Humberto Canale</strong> est la plus ancienne bodega de Patagonie&nbsp;: fondée en 1909 près de General Roca, dans le Haut-Valle du Río Negro, la première à s'y être implantée et la plus prestigieuse. Andivino en importera bientôt trois cuvées&nbsp;: l'Old Vineyard Riesling, issu de vignes de 1937, le Gran Reserva Pinot Noir et l'Estate 1909 Sauvignon Blanc.",
    logo: { src: '/assets/images/logo-humberto-canale-300.webp', width: 300, height: 275, alt: 'Monogramme HC de la bodega Humberto Canale' },
    // Photo de la bodega (son site, page Terroir) : les vieilles vignes de Sémillon de 1942, Finca Milagros.
    image: { src: '/assets/images/banque/humberto-canale-vieilles-vignes-semillon-1942.webp', width: 2000, height: 855, cadrage: 'gauche', alt: "Vieilles vignes de Sémillon de Humberto Canale, panneau « Old Vines, Finca Milagros, Sémillon, 5,3 ha, 1942 », rideau de peupliers du Haut-Valle du Río Negro" },
    // Photos d'attente tirées de la banque d'images (pas du domaine) : à remplacer par celles de la bodega.
    galerie: [
      { src: '/assets/images/banque/maison-finca-neige-eolienne.webp', width: 2000, height: 1333, alt: 'Maison de finca sous la neige, éolienne en fer et peupliers dénudés' },
      { src: '/assets/images/banque/sarment-vigne-contre-jour-soleil.webp', width: 2000, height: 1336, alt: 'Sarment de vigne à contre-jour devant le soleil couchant' }
    ],
    faits: [
      ['Lieu', 'À 8 km de General Roca, Río Negro'],
      ['Fondation', '1909, première bodega de Patagonie'],
      ['Latitude', '39° Sud'],
      ['Climat', 'Continental désertique, 180 à 200 mm de pluie par an'],
      ['Sols', 'Alluviaux, limoneux, veines calcaires'],
      ['Irrigation', 'Eau de fonte des Andes, par gravité'],
      ['Vignoble', '160 ha'],
      ['Vieilles vignes', 'Riesling 1937, Sémillon 1942'],
      ['Direction', 'Guillermo Barzi, petit-neveu du fondateur'],
      ['Œnologue', 'Horacio Bibiloni']
    ],
    sections: [
      {
        titre: 'La première bodega de Patagonie',
        html: [
          "Au début du XX<sup>e</sup>&nbsp;siècle, l'ingénieur Humberto Canale, arrivé de Gênes, prend part au grand chantier d'irrigation du Haut-Valle du Río Negro mené par l'ingénieur Luis A. Huergo. En 1909, il s'installe sur ces terres nouvellement irriguées, à quelques kilomètres de General Roca, et y plante vignes et arbres fruitiers&nbsp;: c'est la première bodega de Patagonie, et aujourd'hui la plus ancienne."
        ],
        portrait: { src: '/assets/images/banque/humberto-canale-archives-fondation.webp', width: 666, height: 444, alt: "Photographie d'archive sépia de trois hommes en costume et moustache, au temps de la fondation de la bodega Humberto Canale", legende: "Photographie d'archive de la bodega, au temps de sa fondation" }
      },
      {
        titre: 'Une maison familiale',
        html: [
          "Plus d'un siècle plus tard, Humberto Canale reste la maison la plus historique et la plus prestigieuse de Patagonie, et toujours familiale&nbsp;: elle est dirigée par Guillermo Barzi, propriétaire du domaine et petit-neveu du fondateur, avec Horacio Bibiloni comme œnologue. Le Sémillon, le Pinot Noir et le Merlot sont ses cépages emblématiques."
        ],
        portrait: { src: '/assets/images/banque/guillermo-barzi-humberto-canale-cave.webp', width: 1600, height: 1169, alt: 'Guillermo Barzi, propriétaire et directeur de Humberto Canale, hume un verre de vin rouge dans la cave à barriques du domaine', legende: 'Guillermo Barzi, propriétaire et directeur du domaine, petit-neveu de Humberto Canale' }
      },
      {
        titre: 'Le terroir du Río Negro',
        html: [
          "Le Haut-Valle du Río Negro se trouve en Patagonie, à 39° de latitude sud. Le climat y est continental et désertique&nbsp;: 180 à 200&nbsp;mm de pluie par an, des vents d'ouest secs, constants et frais, et de grands écarts de température entre le jour et la nuit, surtout dans les semaines qui précèdent les vendanges.",
          "Les sols, alluviaux, se sont formés il y a environ cinq millions d'années&nbsp;: des limons mêlés d'argile et de sable, traversés de fines veines calcaires. La vigne est irriguée par gravité, par des canaux qui amènent l'eau de fonte des Andes portée par le Limay et le Neuquén, les deux rivières qui forment le Río Negro.",
          "Pour tout savoir sur ce vignoble, lisez <a href=\"/chroniques/vin-de-patagonie\">notre chronique sur le vin de Patagonie</a>, et pour situer la Patagonie parmi les régions d'Argentine, <a href=\"/chroniques/vin-argentin-guide\">notre guide du vin argentin</a>."
        ]
      },
      {
        titre: 'Les vieilles vignes',
        html: [
          "Sur 160&nbsp;hectares de vignes poussent Pinot Noir, Merlot, Malbec, Cabernet Franc, Cabernet Sauvignon, Sémillon, Sauvignon Blanc et Riesling. Les plus anciennes parcelles datent de 1937 pour le Riesling et de 1942 pour le Sémillon&nbsp;; elles donnent la gamme Old Vineyard du domaine."
        ]
      }
    ],
    aVenir: []
  }
};

module.exports = { DOMAINES };
