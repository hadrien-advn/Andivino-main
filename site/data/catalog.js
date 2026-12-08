// Prix et noms Stripe dérivés de data/wines.js (source unique des cuvées).
const { WINES, STATUTS } = require('./wines');
const { COFFRET, coffretOuvert } = require('./coffret');
const PRODUCTS = Object.freeze(Object.fromEntries([...WINES
  .filter((w) => STATUTS[w.statut].achetable)
  .map((w) => [w.id, Object.freeze({
    id: w.id,
    name: w.nomStripe,
    // Nom lisible (accents compris) repris dans la description du paiement Stripe et sur le reçu.
    label: w.nomComplet,
    unitAmount: w.prix,
    // Précommande : payée à la commande, remise à l'arrivée des bouteilles (arrivee, AAAA-MM-JJ).
    preorder: w.statut === 'precommande',
    arrivee: w.statut === 'precommande' ? w.arrivee : null,
    // Rupture de stock : commande acceptée, livrée après Noël (mention sur Stripe et dans le CRM).
    rupture: w.statut === 'rupture',
    bottles: 1
  })]),
  // Coffret de Noël (data/coffret.js) : trois bouteilles pour le prix de deux, jusqu'à sa date de fin.
  [COFFRET.id, Object.freeze({
    id: COFFRET.id,
    name: COFFRET.nomStripe,
    label: COFFRET.label,
    unitAmount: COFFRET.prix,
    preorder: false,
    arrivee: null,
    bottles: COFFRET.bouteilles,
    coffret: true
  })]]));

// Le retrait en degustation n'est plus propose (novembre 2026).
const SHIPPING_MODES = Object.freeze({
  'main-propre': 'Remise en main propre',
  relais: 'Point relais'
});
// La livraison a domicile est retiree le 3 decembre 2026 (choix d'Hadrien) : pas assez de donnees fiables sur son
// cout. Point relais seulement, en plus de la remise en main propre.

// Expedition en France metropolitaine (hors Corse), au depart de Paris. Tarifs TTC en centimes par
// tranche de bouteilles. Expedition et remise en main propre sont offertes quand le panier (vins
// seuls) depasse FREE_SHIPPING_ABOVE.
// Tranches calees sur les paliers de poids Mondial Relay pro (decembre 2026) : 1-2 bouteilles tiennent sous 4 kg,
// 3-6 sous 10 kg, 7-12 sous 25 kg ; 13 et plus partent en deux colis. Meme frais de 3 a 6 bouteilles : la grille
// pousse vers le carton de 6. Prix = tarif Mondial Relay pro HT (0-9 colis/mois) + emballage (cartons achetes par
// 100, scotch, etiquette), TVA comprise, + 2 EUR par tranche pour ne jamais perdre d'argent (choix d'Hadrien,
// 3 decembre 2026). 7 bouteilles et plus depassent en pratique 300 EUR, donc offerts.
// Meme grille dans assets/js/checkout.js, pages/legal-cgv.html et la page /livraisons du pilotage (tranches).
const SHIPPING_TIERS = Object.freeze({
  relais: [
    { max: 2, amount: 1200 },
    { max: 6, amount: 2000 },
    { max: 12, amount: 3000 },
    { max: Infinity, amount: 5200 }
  ]
});
const FREE_SHIPPING_ABOVE = 30000;

// Codes promo de la page commande, vérifiés ici (le navigateur ne connaît pas la liste : /api/promo).
// mainPropreOfferte : la remise en main propre (Paris et petite couronne) passe à 0 €. Créé le 8 décembre 2026.
const PROMO_CODES = Object.freeze({
  MAINPROPRE: Object.freeze({ code: 'MAINPROPRE', label: 'Remise en main propre offerte', mainPropreOfferte: true })
});

// Code saisi → code connu, null si vide ; erreur s'il est inconnu.
function promoFromCode(raw) {
  const code = String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!code) return null;
  const promo = PROMO_CODES[code];
  if (!promo) throw new Error('Ce code promo n\'existe pas.');
  return promo;
}

function shippingAmount(mode, bottleCount, postalCode = '', subtotal = 0) {
  if (!Object.prototype.hasOwnProperty.call(SHIPPING_MODES, mode)) {
    throw new Error('Mode de livraison invalide.');
  }

  const cp = String(postalCode).trim();

  if (mode === 'main-propre') {
    if (!/^(75|92|93|94)\d{3}$/.test(cp)) {
      throw new Error('La remise en main propre est limitee a Paris et petite couronne.');
    }
    return subtotal > FREE_SHIPPING_ABOVE ? 0 : 500;
  }

  if (!/^\d{5}$/.test(cp) || /^(20|97|98)/.test(cp)) {
    throw new Error("L'expedition est limitee a la France metropolitaine, hors Corse. Pour une autre destination, ecrivez-nous a contact@andivino.fr.");
  }
  if (subtotal > FREE_SHIPPING_ABOVE) {
    return 0;
  }
  return SHIPPING_TIERS[mode].find((tier) => bottleCount <= tier.max).amount;
}

function buildOrder(cart, shipping, customer = {}, promoCode = '') {
  const promo = promoFromCode(promoCode);
  if (!Array.isArray(cart) || cart.length === 0) {
    throw new Error('Le panier est vide.');
  }
  if (cart.length > 10) {
    throw new Error('Le panier contient trop de lignes.');
  }

  const lineItems = cart.map((item) => {
    const product = PRODUCTS[item.id];
    const qty = Number(item.qty);

    if (!product) throw new Error('Produit inconnu.');
    if (product.coffret && !coffretOuvert()) throw new Error("Le coffret de Noël n'est plus disponible.");
    if (!Number.isInteger(qty) || qty < 1 || qty > 36) {
      throw new Error('Quantite invalide.');
    }

    return {
      id: product.id,
      name: product.name,
      qty,
      unitAmount: product.unitAmount,
      amount: product.unitAmount * qty
    };
  });

  // Une commande qui contient une précommande est remise en une fois, à l'arrivée de la dernière cuvée.
  const preorderItems = lineItems.filter((item) => PRODUCTS[item.id].preorder);
  const preorder = preorderItems.length
    ? { arrivee: preorderItems.map((item) => PRODUCTS[item.id].arrivee).sort().pop(), ids: preorderItems.map((item) => item.id) }
    : null;

  // Un coffret compte pour ses trois bouteilles dans la grille d'expédition.
  const bottleCount = lineItems.reduce((sum, item) => sum + item.qty * (PRODUCTS[item.id].bottles || 1), 0);
  const coffrets = lineItems.filter((item) => PRODUCTS[item.id].coffret).reduce((sum, item) => sum + item.qty, 0);
  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  // Le tarif est toujours calculé : il vérifie aussi le code postal, même quand un code promo l'annule.
  const shippingBase = shippingAmount(shipping, bottleCount, customer.cp, subtotal);
  const shippingTotal = promo && promo.mainPropreOfferte && shipping === 'main-propre' ? 0 : shippingBase;
  const amount = subtotal + shippingTotal;

  if (amount < 50) {
    throw new Error('Montant de commande invalide.');
  }

  return {
    currency: 'eur',
    amount,
    subtotal,
    shippingAmount: shippingTotal,
    shippingMode: shipping,
    shippingLabel: SHIPPING_MODES[shipping],
    bottleCount,
    coffrets,
    lineItems,
    preorder,
    promo: promo ? promo.code : null
  };
}

module.exports = {
  PRODUCTS,
  SHIPPING_MODES,
  SHIPPING_TIERS,
  FREE_SHIPPING_ABOVE,
  promoFromCode,
  buildOrder
};
