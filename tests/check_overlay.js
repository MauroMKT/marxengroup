// Checks that every {it,...} field in legal.js / serviceDetails.js has a translation for each overlay locale
const fs = require('fs');
const path = require('path');
const base = '/app/frontend/src/data/';
const overlay = JSON.parse(fs.readFileSync(base + 'i18n_overlay.json', 'utf8'));
function load(file) {
  let src = fs.readFileSync(base + file, 'utf8');
  src = src.replace(/^import .*$/gm, '').replace(/export const /g, 'exports.');
  const m = { exports: {} };
  new Function('exports', src)(m.exports);
  return m.exports;
}
const missing = {};
let total = 0;
function walk(o, file) {
  if (Array.isArray(o)) return o.forEach((x) => walk(x, file));
  if (o && typeof o === 'object') {
    if (typeof o.it === 'string') {
      total++;
      for (const loc of Object.keys(overlay)) {
        if (!o[loc] && !overlay[loc][o.it]) {
          (missing[loc] = missing[loc] || []).push(file + ': ' + o.it.slice(0, 70));
        }
      }
      return;
    }
    Object.values(o).forEach((x) => walk(x, file));
  }
}
for (const f of ['legal.js', 'serviceDetails.js']) {
  try { walk(load(f), f); } catch (e) { console.log('load fail', f, e.message); }
}
console.log('total it fields', total);
for (const [loc, arr] of Object.entries(missing)) {
  console.log(loc, 'missing', arr.length);
  arr.slice(0, 5).forEach((s) => console.log('   ', s));
}
if (!Object.keys(missing).length) console.log('ALL TRANSLATED');
