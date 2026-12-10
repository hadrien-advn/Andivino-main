const STORE='andivino_v1';
const IMAGE_BASE_URL = new URL('../images/', document.currentScript.src).href;
// Cuvées : window.ANDIVINO_WINES (/assets/js/wines-data.js, généré depuis data/wines.js) ; liste ci-dessous en secours.
const WINE_PAGES={'clos-2017':'/vins/bodega-poesia/clos-des-andes-2017','helene-2016':'/vins/bodega-poesia/cuvee-helene-2016','poesia-2014':'/vins/bodega-poesia/poesia-2014'};
(window.ANDIVINO_WINES||[]).forEach(function(w){WINE_PAGES[w.id]=w.url;});
const DEF={wines:[
  {id:'clos-2017',nom:'Clos des Andes',millesime:2017,prix:22,reduction:0,bodega:'Bodega Poesía',appellation:'Luján de Cuyo, Mendoza',cepages:'100\u00a0% Malbec, vendanges manuelles',superficie:'2 ha plantés en 1935',sol:'Sablo-argileux',fermentation:'Inox et fûts de chêne',elevage:'12 mois',garde:'15 ans',dispo:true,description:"Le Clos des Andes dévoile un bouquet ample et expressif, marqué par des arômes de cerise noire mûre et de cassis, relevés d'une subtile note de chocolat noir."},
  {id:'helene-2016',nom:'Poesía — Cuvée Hélène',millesime:2016,prix:36,reduction:0,bodega:'Bodega Poesía',appellation:'Luján de Cuyo, Mendoza',cepages:'60\u00a0% Malbec, 40\u00a0% Cabernet Sauvignon, vendanges manuelles',superficie:'1 ha planté en 1935',sol:'Sablo-argileux',fermentation:'Inox et fûts de chêne',elevage:'18 à 24 mois',garde:'25 ans',dispo:true,description:"D'une robe rouge sombre et brillante, le vin offre un nez subtil et complexe de framboise noire, moka et espresso."},
  {id:'poesia-2014',nom:'Poesía',millesime:2014,prix:45,reduction:0,bodega:'Bodega Poesía',appellation:'Luján de Cuyo, Mendoza',cepages:'60\u00a0% Malbec, 40\u00a0% Cabernet Sauvignon, vendanges manuelles',superficie:'13 ha plantés en 1935',sol:'Sablo-argileux',fermentation:'Inox et fûts de chêne',elevage:'24 mois',garde:'25 ans',dispo:true,description:"Poesía s'exprime avec distinction et profondeur à travers une robe rouge rubis intense."}
],degustations:[],chroniques:[],cart:[]};
if(Array.isArray(window.ANDIVINO_WINES)&&window.ANDIVINO_WINES.length)DEF.wines=window.ANDIVINO_WINES.filter(function(w){return w.achetable!==false;});

function getData(){try{const r=localStorage.getItem(STORE);const d=r?JSON.parse(r):{};return{wines:DEF.wines,degustations:DEF.degustations,chroniques:DEF.chroniques,cart:d.cart||[]};}catch(e){return JSON.parse(JSON.stringify(DEF));}}
function saveData(d){try{localStorage.setItem(STORE,JSON.stringify(d));}catch(e){}}
if(!localStorage.getItem(STORE))saveData(JSON.parse(JSON.stringify(DEF)));
function calcPrix(w){if(!w.reduction)return w.prix;return parseFloat((w.prix*(1-w.reduction/100)).toFixed(2));}
function fmtPrix(n){return n.toFixed(2).replace('.',',');}
function getCart(){return getData().cart||[];}
function saveCart(c){const d=getData();d.cart=c;saveData(d);}

function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.style.opacity='1';setTimeout(()=>t.style.opacity='0',2400);}

var BOTTLE_IMGS={
  'clos-2017': IMAGE_BASE_URL + 'bout-cda.webp',
  'helene-2016': IMAGE_BASE_URL + 'bout-helene-2016.webp',
  'poesia-2014': IMAGE_BASE_URL + 'bout-poesia.webp'
};
(window.ANDIVINO_WINES||[]).forEach(function(w){if(w.image)BOTTLE_IMGS[w.id]=w.image;});
function bottleSVG(id,h){
  if(!h)h=100;
  // ── Images réelles ──
  var imgs=BOTTLE_IMGS;
  if(imgs[id]){
    return '<img src="'+imgs[id]+'" alt="" height="'+h+'" class="bottle-img">';
  }
  var caps={clos2017:'#2A2016',helene2016:'#6E1828',poesia2014:'#C4A44A'};
  var labs={clos2017:'#B89A55',helene2016:'#D4BC7A',poesia2014:'#C4A44A'};
  var ki=id.replace(/-/g,'');
  var cap=caps[ki]||'#2A2016';var lab=labs[ki]||'#C4A44A';
  var sw=Math.round(h*0.29);
  return '<svg viewBox="0 0 56 200" width="'+sw+'" height="'+h+'" xmlns="http://www.w3.org/2000/svg">'
    +'<path d="M19 68 Q15 82 14 102 L14 172 Q14 184 23 184 L33 184 Q42 184 42 172 L42 102 Q41 82 37 68 Z" fill="#14100C"/>'
    +'<path d="M22 54 Q20 62 19 68 L37 68 Q36 62 34 54 Z" fill="#1E1610"/>'
    +'<rect x="24" y="19" width="8" height="35" rx="1" fill="#14100C"/>'
    +'<rect x="23" y="11" width="10" height="14" rx="1.5" fill="'+cap+'"/>'
    +'<rect x="15.5" y="100" width="25" height="56" rx="1" fill="'+lab+'" opacity=".93"/>'
    +'<ellipse cx="28" cy="183" rx="14" ry="3" fill="rgba(0,0,0,.28)"/>'
    +'</svg>';
}

// quantities (per-product, separate from persistent cart)
const QTY = {};

// Coffret de Noël (coffret.js) : une Poesía 2014 et une Cuvée Hélène 2016 deviennent un coffret (ou l'inverse si
// l'offre est close). Renvoie vrai si le panier a changé.
function normaliserPanier(){
  if(!window.AndivinoCoffret)return false;
  const r=window.AndivinoCoffret.normaliser(getCart());
  if(!r.change)return false;
  saveCart(r.panier);
  Object.keys(QTY).forEach(k=>{delete QTY[k];});
  r.panier.forEach(ci=>{QTY[ci.id]=ci.qty;});
  return true;
}

function renderProducts(){
  const {wines}=getData();
  normaliserPanier();
  const cart=getCart();
  // init QTY from cart
  cart.forEach(ci=>{QTY[ci.id]=ci.qty;});
  // ?ajout=<id> depuis une fiche vin : ajoute 1 bouteille si absente du panier
  // ?ajout=<id>&qte=<n> depuis le formulaire d'une fiche vin : fixe la quantité choisie (1 à 36).
  const params=new URLSearchParams(location.search);
  const ajout=params.get('ajout');
  const qte=parseInt(params.get('qte'),10);
  if(ajout&&wines.some(w=>w.id===ajout)){
    if(qte>=1&&qte<=36){QTY[ajout]=qte;const c=getCart().filter(x=>x.id!==ajout);c.push({id:ajout,qty:qte});saveCart(c);}
    else if(!QTY[ajout]){QTY[ajout]=1;const c=getCart();c.push({id:ajout,qty:1});saveCart(c);}
    history.replaceState(null,'',location.pathname);
  }
  const list=document.getElementById('prodList');if(!list)return;
  // Une cuvée retirée de la vente (ou inconnue) ne reste pas dans le panier.
  const vendues=getCart().filter(ci=>wines.some(w=>w.id===ci.id));
  if(vendues.length!==getCart().length){saveCart(vendues);Object.keys(QTY).forEach(id=>{if(!vendues.some(ci=>ci.id===id))delete QTY[id];});}
  // Seules les cuvées du panier sont affichées, dans l'ordre où elles y ont été mises. Une ligne ne descend pas
  // à 0 : à 1, « − » propose de retirer l'article (confirmQuitter), puis la ligne disparaît.
  const ordered=vendues.map(ci=>wines.find(w=>w.id===ci.id));
  const autres='<a class="prod-more" href="/vins-argentins">'+(ordered.length?'Ajouter une autre cuvée':'Choisir nos vins')+'<span aria-hidden="true"> →</span></a>';
  if(!ordered.length){
    list.innerHTML='<div class="prod-empty"><p>Votre panier est vide.</p>'+autres+'</div>';
    updateCart();
    return;
  }
  list.innerHTML=ordered.map(w=>{
    const p=calcPrix(w);const hr=w.reduction>0;const qty=QTY[w.id]||0;
    return `<div class="prod-item${qty>0?' is-chosen':''}" id="pi-${w.id}">
      <div class="prod-bottle">${bottleSVG(w.id,76)}</div>
      <div class="prod-info">
        <div class="pv">${w.millesime}${hr?`<span class="badge-promo">-${w.reduction}%</span>`:''}${w.statut==='precommande'&&w.arrivee?`<span class="badge-pre">Précommande · arrivée ${moisArrivee(w.arrivee)}</span>`:''}${w.statut==='rupture'?'<span class="badge-pre">Livré après Noël</span>':''}</div>
        <a class="pn" href="${WINE_PAGES[w.id]}">${w.nom}</a>
        <div class="pb">${w.bodega}</div>
      </div>
      <div class="prod-right">
        <div class="prod-px">
          ${hr?`<span class="prod-px-old">${fmtPrix(w.prix)} €</span>`:''}
          <div class="prod-px-val">${fmtPrix(p)} €</div>
          <span class="prod-px-lbl">${w.coffret?'TTC le coffret':'TTC / btl'}</span>
        </div>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" data-wine-id="${w.id}" data-delta="-1" aria-label="${qty<=1?`Retirer ${w.nom} du panier`:`Une de moins : ${w.nom}`}">−</button>
          <span class="qty-val" id="qv-${w.id}" aria-live="polite">${qty}</span>
          <button type="button" class="qty-btn" data-wine-id="${w.id}" data-delta="1" aria-label="Ajouter une bouteille de ${w.nom}">+</button>
        </div>
      </div>
    </div>`;
  }).join('')+autres;
  list.querySelectorAll('.qty-btn').forEach(btn=>{
    btn.addEventListener('click',()=>changeQty(btn.dataset.wineId, parseInt(btn.dataset.delta,10)));
  });
  updateCart();
}

// À 1, « − » ne met pas la ligne à 0 : le compteur laisse place à « Retirer l'article » et « Annuler ».
function confirmQuitter(id){
  const item=document.getElementById('pi-'+id);if(!item)return;
  const ctrl=item.querySelector('.qty-ctrl');if(!ctrl||item.querySelector('.qty-confirm'))return;
  const {wines}=getData();const w=wines.find(x=>x.id===id);
  const box=document.createElement('div');
  box.className='qty-confirm';box.setAttribute('role','group');box.setAttribute('aria-label','Retirer '+(w?w.nom:'cet article')+' du panier ?');
  box.innerHTML='<button type="button" class="qc-oui">Retirer</button><button type="button" class="qc-non">Annuler</button>';
  ctrl.hidden=true;ctrl.after(box);
  const fermer=()=>{box.remove();ctrl.hidden=false;ctrl.querySelector('[data-delta="-1"]').focus();};
  box.querySelector('.qc-non').addEventListener('click',fermer);
  box.addEventListener('keydown',e=>{if(e.key==='Escape')fermer();});
  box.querySelector('.qc-oui').addEventListener('click',()=>retirer(id));
  box.querySelector('.qc-oui').focus();
}
function retirer(id){
  delete QTY[id];
  const {wines}=getData();const c=[];
  wines.forEach(w=>{if(QTY[w.id]>0)c.push({id:w.id,qty:QTY[w.id]});});
  saveCart(c);normaliserPanier();renderProducts();resetPaymentElement();
  const t=document.querySelector('#prodList .qty-btn, #prodList .prod-more');if(t)t.focus();
}

function changeQty(id,delta){
  if(delta<0&&(QTY[id]||0)<=1){confirmQuitter(id);return;}
  QTY[id]=(QTY[id]||0)+delta;
  if(QTY[id]<0)QTY[id]=0;
  document.getElementById('qv-'+id).textContent=QTY[id];
  const moins=document.querySelector('#pi-'+id+' [data-delta="-1"]');
  if(moins){const n=(getData().wines.find(x=>x.id===id)||{}).nom||'';moins.setAttribute('aria-label',QTY[id]<=1?'Retirer '+n+' du panier':'Une de moins : '+n);}
  document.getElementById('pi-'+id).classList.toggle('is-chosen',QTY[id]>0);
  // save to cart
  const c=[];
  const {wines}=getData();
  wines.forEach(w=>{if(QTY[w.id]>0)c.push({id:w.id,qty:QTY[w.id]});});
  saveCart(c);
  // Les deux cuvées du coffret réunies (ou séparées) : la liste est redessinée.
  if(normaliserPanier())renderProducts();
  else updateCart();
  resetPaymentElement();
}

function updateCart(){
  const {wines}=getData();const c=getCart();
  const lines=document.getElementById('cartLines');
  const totalEl=document.getElementById('cartTotal');
  if(!c.length){
    lines.innerHTML='<div class="cart-empty-msg">Votre panier est vide</div>';
    if(totalEl)totalEl.textContent='0 €';
    document.getElementById('btnCheckout').disabled=true;
    updateShippingPrices();
    updateGrandTotal();
    return;
  }
  let total=0;
  lines.innerHTML=c.map(ci=>{
    const w=wines.find(x=>x.id===ci.id);if(!w)return'';
    const p=calcPrix(w);const sub=parseFloat((p*ci.qty).toFixed(2));total+=sub;
    return `<div class="cart-line"><span class="cb">${bottleSVG(w.id,52)}</span><span class="ci"><span class="cn">${w.nom}</span><span class="cm">${w.coffret?`${ci.qty} coffret${ci.qty>1?'s':''} · ${ci.qty*3} bouteilles`:`${w.millesime} · ${ci.qty} ${ci.qty>1?'bouteilles':'bouteille'}`}</span></span><span class="cpx">${fmtPrix(sub)} €</span></div>`;
  }).join('');
  if(totalEl)totalEl.textContent=fmtPrix(total)+' €';
  const noel=document.getElementById('cartNoel');
  if(noel&&window.AndivinoCoffret){const m=window.AndivinoCoffret.message(c);noel.innerHTML=window.AndivinoCoffret.html(m);noel.hidden=!m;}
  updateShippingPrices();
  updateGrandTotal();
  checkForm();
  updatePreorderUI();
}

// ── PRÉCOMMANDE ──
// Une commande qui contient une cuvée en précommande est payée aujourd'hui et remise en une fois, à
// l'arrivée de la dernière cuvée (même règle que buildOrder dans data/catalog.js).
var MOIS_FR=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function moisArrivee(iso){var p=String(iso).split('-');return MOIS_FR[parseInt(p[1],10)-1]+' '+p[0];}
function preorderInCart(){
  var wines=getData().wines;
  var dates=getCart().map(function(ci){var w=wines.find(function(x){return x.id===ci.id;});return w&&w.statut==='precommande'?w.arrivee:null;}).filter(Boolean).sort();
  return dates.length?dates[dates.length-1]:null;
}
// Cuvées en rupture de stock dans le panier (statut « rupture ») : commandables, livrées après Noël.
function ruptureInCart(){
  var wines=getData().wines;
  return getCart().map(function(ci){var w=wines.find(function(x){return x.id===ci.id;});return w&&w.statut==='rupture'?w.nom+(w.millesime?' '+w.millesime:''):null;}).filter(Boolean);
}
function updatePreorderUI(){
  var arr=preorderInCart();
  var rup=ruptureInCart();
  var note=document.getElementById('cartPreorder');
  if(note){
    var txt=arr?'Précommande : votre commande vous sera remise en une fois, à l\u2019arrivée des bouteilles en France, prévue en '+moisArrivee(arr)+'. Le paiement est débité à la commande.':'';
    if(rup.length)txt=(txt?txt+' ':'')+(rup.length>1?rup.join(', ')+' sont en rupture de stock : ils vous seront livrés après Noël.':'La '+rup[0].replace(/^Poesía — /,'')+' est en rupture de stock : elle vous sera livrée après Noël.');
    note.hidden=!txt;note.textContent=txt;
  }
  var idf=document.querySelector('#livIDF .liv-desc');
  if(idf){if(!idf.dataset.base)idf.dataset.base=idf.textContent;idf.textContent=arr?'Livraison directe à votre domicile par un membre de l\u2019équipe Andivino, dès l\u2019arrivée des bouteilles ('+moisArrivee(arr)+'). Disponible à Paris (75) et en petite couronne (92, 93, 94).':idf.dataset.base;}
}

// ── LIVRAISON ──
var selectedLiv = null;
// Code promo validé par le serveur (/api/promo) : { code, label, mainPropreOfferte }, ou null.
var promoCode = null;
// Meme grille que SHIPPING_TIERS et FREE_SHIPPING_ABOVE dans data/catalog.js (euros TTC).
var SHIPPING_TIERS = {
  'relais':   [{max:2,price:12},{max:6,price:20},{max:12,price:30},{max:Infinity,price:52}]
};
var FREE_SHIPPING_ABOVE = 300;

function cartSubtotal() {
  var wines = getData().wines;
  return getCart().reduce(function(s, ci) {
    var w = wines.find(function(x){ return x.id === ci.id; });
    return s + (w ? calcPrix(w) * ci.qty : 0);
  }, 0);
}

// Tarif livraison selon le mode, le nombre de bouteilles et le montant des vins
function shippingCost(mode, nbBottles) {
  if (cartSubtotal() > FREE_SHIPPING_ABOVE) return 0;
  if (mode === 'main-propre') return promoCode && promoCode.mainPropreOfferte ? 0 : 5;
  var t = SHIPPING_TIERS[mode];
  if (!t) return 0;
  for (var i = 0; i < t.length; i++) {
    if (nbBottles <= t[i].max) return t[i].price;
  }
  return t[t.length-1].price;
}

function fmtShip(price) {
  return price === 0 ? 'Offerte' : (price % 1 === 0 ? String(price) : price.toFixed(2).replace('.',',')) + ' €';
}

// Un coffret compte pour ses trois bouteilles (même grille que le serveur, data/catalog.js).
function nbBottlesInCart() {
  var wines = getData().wines;
  return getCart().reduce(function(s,i){ var w = wines.find(function(x){ return x.id === i.id; }); return s + i.qty * ((w && w.bouteilles) || 1); }, 0);
}

function updateShippingPrices() {
  var nb = nbBottlesInCart();
  var ids = { 'main-propre': 'priceMainPropre', relais: 'priceRelais' };
  Object.keys(ids).forEach(function(mode) {
    var el = document.getElementById(ids[mode]);
    if (!el) return;
    var cost = shippingCost(mode, nb);
    el.textContent = fmtShip(cost);
    el.classList.toggle('free', cost === 0);
  });
}

function selectLiv(el) {
  if (el.classList.contains('disabled')) return;
  document.querySelectorAll('.liv-opt').forEach(function(o){ o.classList.remove('selected'); o.setAttribute('aria-checked','false'); });
  el.classList.add('selected');
  el.setAttribute('aria-checked','true');
  selectedLiv = el.getAttribute('data-mode');
  promoMessage();
  updateAddressFields();
  updateGrandTotal();
  resetPaymentElement();
}
updatePreorderUI();
// Mentions datées sous un mode de livraison (« Livraison après Noël ») : retirées passé leur date.
document.querySelectorAll('[data-jusqua]').forEach(function(el){ if (Date.now() > Date.parse(el.getAttribute('data-jusqua'))) el.remove(); });
document.querySelectorAll('.liv-opt').forEach(function(el){
  el.addEventListener('click', function(){ selectLiv(el); });
  el.addEventListener('keydown', function(e){
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); selectLiv(el); }
  });
});

// Ce qu'il manque pour la livraison offerte, et « mêmes frais jusqu'à 6 bouteilles » de 3 à 5 (même mot que le
// panier latéral, cart.js).
function updateLivraisonMot(sub, nb) {
  var el = document.getElementById('cartLivr');
  if (!el) return;
  if (!nb) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  if (sub > FREE_SHIPPING_ABOVE) { el.innerHTML = '<p class="livr-t livr-ok">La livraison vous est offerte.</p>'; return; }
  var reste = FREE_SHIPPING_ABOVE - sub;
  var fmt = (reste % 1 === 0 ? String(reste) : reste.toFixed(2).replace('.', ',')) + '\u00a0€';
  var t = reste > 0
    ? 'Livraison offerte au-delà de 300\u00a0€\u00a0: encore <strong>' + fmt + '</strong> pour les atteindre.'
    : 'Livraison offerte au-delà de 300\u00a0€\u00a0: une bouteille de plus suffit.';
  if (nb >= 3 && nb <= 5) t += ' Mêmes frais de port jusqu\u2019à 6\u00a0bouteilles.';
  el.innerHTML = '<p class="livr-t">' + t + '</p><span class="livr-barre" aria-hidden="true"><span></span></span>';
  el.querySelector('.livr-barre span').style.transform = 'scaleX(' + Math.min(1, sub / FREE_SHIPPING_ABOVE) + ')';
}

function updateGrandTotal() {
  var sub = cartSubtotal();
  var nb = nbBottlesInCart();
  updateLivraisonMot(sub, nb);
  var ship = selectedLiv ? shippingCost(selectedLiv, nb) : null;
  var grandTotal = ship !== null ? sub + ship : sub;

  var shipEl = document.getElementById('cartShipping');
  var grandEl = document.getElementById('cartGrandTotal');
  var noteEl  = document.getElementById('cartSubNote');

  if (shipEl) shipEl.textContent = ship === null ? '—' : (ship === 0 ? 'Gratuit' : fmtShip(ship));
  if (grandEl) grandEl.textContent = (ship !== null ? grandTotal : sub).toFixed(2).replace('.',',') + ' €';
  if (noteEl)  noteEl.textContent  = ship === null ? 'Sélectionnez un mode de livraison.' : '';

  // Résumé affiché au-dessus du bouton sur mobile, où le récapitulatif passe en bas de page.
  var sumEl = document.getElementById('paySummaryDetail');
  var sumTotal = document.getElementById('paySummaryTotal');
  if (sumEl) sumEl.textContent = nb + (nb > 1 ? ' bouteilles' : ' bouteille') + ' · Livraison ' + (ship === null ? 'à choisir' : (ship === 0 ? 'gratuite' : fmtShip(ship)));
  if (sumTotal) sumTotal.textContent = (ship !== null ? grandTotal : sub).toFixed(2).replace('.',',') + ' €';
}

// ── CODE PROMO ──
function promoMessage(){
  var msg=document.getElementById('promoMsg');
  if(!msg||!promoCode)return;
  msg.className='promo-msg ok';msg.hidden=false;
  msg.textContent='Code '+promoCode.code+' : '+promoCode.label.toLowerCase()+(promoCode.mainPropreOfferte&&selectedLiv&&selectedLiv!=='main-propre'?' (choisissez la remise en main propre, à Paris et en petite couronne).':'.');
}
(function(){
  var form=document.getElementById('promoForm');
  if(!form)return;
  var input=document.getElementById('f-promo');
  var msg=document.getElementById('promoMsg');
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    var code=input.value.trim();
    var avant=promoCode;
    if(!code){promoCode=null;msg.hidden=true;}
    else{
      try{
        var res=await fetch(apiUrl('/api/promo'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:code})});
        var data=await res.json();
        if(!res.ok)throw new Error(data.error||'Code invalide.');
        promoCode=data;input.value=data.code;promoMessage();
      }catch(err){promoCode=null;msg.className='promo-msg err';msg.hidden=false;msg.textContent=err.message||'Code invalide.';}
    }
    if(JSON.stringify(avant)!==JSON.stringify(promoCode)){updateShippingPrices();updateGrandTotal();resetPaymentElement();}
  });
})();

// ── COORDONNÉES ──
var IDF_CP = /^(75|92|93|94)\d{3}$/;
// Même règle que le serveur (normalizeCustomer).
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function needsAddress() { return true; }
function requiredFieldIds() {
  return ['f-prenom','f-nom','f-email'].concat(needsAddress() ? ['f-adresse','f-cp','f-ville'] : []);
}
// Tous les modes demandent une adresse de livraison.
function updateAddressFields() {
  var wrap = document.getElementById('addrFields');
  wrap.hidden = !needsAddress();
  ['f-adresse','f-cp','f-ville'].forEach(function(id){ document.getElementById(id).required = needsAddress(); });
  updateCpError();
}
function cpProblem() {
  if (!needsAddress()) return '';
  var cp = document.getElementById('f-cp').value.trim();
  if (cp.length < 5) return '';
  if (!/^\d{5}$/.test(cp)) return 'Le code postal compte 5 chiffres.';
  if (selectedLiv === 'relais' && /^(20|97|98)/.test(cp)) {
    return 'Nous expédions en France métropolitaine, hors Corse. Pour une autre destination, écrivez-nous à <a href="mailto:contact@andivino.fr">contact@andivino.fr</a>.';
  }
  if (selectedLiv === 'main-propre' && !IDF_CP.test(cp)) {
    return 'La remise en main propre est réservée à Paris (75) et à la petite couronne (92, 93, 94). Ailleurs, écrivez-nous à <a href="mailto:contact@andivino.fr">contact@andivino.fr</a>.';
  }
  return '';
}
function updateCpError() {
  var el = document.getElementById('cpError');
  var msg = cpProblem();
  el.innerHTML = msg;
  el.hidden = !msg;
  document.getElementById('f-cp').setAttribute('aria-invalid', String(!!msg));
}

// ── FORM VALIDATION ──
['f-prenom','f-nom','f-email','f-adresse','f-cp','f-ville'].forEach(id=>{
  const el=document.getElementById(id);if(!el)return;
  el.addEventListener('input',checkForm);
});
document.getElementById('f-cp').addEventListener('input', updateCpError);
function checkForm(){
  document.getElementById('btnCheckout').disabled=!isCheckoutReady();
  updateCheckoutHint();
}
var FIELD_LABELS={'f-prenom':'votre prénom','f-nom':'votre nom','f-email':'votre email','f-adresse':'votre adresse','f-cp':'votre code postal','f-ville':'votre ville'};
// Ce qui manque pour payer, dit sous le bouton plutôt qu'un bouton grisé muet.
function missingForCheckout(){
  const missing=[];
  if(!getCart().length)missing.push('au moins une bouteille');
  if(selectedLiv===null)missing.push('un mode de livraison');
  requiredFieldIds().forEach(id=>{
    if(!document.getElementById(id).value.trim())missing.push(FIELD_LABELS[id]);
  });
  const email=document.getElementById('f-email').value.trim();
  if(email&&!EMAIL_RE.test(email))missing.push('un email complet (exemple : prenom@domaine.fr)');
  const cp=document.getElementById('f-cp').value.trim();
  if(needsAddress()&&cp&&!/^\d{5}$/.test(cp))missing.push('un code postal à 5 chiffres');
  else if(needsAddress()&&cpProblem())missing.push('un code postal desservi (75, 92, 93, 94)');
  return missing;
}
function updateCheckoutHint(){
  const el=document.getElementById('checkoutHint');
  const missing=missingForCheckout();
  el.textContent=missing.length?'Il manque encore : '+missing.join(', ')+'.':'';
  el.hidden=!missing.length;
}
function isCheckoutReady(){
  const ok=requiredFieldIds().every(id=>{
    const el=document.getElementById(id);return el&&el.value.trim().length>0;
  });
  const hasItems=getCart().length>0;
  const hasLiv=selectedLiv!==null;
  const cpOk=!needsAddress()||(/^\d{5}$/.test(document.getElementById('f-cp').value.trim())&&!cpProblem());
  const emailOk=EMAIL_RE.test(document.getElementById('f-email').value.trim());
  return ok&&hasItems&&hasLiv&&cpOk&&emailOk;
}

// ── BROUILLON DU FORMULAIRE ──
// Un rechargement ne doit pas tout effacer : coordonnées et livraison restent le temps de l'onglet.
var DRAFT_KEY = 'andivino_commande_brouillon';
var DRAFT_FIELDS = ['f-prenom','f-nom','f-email','f-tel','f-adresse','f-cp','f-ville','f-message'];
function saveDraft() {
  var draft = { liv: selectedLiv };
  DRAFT_FIELDS.forEach(function(id){ draft[id] = document.getElementById(id).value; });
  try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); } catch (e) {}
}
function restoreDraft() {
  var draft;
  try { draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { draft = null; }
  if (!draft) return;
  DRAFT_FIELDS.forEach(function(id){ if (draft[id]) document.getElementById(id).value = draft[id]; });
  var opt = draft.liv && document.querySelector('.liv-opt[data-mode="' + draft.liv + '"]');
  if (opt && !opt.hidden && !opt.classList.contains('disabled')) selectLiv(opt);
  updateCpError();
}
DRAFT_FIELDS.forEach(function(id){ document.getElementById(id).addEventListener('input', saveDraft); });
document.getElementById('livOptions').addEventListener('click', saveDraft);
document.getElementById('livOptions').addEventListener('keydown', function(){ setTimeout(saveDraft, 0); });

// ── STRIPE PAYMENT ELEMENT ──
var API_BASE_URL = ((window.ANDIVINO_CONFIG || {}).apiBaseUrl || '').replace(/\/+$/, '');
var stripeInstance = null;
var stripeElements = null;
var paymentElement = null;
var clientSecret = null;
var paymentReady = false;
// Coordonnées envoyées à Stripe lors de la préparation, pour savoir s'il faut les mettre à jour.
var preparedCustomer = null;
// Montants calculés par le serveur (centimes), repris sur la page de confirmation.
var preparedOrder = null;

function apiUrl(path) {
  return API_BASE_URL + path;
}

function setCheckoutButton(label, disabled) {
  var btn = document.getElementById('btnCheckout');
  btn.disabled = !!disabled;
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> ' + label;
}

function resetPaymentElement() {
  paymentReady = false;
  clientSecret = null;
  if (paymentElement) {
    paymentElement.unmount();
    paymentElement = null;
  }
  stripeElements = null;
  preparedOrder = null;
  var wrap = document.getElementById('paymentWrap');
  if (wrap) wrap.hidden = true;
  preparedCustomer = null;
  setCheckoutButton('Préparer le paiement sécurisé', !isCheckoutReady());
  updateCheckoutHint();
}

function collectCustomer() {
  var withAddress = needsAddress();
  return {
    prenom:  document.getElementById('f-prenom').value.trim(),
    nom:     document.getElementById('f-nom').value.trim(),
    email:   document.getElementById('f-email').value.trim(),
    tel:     document.getElementById('f-tel').value.trim(),
    adresse: withAddress ? document.getElementById('f-adresse').value.trim() : '',
    cp:      withAddress ? document.getElementById('f-cp').value.trim() : '',
    ville:   withAddress ? document.getElementById('f-ville').value.trim() : '',
    message: document.getElementById('f-message').value.trim(),
    newsletter: document.getElementById('f-newsletter').checked
  };
}

// Stripe.js n'est chargé qu'à l'approche du paiement : il ne retarde plus l'affichage de la page.
var stripeJsPromise = null;
function loadStripeJs() {
  if (window.Stripe) return Promise.resolve();
  if (!stripeJsPromise) {
    stripeJsPromise = new Promise(function(resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://js.stripe.com/v3/';
      s.onload = resolve;
      s.onerror = function() { stripeJsPromise = null; reject(new Error('Stripe.js est indisponible.')); };
      document.head.appendChild(s);
    });
  }
  return stripeJsPromise;
}

async function ensureStripe() {
  if (stripeInstance) return stripeInstance;
  await loadStripeJs();
  if (!window.Stripe) throw new Error('Stripe.js est indisponible.');

  var res = await fetch(apiUrl('/api/stripe-config'));
  var data = await res.json();
  if (!res.ok || !data.publishableKey) {
    throw new Error(data.error || 'Configuration Stripe indisponible.');
  }
  stripeInstance = Stripe(data.publishableKey);
  return stripeInstance;
}

async function preparePayment() {
  var cart = getCart();
  var customer = collectCustomer();
  if (!cart.length) throw new Error('Panier vide.');
  if (!selectedLiv) throw new Error('Choisissez un mode de livraison.');
  if (!isCheckoutReady()) {
    throw new Error('Remplissez les champs obligatoires.');
  }

  var stripe = await ensureStripe();
  var res = await fetch(apiUrl('/api/create-payment-intent'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cart: cart,
      shipping: selectedLiv,
      customer: customer,
      promo: promoCode ? promoCode.code : ''
    })
  });
  var data = await res.json();
  if (!res.ok || !data.clientSecret) {
    throw new Error(data.error || 'Impossible de preparer le paiement.');
  }

  clientSecret = data.clientSecret;
  preparedCustomer = JSON.stringify(customer);
  preparedOrder = data.order || null;
  stripeElements = stripe.elements({
    clientSecret: clientSecret,
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#6E1828',
        colorText: '#3C3835',
        colorDanger: '#C0392B',
        borderRadius: '2px',
        fontFamily: 'DM Sans, system-ui, sans-serif'
      }
    }
  });

  if (paymentElement) paymentElement.unmount();
  paymentElement = stripeElements.create('payment');
  paymentElement.mount('#payment-element');
  document.getElementById('paymentWrap').hidden = false;
  paymentReady = true;
  setCheckoutButton('Payer maintenant', false);
}

// Une correction de coordonnées après la saisie de la carte met à jour le paiement existant,
// sans effacer la carte.
async function syncCustomer() {
  var customer = collectCustomer();
  var snapshot = JSON.stringify(customer);
  if (snapshot === preparedCustomer) return;
  var res = await fetch(apiUrl('/api/update-payment-intent'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clientSecret: clientSecret, cart: getCart(), shipping: selectedLiv, customer: customer, promo: promoCode ? promoCode.code : '' })
  });
  var data = await res.json();
  if (res.status === 409) {
    resetPaymentElement();
    throw new Error(data.error || 'Votre commande a changé. Préparez à nouveau le paiement.');
  }
  if (!res.ok) throw new Error(data.error || 'Impossible de mettre à jour vos coordonnées.');
  preparedCustomer = snapshot;
}

// Le panier est vidé avant la redirection : la page de confirmation relit la commande ici,
// le temps de l'onglet, sans rien redemander au serveur.
var RECEIPT_KEY = 'andivino_derniere_commande';
function saveReceipt(paymentIntent) {
  var wines = getData().wines;
  var customer = collectCustomer();
  var receipt = {
    ref: paymentIntent.id,
    status: paymentIntent.status,
    paidAt: Date.now(),
    liv: selectedLiv,
    prenom: customer.prenom,
    email: customer.email,
    ville: customer.ville,
    lines: getCart().map(function(item) {
      var w = wines.find(function(x) { return x.id === item.id; }) || {};
      return { id: item.id, nom: w.nom || item.id, millesime: w.millesime || '', qty: item.qty, amount: Math.round(calcPrix(w) * 100) * item.qty };
    }),
    preorder: preorderInCart(),
    subtotal: preparedOrder ? preparedOrder.subtotal : null,
    shipping: preparedOrder ? preparedOrder.shippingAmount : null,
    total: preparedOrder ? preparedOrder.amount : paymentIntent.amount
  };
  try { sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt)); } catch (e) {}
}

async function confirmEmbeddedPayment() {
  await syncCustomer();
  var stripe = await ensureStripe();
  var result = await stripe.confirmPayment({
    elements: stripeElements,
    confirmParams: {
      return_url: window.location.origin + '/paiement/success'
    },
    redirect: 'if_required'
  });

  if (result.error) {
    throw new Error(result.error.message || 'Le paiement a echoue.');
  }

  if (result.paymentIntent && ['succeeded', 'processing'].includes(result.paymentIntent.status)) {
    saveReceipt(result.paymentIntent);
    saveCart([]);
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) {}
    window.location.href = '/paiement/success?payment_intent=' + encodeURIComponent(result.paymentIntent.id);
    return;
  }

  throw new Error('Paiement non confirme. Merci de verifier les informations saisies.');
}

document.addEventListener('DOMContentLoaded', function() {
  updateShippingPrices();
  restoreDraft();
  renderProducts();
  checkForm();
});

// Dès que le client commence à remplir le formulaire, Stripe.js se télécharge en arrière-plan.
// Seuls les champs du formulaire comptent : le focus posé par la vérification d'âge ne doit pas le déclencher.
document.getElementById('formSection').addEventListener('focusin', function warmStripe() {
  document.getElementById('formSection').removeEventListener('focusin', warmStripe);
  loadStripeJs().catch(function() {});
});

document.getElementById('btnCheckout').addEventListener('click', async function() {
  document.getElementById('card-errors').textContent = '';
  setCheckoutButton(paymentReady ? 'Paiement en cours…' : 'Préparation…', true);

  try {
    if (!paymentReady) {
      await preparePayment();
      return;
    }
    await confirmEmbeddedPayment();
  } catch (err) {
    document.getElementById('card-errors').textContent = err.message;
    showToast(err.message);
    setCheckoutButton(paymentReady ? 'Payer maintenant' : 'Préparer le paiement sécurisé', false);
  }
});


// Le récapitulatif mène à l'étape suivante : ce qui manque d'abord, sinon le paiement.
document.getElementById('btnNext').addEventListener('click', function() {
  var target = null, focus = null;
  if (!getCart().length) target = document.getElementById('stepVins');
  else if (selectedLiv === null) { target = document.getElementById('stepLivraison'); focus = document.querySelector('.liv-opt:not([hidden])'); }
  else {
    var empty = requiredFieldIds().find(function(id) { return !document.getElementById(id).value.trim(); });
    if (empty) { focus = document.getElementById(empty); target = focus.closest('.form-group'); }
    else { target = document.getElementById('stepPaiement'); focus = document.getElementById('btnCheckout'); }
  }
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  if (focus) focus.focus({ preventScroll: true });
});

// Mot de Noël du récapitulatif : « Ajouter la Cuvée Hélène 2016 » complète le coffret.
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-noel-ajout]');
  var zone = document.getElementById('cartNoel');
  if (!b || !zone || !zone.contains(b)) return;
  var id = b.getAttribute('data-noel-ajout');
  QTY[id] = (QTY[id] || 0) + 1;
  var c = getCart().filter(function(x){ return x.id !== id; });
  c.push({ id: id, qty: QTY[id] });
  saveCart(c);
  normaliserPanier();
  renderProducts();
  resetPaymentElement();
});
// L'état de l'offre arrive après le chargement : le panier est revu à ce moment-là.
window.addEventListener('andivino:coffret', function(){ if (normaliserPanier()) { renderProducts(); resetPaymentElement(); } else updateCart(); });
