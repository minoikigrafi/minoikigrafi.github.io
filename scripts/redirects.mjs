// Writes small redirect pages for the old Joomla addresses into dist/.
// Any old address not listed here is caught by 404.html, which looks for the article id.
import fs from 'node:fs';
import path from 'node:path';

const G = '2015-01-24-20-39-42', M = '2015-01-24-20-41-27', S = '2015-01-24-20-41-55';
const pages = {
  '': '', 'anakoinoseis': 'nea', '2015-01-24-20-36-14': 'seminaria', 'dialekseis/tourismos': 'xartis',
  [`${G}/grafes/kritika-ieroglyfika`]: 'grafes', [`${G}/grafes/diskos-faistou`]: 'diskos', [`${G}/grafes/grammiki-a`]: 'grafes',
  [`${G}/grafes/grammiki-v`]: 'grafes', [`${G}/grafes/kyprominoika`]: 'grafes', [`${G}/taksidia`]: 'xartis', [`${G}/texnologia`]: 'grafes',
  [`${G}/epistimes/iatriki`]: 'grafes', [`${G}/epistimes/mathimatika`]: 'grafes', [`${G}/epistimes/fysiki`]: 'grafes', [`${G}/epistimes/astronomia`]: 'grafes',
  [`${M}/videos`]: 'polymesa', [`${M}/photos`]: 'polymesa', [`${S}/skopos`]: 'somateio', [`${S}/epitima-meli`]: 'somateio', '2015-01-24-20-43-03/e-mail': 'somateio',
};
const menu = { news: ['anakoinoseis'], seminars: ['2015-01-24-20-36-14'], voyages: ['dialekseis/tourismos', `${G}/taksidia`], videos: [`${M}/videos`], photos: [`${M}/photos`], about: [`${S}/skopos`, `${S}/epitima-meli`], contact: ['2015-01-24-20-43-03/e-mail'] };
const script = { phaistos: 'diskos-faistou', 'linear-a': 'grammiki-a', 'linear-b': 'grammiki-v', 'cypro-minoan': 'kyprominoika' };

const home = fs.readFileSync('dist/index.html', 'utf8');
const canonical = home.match(/rel="canonical" href="([^"]+)"/)[1]; // includes site and base path
const base = new URL(canonical).pathname;
let n = 0;
const write = (from, to) => {
  const href = base + (to ? to + '/' : ''), dir = path.join('dist/index.php', from);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html><html lang="el"><meta charset="utf-8"><title>Μεταφορά</title><meta name="robots" content="noindex"><link rel="canonical" href="${new URL(href, canonical).href}"><meta http-equiv="refresh" content="0;url=${href}"><a href="${href}">Η σελίδα μεταφέρθηκε εδώ</a></html>\n`);
  n++;
};
for (const [from, to] of Object.entries(pages)) write(from, to);
const src = 'src/content/articles/el';
for (const f of fs.readdirSync(src)) {
  const t = fs.readFileSync(path.join(src, f), 'utf8');
  const get = (k) => t.match(new RegExp(`^${k}: (.*)$`, 'm'))?.[1];
  const ids = JSON.parse(get('oldIds') ?? '[]'), names = JSON.parse(get('oldAliases') ?? '[]');
  const s = get('script');
  // The same article could be reached through more than one menu.
  const menus = new Set([...(menu[get('section')] ?? []), ...(s ? [`${G}/grafes/${script[s]}`] : []), 'anakoinoseis', ...(ids.length > 1 && get('videos') ? [`${M}/videos`] : [])]);
  ids.forEach((id, i) => menus.forEach((m) => write(`${m}/${id}-${names[i]}`, `arthra/${f.replace('.md', '')}`)));
}
console.log(`${n} redirects written`);
