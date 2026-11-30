const STORE='andivino_v1';
const ICON_TIME='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const ICON_PIN='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const MN=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
const DEF={wines:[
  {id:'clos-2017',nom:'Clos des Andes',millesime:2017,prix:22,reduction:0,bodega:'Bodega Poesía',appellation:'Luján de Cuyo, Mendoza',cepages:'100\u00a0% Malbec',vendanges:'vendanges manuelles',superficie:'2 ha plantés en 1935, franc de pied',sol:'Sablo-argileux',fermentation:'Inox et fûts de chêne',elevage:'12 mois',garde:'15 ans',dispo:true,description:"Le Clos des Andes dévoile un bouquet ample et expressif, marqué par des arômes de cerise noire mûre et de cassis, relevés d'une subtile note de chocolat noir. La bouche, mi-corsée, séduit par des tanins souples et harmonieux. Les saveurs de prune noire et de mûre, généreuses et arrondies, s'étirent avec élégance vers une finale douce et veloutée, gagnant en finesse et en complexité à l'aération."},
  {id:'helene-2016',nom:'Poesía — Cuvée Hélène',millesime:2016,prix:36,reduction:0,bodega:'Bodega Poesía',appellation:'Luján de Cuyo, Mendoza',cepages:'60\u00a0% Malbec, 40\u00a0% Cabernet Sauvignon',vendanges:'vendanges manuelles',superficie:'1 ha planté en 1935, franc de pied',sol:'Sablo-argileux',fermentation:'Inox et fûts de chêne',elevage:'18 à 24 mois',garde:'25 ans',dispo:true,description:"D'une robe rouge sombre et brillante, le vin offre un nez subtil et complexe de framboise noire, moka et espresso, relevé d'une délicate note florale. La bouche séduit par la pureté et la maturité du fruit, sans excès de torréfaction, enrichie de baies noires, d'épices fines et d'un boisé fumé de grande qualité. La finale, longue et persistante, repose sur des tanins nobles et harmonieux. Un vin déjà remarquable, d'une grande élégance et profondeur."},
  {id:'poesia-2014',nom:'Poesía',millesime:2014,prix:45,reduction:0,bodega:'Bodega Poesía',appellation:'Luján de Cuyo, Mendoza',cepages:'60\u00a0% Malbec, 40\u00a0% Cabernet Sauvignon',vendanges:'vendanges manuelles',superficie:'13 ha plantés en 1935, franc de pied',sol:'Sablo-argileux',fermentation:'Inox et fûts de chêne',elevage:'24 mois',garde:'25 ans',dispo:true,resume:"Un nez raffiné de framboise, cerise noire et mûre, relevé de notes de pain grillé, de moka et de cèdre. La bouche, soyeuse et fraîche, s'étire sur des tanins fins jusqu'à une finale longue et raffinée.",description:"Poesía s'exprime avec distinction et profondeur à travers une robe rouge rubis intense. Le nez, raffiné et complexe, mêle fruits rouges et noirs mûrs (framboise, cerise noire, mûre) à de subtiles notes de pain grillé, café, moka et cèdre, complétées par des touches de minéralité, d'épices fines et florales. La bouche offre une texture soyeuse, un équilibre précis et une fraîcheur élégante. Le fruit s'étire sur une trame minérale et des tanins fins et enveloppants, avant une finale longue, nette et raffinée."}
],degustations:window.ANDIVINO_DEGUSTATIONS||[],chroniques:[
  {id:'c1',titre:'Mendoza vue de l\'intérieur : comprendre le terroir andin',categorie:'Terroir',date:'2025-01-10',resume:'À 900 mètres d\'altitude, entre sol sablo-argileux et sous-sol de graviers, la Bodega Poesía produit des vins d\'une minéralité rare.',contenu:'<p>Le terroir de Mendoza est singulier. À l\'ouest, la Cordillère des Andes agit comme un mur climatique naturel. L\'air y est rare, le ciel intense.</p>'},
  {id:'c2',titre:'Malbec &amp; Cabernet : le grand assemblage argentin',categorie:'Éducation',date:'2025-02-14',resume:'Pourquoi associer le Malbec local au Cabernet bordelais ? La Bodega Poesía révèle sa philosophie d\'assemblage.',contenu:'<p>L\'assemblage Malbec-Cabernet Sauvignon est au cœur de l\'identité de Bodega Poesía.</p>'},
  {id:'c3',titre:'Trois Français aux vendanges : le récit de Gaspard',categorie:'Reportage',date:'2025-03-01',resume:'Gaspard, Esteban et Hadrien racontent leurs premières vendanges à Luján de Cuyo. Une expérience fondatrice.',contenu:'<p>C\'était en été austral, sous un soleil de mars brûlant.</p>'}
],cart:[]};
if(Array.isArray(window.ANDIVINO_WINES)&&window.ANDIVINO_WINES.length)DEF.wines=window.ANDIVINO_WINES;

function getData(){try{const r=localStorage.getItem(STORE);const d=r?JSON.parse(r):{};return{wines:DEF.wines,degustations:DEF.degustations,chroniques:DEF.chroniques,cart:d.cart||[]};}catch(e){return JSON.parse(JSON.stringify(DEF));}}
function saveData(d){try{localStorage.setItem(STORE,JSON.stringify(d));}catch(e){}}
if(!localStorage.getItem(STORE))saveData(JSON.parse(JSON.stringify(DEF)));
function fmtDate(s){return new Date(s).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}
function getCart(){return getData().cart||[];}
function saveCart(c){const d=getData();d.cart=c;saveData(d);}
function cartCount(){return getCart().reduce((s,i)=>s+i.qty,0);}
function addToCart(id,qty=1){const c=getCart();const i=c.findIndex(x=>x.id===id);if(i>-1)c[i].qty+=qty;else c.push({id,qty});saveCart(c);updateBadge();}
function updateBadge(){
  const n=cartCount();
  const b=document.getElementById('cartBadge');
  if(b){b.textContent=n;b.classList.toggle('on',n>0);}
}
function showToast(msg='Ajouté au panier'){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.style.opacity='1';setTimeout(()=>t.style.opacity='0',2400);}

function observeFade(){
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');obs.unobserve(e.target);}});},{threshold:.1});
  document.querySelectorAll('.fi:not(.show)').forEach(el=>obs.observe(el));
}

/* ── WINES ── */
// Le carrousel des cuvées (texte, prix, liens vers les fiches) est écrit par le serveur (lib/home-vins.js),
// pour être lisible sans JavaScript : ici on branche les boutons « Ajouter » et les flèches du carrousel.
function renderWines(){
  const {wines}=getData();const g=document.getElementById('vinsGrid');if(!g)return;
  // Délégué sur la piste : vaut aussi pour la copie des cuvées ajoutée par le défilement sans fin.
  g.addEventListener('click',(event)=>{
    const btn=event.target.closest('[data-add-id]');if(!btn)return;
    event.preventDefault();
    const w=wines.find(x=>x.id===btn.dataset.addId);
    addToCart(btn.dataset.addId);
    // Le panier latéral (cart.js) s'ouvre sur la bouteille ajoutée ; sans lui, simple message.
    if(window.AndivinoCart){window.AndivinoCart.rendre();window.AndivinoCart.ouvrir();}
    else if(w)showToast(`${w.nom} ${w.millesime} ajouté au panier`);
  });
  initCarousel(g);
  observeFade();
}

// Flèches : on avance d'autant de cuvées qu'il en tient à l'écran (au moins une), et chaque flèche
// s'éteint en bout de piste. Le défilement manuel reste natif (doigt, trackpad, clavier).
// Défilement automatique : un glissé continu (environ 55 px/s, avec une mise en route douce), sans fin :
// la piste est suivie d'une copie des cuvées (cachée aux lecteurs d'écran) et on revient d'une longueur
// en arrière sans que cela se voie. Il se suspend au survol de la souris, hors écran ou onglet masqué, et
// s'arrête pour de bon dès que le visiteur touche au carrousel (doigt, clic, flèche, molette, clavier).
// Il ne démarre pas si le visiteur a demandé à réduire les animations.
function initCarousel(track){
  const root=track.closest('.vc');if(!root)return;
  const btns=root.querySelectorAll('[data-vc]');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gap=()=>parseFloat(getComputedStyle(track).columnGap)||0;
  const card=()=>{const it=track.querySelector('.vc-item');return it?it.getBoundingClientRect().width+gap():track.clientWidth;};
  const step=()=>Math.max(1,Math.floor((track.clientWidth-gap())/card()))*card();
  const atEnd=()=>track.scrollLeft>=track.scrollWidth-track.clientWidth-2;
  const sync=()=>{btns.forEach(b=>{b.disabled=+b.dataset.vc<0?track.scrollLeft<=2:atEnd();});};
  const go=(left)=>track.scrollBy({left,behavior:reduce?'auto':'smooth'});

  let stopped=reduce,hover=false,visible=false,raf=0,last=0,pos=0,speed=0;
  const VITESSE=55; // px par seconde
  const items=[...track.children];
  // Longueur d'un tour : de la première cuvée à sa copie.
  let tour=0;
  if(!reduce&&items.length>1){
    items.forEach(it=>{
      const c=it.cloneNode(true);
      c.setAttribute('aria-hidden','true');c.dataset.copie='';
      c.querySelectorAll('a,button').forEach(el=>el.setAttribute('tabindex','-1'));
      track.appendChild(c);
    });
  }
  const mesurer=()=>{const c=track.querySelector('[data-copie]');tour=c?c.offsetLeft-items[0].offsetLeft:0;};

  const frame=(t)=>{
    raf=requestAnimationFrame(frame);
    const dt=last?Math.min(.05,(t-last)/1000):0;last=t;
    speed+=(VITESSE-speed)*Math.min(1,dt*2.5); // mise en route progressive
    pos+=speed*dt;
    if(tour&&pos>=tour)pos-=tour;
    track.scrollLeft=pos;
  };
  const update=()=>{
    const run=!stopped&&!hover&&visible&&!document.hidden&&tour>0;
    if(run&&!raf){pos=track.scrollLeft;last=0;speed=0;track.style.scrollSnapType='none';raf=requestAnimationFrame(frame);}
    else if(!run&&raf){cancelAnimationFrame(raf);raf=0;}
  };
  // Le visiteur prend la main : plus de défilement automatique, l'aimantation des cuvées revient.
  const stop=()=>{
    if(stopped)return;
    stopped=true;update();
    track.style.scrollSnapType='';
  };

  btns.forEach(b=>b.addEventListener('click',()=>{stop();go(+b.dataset.vc*step());}));
  track.addEventListener('scroll',()=>requestAnimationFrame(sync),{passive:true});
  window.addEventListener('resize',()=>{mesurer();sync();});
  root.addEventListener('mouseenter',()=>{hover=true;update();});
  root.addEventListener('mouseleave',()=>{hover=false;update();});
  root.addEventListener('pointerdown',stop,{passive:true});
  root.addEventListener('keydown',stop);
  root.addEventListener('focusin',stop);
  track.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))stop();},{passive:true});
  document.addEventListener('visibilitychange',update);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;update();},{threshold:.35}).observe(track);
  else visible=true;
  mesurer();sync();update();
}

/* ── DÉGUSTATIONS ── */
function renderDeg(tab='upcoming'){
  const {degustations}=getData();const now=new Date();
  const list=document.getElementById('degList');if(!list)return;
  // Même règle « à venir » que le serveur et la commande (assets/js/degustations.js).
  const upcoming=window.andivinoUpcomingDegustations?window.andivinoUpcomingDegustations(now):[];
  const items=degustations.filter(d=>tab==='upcoming'?upcoming.includes(d):!upcoming.includes(d)).sort((a,b)=>tab==='upcoming'?new Date(a.date)-new Date(b.date):new Date(b.date)-new Date(a.date));
  if(!items.length){list.innerHTML=tab==='upcoming'
    ?`<div class="deg-empty">Aucune dégustation programmée pour le moment.<small>Les prochaines dates sont annoncées sur <a href="https://www.instagram.com/andivino.fr/" target="_blank" rel="noopener noreferrer">Instagram</a>.</small></div>`
    :`<div class="deg-empty">Aucun événement passé.</div>`;return;}
  list.innerHTML=items.map(d=>{
    const dt=new Date(d.date);
    return `<div class="ditem">
      <div class="ddate"><div class="dday">${dt.getDate()}</div><div class="dmon">${MN[dt.getMonth()]} ${dt.getFullYear()}</div></div>
      <div class="dinfo"><h3>${d.titre}</h3><div class="dmeta"><span>${ICON_TIME}${d.heure}</span><span>${ICON_PIN}${d.lieu}</span></div></div>
      ${tab==='upcoming'?(d.complet?`<span class="btn-or disabled">Complet</span>`:d.url?`<a href="${d.url}" class="btn-or"${d.inscription?' data-places':''}>S'inscrire</a>`:`<span class="btn-or disabled">Sur invitation</span>`):''}
    </div>`;
  }).join('');
  // Dégustation payante complète : le bouton l'annonce avant même d'ouvrir la page.
  const live=list.querySelector('[data-places]');
  if(live)fetch('/api/degustation',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(x=>{if(x&&x.remaining===0&&x.open){live.textContent='Complet';live.setAttribute('aria-label','Complet, voir la dégustation');}}).catch(()=>{});
}
// Sans date à venir, on montre les dernières dégustations plutôt qu'un onglet vide.
function initDeg(){
  const hasUpcoming=(window.andivinoUpcomingDegustations?window.andivinoUpcomingDegustations():[]).length>0;
  const tab=hasUpcoming?'upcoming':'past';
  document.querySelectorAll('.dtab').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  const note=document.getElementById('degNote');if(note)note.hidden=hasUpcoming;
  renderDeg(tab);
}
document.querySelectorAll('.dtab').forEach(b=>{
  b.addEventListener('click', function(){
    document.querySelectorAll('.dtab').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false');});
    this.classList.add('active');this.setAttribute('aria-pressed','true');renderDeg(this.dataset.tab);
  });
});

function fmtDate(s){return new Date(s).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}

/* ── NAV + CART ── */
const navEl=document.getElementById('nav');
// En haut de page, le bandeau est transparent sur la photo du hero (home.css) ; dès qu'on descend, il redevient crème.
const majNav=()=>navEl.classList.toggle('scrolled',window.scrollY>50);
window.addEventListener('scroll',majNav,{passive:true});
majNav();
updateBadge();

/* ── NAV : lien de la section en cours ── */
const navLinks=[...document.querySelectorAll('.nlinks a[href^="#"]')];
function setActiveNav(id){
  navLinks.forEach(a=>{
    const on=a.getAttribute('href')==='#'+id;
    a.classList.toggle('is-active',on);
    if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
  });
}
navLinks.forEach(a=>a.addEventListener('click',()=>setActiveNav(a.getAttribute('href').slice(1))));
const navSections=navLinks.map(a=>document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
if('IntersectionObserver' in window&&navSections.length){
  const spy=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting)setActiveNav(e.target.id);});
  },{rootMargin:'-45% 0px -50% 0px'});
  navSections.forEach(s=>spy.observe(s));
  window.addEventListener('scroll',()=>{if(window.scrollY<window.innerHeight*.5)setActiveNav('');},{passive:true});
}

/* ── BURGER MENU ── */
const burgerBtn=document.getElementById('burgerBtn');
let navMobile=null;

function createMobileMenu(){
  if(document.getElementById('navMobile'))return;
  const div=document.createElement('div');
  div.className='nav-mobile';
  div.id='navMobile';
  div.setAttribute('role','dialog');
  div.setAttribute('aria-modal','true');
  div.setAttribute('aria-label','Menu');
  div.innerHTML=`<ul>
    <li><a href="#philosophie">Notre histoire</a></li>
    <li><a href="#vins">Les vins</a></li>
    <li><a href="#degustations">Dégustations</a></li>
    <li><a href="#chroniques">Chroniques</a></li>
    <li><a href="/vins-argentins" class="nav-mobile-cta" data-commander>Commander</a></li>
  </ul>`;
  document.body.appendChild(div);
  navMobile=div;
  burgerBtn.setAttribute('aria-controls','navMobile');
  // Le défilement vers l'ancre est fait à la main : le navigateur l'ignore quand le menu se ferme
  // pendant le clic.
  div.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
    closeMobileMenu(false);
    const id=a.getAttribute('href');
    if(!id.startsWith('#'))return;
    const target=document.querySelector(id);if(!target)return;
    e.preventDefault();
    history.pushState(null,'',id);
    // Une frame plus tard : Lenis redémarre à la fermeture du menu et annulerait un glissé lancé avant
    if(window.lenis)requestAnimationFrame(()=>window.lenis.scrollTo(target));
    else target.scrollIntoView({behavior:'smooth',block:'start'});
  }));
}

function isMobileMenuOpen(){return !!navMobile&&navMobile.classList.contains('open');}

// La feuille de style masque le menu en !important : seule la classe .open l'affiche.
function closeMobileMenu(returnFocus){
  if(!isMobileMenuOpen())return;
  navMobile.classList.remove('open');
  burgerBtn.classList.remove('open');
  burgerBtn.setAttribute('aria-expanded','false');
  burgerBtn.setAttribute('aria-label','Menu');
  document.body.style.overflow='';
  if(returnFocus)burgerBtn.focus();
}

function openMobileMenu(){
  if(!navMobile)createMobileMenu();
  navMobile.classList.add('open');
  burgerBtn.classList.add('open');
  burgerBtn.setAttribute('aria-expanded','true');
  burgerBtn.setAttribute('aria-label','Fermer le menu');
  document.body.style.overflow='hidden';
  navMobile.querySelector('a').focus();
}

if(burgerBtn){
  burgerBtn.addEventListener('click',()=>{isMobileMenuOpen()?closeMobileMenu(false):openMobileMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobileMenu(true);});
  window.addEventListener('resize',()=>{if(window.innerWidth>600)closeMobileMenu(false);});
}

/* ── INIT ── */
renderWines();
initDeg();
observeFade();

/* ── MORE LISTENERS ── */
// Bouton panier du bandeau : ouvre le panier latéral (cart.js).
