// Accueil : le bloc « Les chroniques » (repère <!--chroniques:accueil--> de pages/home.html). Il reprend les quatre
// chroniques les plus récentes de la page /chroniques (pages/chroniques.html, déjà triée de la plus récente à la plus
// ancienne) : la première en grand, les trois suivantes en liste à droite. Une chronique ajoutée à l'index apparaît
// donc d'elle-même sur l'accueil.
const fs = require('fs');
const path = require('path');

const INDEX = path.join(__dirname, '..', 'pages', 'chroniques.html');
const attr = (bloc, re) => { const m = re.exec(bloc); return m ? m[1] : ''; };

function lireChroniques() {
  const html = fs.readFileSync(INDEX, 'utf8');
  const cartes = html.match(/<a class="ccard"[\s\S]*?<\/a>/g) || [];
  return cartes.map((c) => ({
    href: attr(c, /href="([^"]+)"/),
    src: attr(c, /<img[^>]*\ssrc="([^"]+)"/),
    srcset: attr(c, /srcset="([^"]+)"/),
    classe: attr(c, /<img class="([^"]+)"/),
    cat: attr(c, /<div class="ccat">([\s\S]*?)<\/div>/),
    titre: attr(c, /class="ctit">([\s\S]*?)<\/h2>/),
    resume: attr(c, /<p class="cres">([\s\S]*?)<\/p>/),
    date: attr(c, /<div class="cdat">([\s\S]*?)<\/div>/)
  })).filter((c) => c.href && c.titre);
}

function renderHomeChroniques(html) {
  if (!html.includes('<!--chroniques:accueil-->')) return html;
  const [une, ...suite] = lireChroniques().slice(0, 4);
  if (!une) return html.replace('<!--chroniques:accueil-->', '');
  const img = (c, sizes, cls) => `<img class="${cls}${/focus-(top|low)/.test(c.classe) ? ` ${c.classe.match(/focus-(top|low)/)[0]}` : ''}" src="${c.src}"${c.srcset ? ` srcset="${c.srcset}" sizes="${sizes}"` : ''} alt="" loading="lazy" decoding="async">`;
  const bloc = `<div class="chron-g">
      <a class="ccard ccard--une fi" href="${une.href}">
        <div class="cimg">${img(une, '(max-width: 960px) 100vw, 680px', 'cimg-inner')}</div>
        <div class="ccat">${une.cat}</div>
        <h3 class="ctit">${une.titre}</h3>
        <p class="cres">${une.resume}</p>
        <div class="cdat">${une.date}</div>
      </a>
      <ul class="chron-liste fi d1">
        ${suite.map((c) => `<li><a class="cl" href="${c.href}"><span class="cl-img">${img(c, '160px', 'cl-img-in')}</span><span class="cl-txt"><span class="ccat">${c.cat}</span><span class="cl-tit">${c.titre}</span><span class="cdat">${c.date}</span></span></a></li>`).join('\n        ')}
      </ul>
    </div>`;
  return html.replace('<!--chroniques:accueil-->', bloc);
}

module.exports = { renderHomeChroniques };
