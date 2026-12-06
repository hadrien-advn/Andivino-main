// Modes de livraison annoncés à Google (balisage Product dans lib/product-page.js et flux Merchant Center
// dans lib/merchant-feed.js), dérivés de la grille de data/catalog.js : tarif de la première tranche
// (1 à 2 bouteilles). La gratuité au-delà de FREE_SHIPPING_ABOVE et les tranches suivantes se règlent
// dans les paramètres de livraison de Merchant Center. Délais : CGV art. 6 (main propre : « sous 7 jours »).
const { SHIPPING_TIERS, FREE_SHIPPING_ABOVE } = require('../data/catalog');

const PARIS = ['75', '92', '93', '94'];
// Pas d'expédition en Corse (20) ni outre-mer (97, 98).
const EXCLUS = ['20', '97', '98'];

const SHIPPING_OPTIONS = Object.freeze([
  { id: 'main-propre', service: 'Remise en main propre', price: 500, prefixes: PARIS, transit: [1, 7] },
  { id: 'relais', service: 'Point relais', price: SHIPPING_TIERS.relais[0].amount, prefixes: null, transit: [3, 5] }
]);

// Politique de livraison de l'organisation (schema.org ShippingService, publiée sur l'accueil avec l'Organization) :
// grille du point relais par nombre de bouteilles, offerte au-delà de FREE_SHIPPING_ABOVE (strictement, comme
// data/catalog.js). Les offres des fiches y renvoient par son @id (OfferShippingDetails.hasShippingService), seule
// forme de référence documentée par Google. La remise en main propre (Paris, codes postaux) et l'exclusion de la
// Corse ne s'y expriment pas : Google ne prend les codes postaux qu'en Australie, au Canada et aux États-Unis.
// Elles restent dans le flux Merchant Center (lib/merchant-feed.js).
const SHIPPING_SERVICE_ID = 'https://andivino.fr/#livraison';
const euros = (cents) => Number((cents / 100).toFixed(2));
function shippingServiceLd() {
  const fr = { '@type': 'DefinedRegion', addressCountry: 'FR' };
  const seuil = euros(FREE_SHIPPING_ABOVE);
  let min = 1;
  const tranches = SHIPPING_TIERS.relais.map((t) => {
    const c = {
      '@type': 'ShippingConditions',
      shippingDestination: fr,
      numItems: { '@type': 'QuantitativeValue', minValue: min, ...(t.max ? { maxValue: t.max } : {}) },
      orderValue: { '@type': 'MonetaryAmount', maxValue: seuil, currency: 'EUR' },
      shippingRate: { '@type': 'MonetaryAmount', value: euros(t.amount), currency: 'EUR' }
    };
    min = (t.max || 0) + 1;
    return c;
  });
  return {
    '@type': 'ShippingService',
    '@id': SHIPPING_SERVICE_ID,
    name: 'Livraison en point relais',
    fulfillmentType: 'https://schema.org/FulfillmentTypeCollectionPoint',
    shippingConditions: [
      ...tranches,
      {
        '@type': 'ShippingConditions',
        shippingDestination: fr,
        orderValue: { '@type': 'MonetaryAmount', minValue: euros(FREE_SHIPPING_ABOVE + 1), currency: 'EUR' },
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EUR' }
      }
    ]
  };
}
// Bloc JSON-LD ajouté à l'accueil : complète l'Organization (même @id) avec sa politique de livraison.
const shippingServiceScript = () => `<script type="application/ld+json">\n${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://andivino.fr/#organization',
  hasShippingService: shippingServiceLd()
}, null, 2)}\n</script>`;

module.exports = { SHIPPING_OPTIONS, PARIS, EXCLUS, SHIPPING_SERVICE_ID, shippingServiceLd, shippingServiceScript };
