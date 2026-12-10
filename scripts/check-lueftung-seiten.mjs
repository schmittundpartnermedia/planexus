// Prüfskript: Lüftungs-Normaussagen auf allen Seiten (Abnahme docs/ABNAHME-lueftung-seiten.md)
// Aufruf nach dem Build: node scripts/check-lueftung-seiten.mjs [dist/client]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || 'dist/client';
let ok = 0, fail = 0;
const res = (good, label, detail = '') => {
  good ? ok++ : fail++;
  console.log(`${good ? 'GRÜN' : 'ROT  '} ${label}${detail ? `  [${detail}]` : ''}`);
};

// A1–A9: Aussagen, die auf keiner Seite mehr stehen dürfen (geprüft im rohen HTML inkl. JSON-LD)
const verboten = [
  ['A1 DIN 1946-7 mit 8-fach/8 pro Stunde', /DIN 1946-7[^.<]{0,80}(8-fach|8\/h|≥ ?8|8 air changes|typisch 8|typically 8)|(8-fach|≥ ?8\/h|8 air changes|8\/h)[^.<]{0,60}DIN 1946-7/i],
  ['A1 typisch 8/h', /typisch 8\/h|typically 8\/h/],
  ['A2 25 m³/h der DIN 1946-7 zugeschrieben', /Nach (<strong>)?DIN 1946-7(<\/strong>)? (gilt|ist die Raumlufttechnik)|Under (<strong>)?DIN 1946-7|mind\. 25 m³\/h je m² Laborfläche|min\. 25 m³\/h per m² of laboratory area|DIN 1946-7 \(≥ 25/],
  ['A3 Verordnungsgeber fordert −50 Pa', /fordert der Verordnungsgeber|the ordinance requires/],
  ['A3 BSL-2 dP −15 Pa als TRBA-Wert', /dP [-−]15 Pa/],
  ['A3 BSL-2 braucht H13 und höhere Luftwechsel nach DIN', /H13-Endfilter|H13 terminal filters|Luftwechselraten nach <strong[^>]*>DIN 1946-7|air-change rates to <strong[^>]*>DIN 1946-7/],
  ['A4 DGUV 213-053 (existiert nicht)', /213-053/],
  ['A4 Explosionsschutzdokument nach BetrSichV §6', /Explosionsschutzdokument nach BetrSichV ?§ ?6|explosion protection document (under|to) BetrSichV ?§ ?6/],
  ['A5 ÖNORM H 6020 als Lüftungsnorm', /ÖNORM H 6020 \((Lüftung|ventilation)\)/],
  ['A6 veraltete Ausgabe DIN 1946-7:2009', /1946-7:2009/],
  ['A7 VDI 2167 (Krankenhaus-RLT, Blatt 1 zurückgezogen)', /VDI 2167/],
  ['A8 Luftwechsel ≥20–60/h der ISO 14644-4 zugeschrieben', /Luftwechsel ≥ ?20-60|air changes ≥ ?20–60/],
  ['A8 0,5 m/s ±20 % der DIN EN 14175 zugeschrieben', /Face-Velocity nach DIN EN 14175 \(0,5|face velocity to DIN EN 14175 \(0\.5/],
  ['A9 Luftwechselberechnung „nach DIN 1946-7“', /Luftwechselberechnung nach DIN 1946-7|air-change calculation to DIN 1946-7/],
  ['A9 RiSU-Paragrafen ohne Beleg', /RiSU §3\.6|RiSU §3\.13|RiSU §3\.6|RiSU section 3\.6/],
];

// A10: belegte Aussagen, die auf der jeweiligen Seite stehen müssen
const seiten = {
  'index.html': [/TRGS 526, DIN 1946-7, ASR A3\.6/],
  'en/index.html': [/TRGS 526, DIN 1946-7, ASR A3\.6/],
  'laborcontainer-berlin/index.html': [/TRBA 100 für Schutzstufe 3 \(Nr\. 4\.4\.2\)/],
  'laborcontainer-hamburg/index.html': [/TRBA 100 für Schutzstufe 3 \(Nr\. 4\.4\.2\)/],
  'laborcontainer-muenchen/index.html': [/TRBA 100 für Schutzstufe 3 \(Nr\. 4\.4\.2\)/],
  'en/lab-containers-berlin/index.html': [/TRBA 100 requires for containment level 3 \(no\. 4\.4\.2\)/],
  'en/lab-containers-hamburg/index.html': [/TRBA 100 requires for containment level 3 \(no\. 4\.4\.2\)/],
  'en/lab-containers-munich/index.html': [/TRBA 100 requires for containment level 3 \(no\. 4\.4\.2\)/],
  'branchen/forschung-hochschule/index.html': [/25 m³\/h je m² nach TRGS 526/],
  'en/industries/research-universities/index.html': [/25 m³\/h per m² to TRGS 526/],
  'branchen/bildung/index.html': [/DIN 1946-7:2022-08|Ausgabe 2022-08/],
  'en/industries/education/index.html': [/2022-08/],
  'magazin/laborcontainer-laborabzug-din-en-14175/index.html': [/TRGS 526<\/strong> in Nr\. 6\.2\.5|TRGS 526 Nr\. 6\.2\.5/],
  'en/magazine/lab-container-fume-hood-din-en-14175/index.html': [/TRGS 526 no\. 6\.2\.5|TRGS 526<\/strong> in no\. 6\.2\.5/],
  'magazin/laborcontainer-energiewende-h2-batterie-ex-schutz/index.html': [/GefStoffV § 6 Abs\. 9/],
  'en/magazine/lab-container-energy-transition-h2-battery-ex-protection/index.html': [/GefStoffV section 6\(9\)/],
  'magazin/laborcontainer-digitalisierung-lims-iot-remote-monitoring/index.html': [/DIN 1946-7:2022-08/, /TRBA 100 Nr\. 4\.4\.2/],
  'en/magazine/lab-container-digitalization-lims-iot-remote-monitoring/index.html': [/DIN 1946-7:2022-08/, /TRBA 100 no\. 4\.4\.2/],
  'magazin/uebergangslabor-sanierung-mietcontainer/index.html': [/DIN 1946-7:2022-08/],
  'en/magazine/temporary-lab-renovation-rental-containers/index.html': [/DIN 1946-7:2022-08/],
  'magazin/laborcontainer-kosten-preise-2026/index.html': [/schreibt die TRBA 100 weder Unterdruck noch HEPA-Abluft vor/],
  'en/magazine/lab-container-costs-prices-2026/index.html': [/TRBA 100 prescribes neither negative pressure nor HEPA extract/],
};

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out); else if (n.endsWith('.html')) out.push(p);
  }
  return out;
}
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// A1–A9 über alle gebauten Seiten
const alle = walk(root);
for (const [label, re] of verboten) {
  const treffer = alle.filter((p) => re.test(decode(readFileSync(p, 'utf8'))));
  res(treffer.length === 0, `nirgends mehr: ${label}`, treffer.slice(0, 4).map((p) => p.replace(root + '/', '')).join(', '));
}

// A10 Pflichtaussagen + A11 FAQ-Abgleich je geänderter Seite
for (const [rel, pflicht] of Object.entries(seiten)) {
  const p = join(root, rel);
  if (!existsSync(p)) { res(false, `${rel}: Seite gebaut`); continue; }
  const html = decode(readFileSync(p, 'utf8'));
  for (const re of pflicht) res(re.test(html), `${rel}: belegt enthalten ${re.source.slice(0, 50)}`);
  const names = [...html.matchAll(/"@type":"Question","name":"([^"]*)"/g)].map((m) => m[1]);
  if (names.length) {
    const sichtbar = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const fehlt = names.filter((n) => !sichtbar.includes(n));
    res(fehlt.length === 0, `${rel}: FAQ-Schema wortgleich zur sichtbaren Frage (${names.length - fehlt.length}/${names.length})`, fehlt.slice(0, 2).join(' | '));
  }
}

console.log(`\n${ok}/${ok + fail} grün`);
process.exit(fail ? 1 : 0);
