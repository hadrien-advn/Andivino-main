// Coffret de Noël 2026 : une Poesía 2014 et une Cuvée Hélène 2016 (81 €), le Clos des Andes 2017 offert.
// Vendu comme un produit (data/catalog.js), jusqu'au 12 décembre 2026 à minuit (heure de Paris), dans la limite
// de STOCK coffrets payés, comptés dans Stripe (server.js, coffretsVendus). Le stock n'est jamais affiché.
// Le panier regroupe de lui-même une 2014 et une 2016 en coffret (assets/js/coffret.js). Le CRM reçoit les trois
// bouteilles (composition), le Clos des Andes à 0 €, pour sortir le stock.
const COFFRET = Object.freeze({
  id: 'coffret-noel-2026',
  nom: 'Coffret de Noël',
  nomStripe: 'Coffret de Noel Andivino',
  label: 'Coffret de Noël (Poesía 2014, Cuvée Hélène 2016, Clos des Andes 2017 offert)',
  prix: 8100,
  bouteilles: 3,
  // Les deux cuvées achetées, puis la cuvée offerte (prix 0).
  composition: Object.freeze([
    Object.freeze({ id: 'poesia-2014', prix: 4500 }),
    Object.freeze({ id: 'helene-2016', prix: 3600 }),
    Object.freeze({ id: 'clos-2017', prix: 0 })
  ]),
  achetes: Object.freeze(['poesia-2014', 'helene-2016']),
  offert: 'clos-2017',
  // Prévu jusqu'au 12 décembre, arrêté le 7 décembre 2026 : plus de Cuvée Hélène 2016 en stock.
  // Une date passée ferme tout : vente refusée par le serveur, encarts retirés, paniers défaits (coffret.js).
  fin: '2026-12-07T00:00:00+01:00',
  stock: 10,
  page: '/vin-de-noel',
  image: { src: '/assets/images/coffret-noel-2026.webp', width: 1600, height: 1067, alt: 'Coffret de Noël Andivino : Poesía 2014, Cuvée Hélène 2016 et Clos des Andes 2017 de la Bodega Poesía' }
});

const coffretOuvert = (now = Date.now()) => now <= Date.parse(COFFRET.fin);

module.exports = { COFFRET, coffretOuvert };
