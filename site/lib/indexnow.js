// IndexNow : prévient Bing (et les autres moteurs du protocole : Yandex, Seznam, Naver…) dès qu'une page change.
// Bing alimente Copilot et une partie des recherches web de ChatGPT.
// La clé est publique par conception : le site la sert sur /<clé>.txt pour prouver qu'il possède le domaine.
// Au démarrage en production (chaque déploiement Railway), les URL du sitemap dont la date lastmod est récente
// sont envoyées une fois. Pour forcer un envoi : node -e "require('./lib/indexnow').soumettre([...])".
const INDEXNOW_KEY = 'a5d1491b381b9e4863326722e287c77d';
const HOST = 'andivino.fr';
const JOURS_RECENTS = 3;

function urlsRecentes(sitemapXml, jours = JOURS_RECENTS) {
  const limite = Date.now() - jours * 86400000;
  const urls = [];
  for (const m of sitemapXml.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)) {
    if (Date.parse(m[2]) >= limite) urls.push(m[1]);
  }
  return urls;
}

async function soumettre(urlList) {
  const urls = [...new Set(urlList)].filter((u) => u.startsWith('https://' + HOST + '/'));
  if (!urls.length) return { envoye: 0 };
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList: urls })
  });
  return { envoye: urls.length, statut: r.status };
}

module.exports = { INDEXNOW_KEY, urlsRecentes, soumettre };
