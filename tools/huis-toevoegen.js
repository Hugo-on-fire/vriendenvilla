// Zet nieuwe huizen op de site (gebruikt door de zondagtaak). Gebruik: node tools/huis-toevoegen.js huizen.json
// huizen.json = [{ d:'albufeira'|'lloret'|'chersonissos', name, type:'Villa'|'Huis'|'Appartement'|'Studio', booking:'https://www.booking.com/hotel/..html',
//                  extra:'korte regel uit het antwoord van de verhuurder', checked:'17 december 2026',
//                  sleeps?:8, pool?:true, desc?:'1-2 zinnen, alleen feiten uit de mail/naam', f?:['Privézwembad', ...] }]
// Het script slaat huizen over waarvan de Booking-link al op de site staat. Foto: img/<id>.webp als dat bestand bestaat, anders geen foto.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'index.html');
const list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const q = v => v == null ? 'null' : typeof v === 'string' ? `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'` : String(v);
let s = fs.readFileSync(FILE, 'utf8'); const added = [];
for (const h of list) {
  if (!['albufeira', 'lloret', 'chersonissos'].includes(h.d)) { console.log('OVERGESLAGEN (geen bestemming):', h.name); continue; }
  const enc = encodeURIComponent(h.booking);
  if (s.includes(enc) || s.includes(h.booking)) { console.log('staat al op de site:', h.name); continue; }
  const id = slug(h.name), img = fs.existsSync(path.join(ROOT, 'img', id + '.webp')) ? `img/${id}.webp` : null;
  const stay = 'https://www.anrdoezrs.net/click-101946304-15734767?sid=vriendenvilla&url=' + enc;
  const row = `  [${[h.d, h.name, h.type || 'Villa', h.sleeps ?? null, null, null, h.pool ?? null, 16, false, null, null, 'Booking.com', stay, img, h.extra, h.checked].map(q).join(',')}],\n`;
  const end = s.indexOf('].map(([d,name,type,sleeps');
  s = s.slice(0, end) + row + s.slice(end);
  if (h.desc || h.f) {
    const info = { ...(h.sleeps ? { sleeps: h.sleeps } : {}), ...(h.desc ? { desc: h.desc } : {}), ...(h.f ? { f: h.f } : {}) };
    const k = s.indexOf('const INFO = {') + 'const INFO = {'.length;
    s = s.slice(0, k) + `\n  ${JSON.stringify(id)}: ${JSON.stringify(info)},` + s.slice(k);
  }
  added.push(`${h.name} (${id}${img ? ', met foto' : ', nog geen foto'})`);
}
fs.writeFileSync(FILE, s);
console.log(added.length ? 'toegevoegd: ' + added.join('; ') : 'geen nieuwe huizen');
