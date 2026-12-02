// Coffret de Noël (data/coffret.js) côté navigateur, partagé par le panier latéral (cart.js), la page commande
// (checkout.js) et la page /vin-de-noel.
// - normaliser(panier) : tant que l'offre est ouverte, une Poesía 2014 et une Cuvée Hélène 2016 forment un coffret
//   (même prix, le Clos des Andes 2017 en plus, offert) ; si l'offre est close, un coffret redevient ses deux vins.
// - message(panier) : le mot de Noël du panier (coffret formé, ou la cuvée qui manque pour l'obtenir).
// L'état de l'offre (date et stock, jamais affiché) vient de /api/coffret ; tant qu'il n'est pas connu, rien ne bouge.
(function () {
  var vins = Array.isArray(window.ANDIVINO_WINES) ? window.ANDIVINO_WINES : [];
  var c = vins.filter(function (w) { return w.coffret; })[0];
  if (!c) return;
  var ID = c.id;
  var A = c.coffret.achetes;
  var FIN = Date.parse(c.coffret.fin);
  var etat = { ouvert: Date.now() <= FIN ? null : false };
  var nomDe = function (id) { var w = vins.filter(function (x) { return x.id === id; })[0]; return w ? w.nom.replace(/^Poesía — /, '') + (w.millesime ? ' ' + w.millesime : '') : id; };

  function quantites(panier) {
    var q = {};
    panier.forEach(function (l) { q[l.id] = (q[l.id] || 0) + (Number(l.qty) || 0); });
    return q;
  }

  // Renvoie { panier, change } ; l'ordre des lignes est gardé, le coffret prend la place de la première des deux.
  function normaliser(panier) {
    if (!Array.isArray(panier)) return { panier: [], change: false };
    var q = quantites(panier);
    var avant = JSON.stringify(q);
    if (etat.ouvert === false && q[ID]) {
      A.forEach(function (id) { q[id] = (q[id] || 0) + q[ID]; });
      q[ID] = 0;
    } else if (etat.ouvert === true) {
      var n = Math.min(q[A[0]] || 0, q[A[1]] || 0);
      if (n > 0) { q[A[0]] -= n; q[A[1]] -= n; q[ID] = (q[ID] || 0) + n; }
    }
    if (JSON.stringify(q) === avant) return { panier: panier, change: false };
    var ordre = [];
    var poser = function (id) { if (ordre.indexOf(id) === -1) ordre.push(id); };
    panier.forEach(function (l) {
      if (A.indexOf(l.id) !== -1 && q[ID]) poser(ID);
      if (l.id === ID && !q[ID]) { A.forEach(poser); return; }
      poser(l.id);
    });
    A.concat([ID]).forEach(function (id) { if (q[id]) poser(id); });
    return { panier: ordre.filter(function (id) { return q[id] > 0; }).map(function (id) { return { id: id, qty: q[id] }; }), change: true };
  }

  // { type: 'coffret' } quand un coffret est au panier ; { type: 'manque', id, avec } quand une seule des deux cuvées
  // y est ; null sinon (ou offre close, ou état encore inconnu).
  function message(panier) {
    if (etat.ouvert !== true) return null;
    var q = quantites(panier || []);
    if (q[ID]) return { type: 'coffret' };
    var a = q[A[0]] || 0, b = q[A[1]] || 0;
    if (a && !b) return { type: 'manque', id: A[1], avec: A[0] };
    if (b && !a) return { type: 'manque', id: A[0], avec: A[1] };
    return null;
  }

  function html(m) {
    if (!m) return '';
    if (m.type === 'coffret') {
      return '<p class="noel-t">Joyeux Noël</p><p class="noel-p">Votre Poesía 2014 et votre Cuvée Hélène 2016 forment le coffret de Noël&nbsp;: le Clos des Andes 2017 vous est offert.</p>';
    }
    return '<p class="noel-t">Offert pour Noël</p><p class="noel-p">Ajoutez la ' + nomDe(m.id) + '&nbsp;: avec votre ' + nomDe(m.avec) + ', le Clos des Andes 2017 vous est offert.</p>' +
      '<button type="button" class="noel-btn" data-noel-ajout="' + m.id + '">Ajouter la ' + nomDe(m.id) + '</button>';
  }

  window.AndivinoCoffret = { id: ID, etat: etat, normaliser: normaliser, message: message, html: html };

  function signaler() {
    document.documentElement.classList.toggle('noel-ouvert', etat.ouvert === true);
    document.documentElement.classList.toggle('noel-clos', etat.ouvert === false);
    try { window.dispatchEvent(new CustomEvent('andivino:coffret', { detail: etat.ouvert })); } catch (e) {}
  }
  if (etat.ouvert === false) { signaler(); return; }
  fetch('/api/coffret', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { etat.ouvert = !!(d && d.ouvert); signaler(); })
    .catch(function () { etat.ouvert = Date.now() <= FIN; signaler(); });
})();
