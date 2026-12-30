// Checks that every {it,en} localized field in realEstate.js / home.js has an overlay entry for es,fr,de,pt,ru,zh,ar
import fs from 'fs';
const overlay = JSON.parse(fs.readFileSync('/app/frontend/src/data/i18n_overlay.json', 'utf8'));
const locales = ['es', 'fr', 'de', 'pt', 'ru', 'zh', 'ar'];
const files = process.argv.slice(2);
for (const file of files) {
  let src = fs.readFileSync(file, 'utf8');
  src = src.replace(/^import .*$/gm, '').replace(/export const (\w+)/g, 'const $1 = exports.$1');
  const exportsObj = {};
  try { new Function('exports', src)(exportsObj); } catch (e) { console.log('eval fail', file, e.message); continue; }
  const missing = {};
  const walk = (o) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.it === 'string') {
      for (const l of locales) if (!o[l] && !(overlay[l] && overlay[l][o.it])) (missing[l] ||= []).push(o.it.slice(0, 60));
      return;
    }
    for (const v of Object.values(o)) walk(v);
  };
  walk(exportsObj);
  console.log(file, Object.fromEntries(Object.entries(missing).map(([k, v]) => [k, v.length])));
  const first = Object.values(missing)[0];
  if (first) console.log('  sample missing:', first.slice(0, 8));
}
