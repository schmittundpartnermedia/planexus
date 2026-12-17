// Prüft die Magazin-Meldung „Neue Laborcontainer-Fertigung in Haigerloch“ (DE/EN) im Build.
// Aufruf nach `npm run build`: node scripts/pruefung/magazin-fertigung-haigerloch.mjs
import { readFileSync, existsSync } from 'node:fs';

const DIST = 'dist/client';
const seiten = [
  { lang: 'de', pfad: '/magazin/laborcontainer-fertigung-haigerloch', liste: '/magazin', datum: '17. Dezember 2026', anderePfad: '/en/magazine/lab-container-production-haigerloch' },
  { lang: 'en', pfad: '/en/magazine/lab-container-production-haigerloch', liste: '/en/magazine', datum: '17 December 2026', anderePfad: '/magazin/laborcontainer-fertigung-haigerloch' },
];
let fehler = 0;
const melde = (ok, text) => { console.log(`${ok ? 'OK  ' : 'ROT '} ${text}`); if (!ok) fehler++; };
const datei = (pfad) => `${DIST}${pfad === '/' ? '' : pfad}/index.html`;
const lies = (pfad) => (existsSync(datei(pfad)) ? readFileSync(datei(pfad), 'utf8') : null);
const ohneTags = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const entities = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const s of seiten) {
  const html = lies(s.pfad);
  melde(!!html, `${s.lang}: Seite ${s.pfad} existiert`);
  if (!html) continue;

  const title = entities((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const ohneMarke = title.replace(/ \| Planexus$/, '');
  melde(ohneMarke.length > 0 && ohneMarke.length <= 60, `${s.lang}: Title ${ohneMarke.length} Zeichen (≤ 60): „${ohneMarke}“`);
  const desc = entities((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  melde(desc.length > 0 && desc.length <= 155, `${s.lang}: Description ${desc.length} Zeichen (≤ 155)`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  melde(h1 === 1, `${s.lang}: genau eine H1 (${h1})`);

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const typen = ld.flatMap((x) => (Array.isArray(x['@graph']) ? x['@graph'] : [x])).map((x) => x['@type']);
  for (const t of ['NewsArticle', 'BreadcrumbList', 'FAQPage']) melde(typen.includes(t), `${s.lang}: Schema ${t}`);
  const artikel = ld.find((x) => x['@type'] === 'NewsArticle');
  melde(artikel?.publisher?.logo?.url === 'https://planexus.de/images/planexus-logo.png', `${s.lang}: publisher.logo`);

  const faq = ld.find((x) => x['@type'] === 'FAQPage');
  const fragenSchema = (faq?.mainEntity || []).map((q) => q.name);
  const fragenSichtbar = [...html.matchAll(/<summary[^>]*>\s*([\s\S]*?)\s*<svg/g)].map((m) => entities(m[1].replace(/<[^>]+>/g, '').trim()));
  melde(fragenSchema.length >= 3 && JSON.stringify(fragenSchema) === JSON.stringify(fragenSichtbar), `${s.lang}: FAQ-Schema = sichtbare Fragen (${fragenSchema.length}/${fragenSichtbar.length})`);

  const artikelHtml = (html.match(/<article[\s\S]*?<\/article>/) || [''])[0];
  const links = [...new Set([...artikelHtml.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]))];
  const kaputt = links.filter((l) => !existsSync(datei(l)));
  melde(links.length >= 10, `${s.lang}: ${links.length} verschiedene interne Links im Artikel (≥ 10)`);
  melde(kaputt.length === 0, `${s.lang}: alle Linkziele im Build vorhanden${kaputt.length ? ' – fehlt: ' + kaputt.join(', ') : ''}`);
  melde(/aria-label="Breadcrumb"|Breadcrumb/.test(artikelHtml), `${s.lang}: sichtbare Brotkrümel`);

  const imgs = [...artikelHtml.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
  melde(imgs.length > 0 && imgs.every((i) => /alt="[^"]{10,}"/.test(i) && /width="\d+"/.test(i) && /height="\d+"/.test(i)), `${s.lang}: Bilder mit Alt-Text und Maßen (${imgs.length})`);
  melde(/type="image\/webp"/.test(artikelHtml), `${s.lang}: WebP-Quelle`);

  const text = ohneTags(html);
  melde(!/€|\bEUR\b|\bEuro\b/.test(text), `${s.lang}: keine Preise/€`);
  melde(!/Albstadt/.test(text), `${s.lang}: kein „Albstadt“`);
  melde(/og-fertigung-haigerloch(-en)?\.(jpg|webp)/.test(artikelHtml) && /(Foto|Photo): Thomas Kost/.test(text), `${s.lang}: Zeitungsfoto mit Fotonachweis Thomas Kost`);
  const og = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1] || '';
  melde(/\/images\/magazin\/og-fertigung-haigerloch(-en)?\.jpg$/.test(og) && existsSync(DIST + og.replace('https://planexus.de', '')), `${s.lang}: Teilen-Bild = Zeitungsfoto-Grafik (${og})`);
  melde(/href="tel:\+4974744273000"/.test(artikelHtml), `${s.lang}: Telefon anklickbar`);
  melde(html.includes(`hreflang="${s.lang === 'de' ? 'en' : 'de'}" href="https://planexus.de${s.anderePfad}"`), `${s.lang}: hreflang auf ${s.anderePfad}`);

  const liste = lies(s.liste) || '';
  const pos = liste.indexOf(s.pfad);
  const ersterArtikel = liste.search(/href="\/(en\/magazine|magazin)\/[a-z0-9-]+"/);
  melde(pos > -1 && liste.indexOf(s.pfad) <= ersterArtikel + 20 && liste.includes(s.datum), `${s.lang}: oben in ${s.liste} mit Datum ${s.datum}`);
}

const sitemap = existsSync(`${DIST}/sitemap-0.xml`) ? readFileSync(`${DIST}/sitemap-0.xml`, 'utf8') : '';
for (const s of seiten) melde(sitemap.includes(`https://planexus.de${s.pfad}<`), `Sitemap enthält ${s.pfad}`);

const ueber = lies('/ueber-uns') || '';
melde(ueber.includes('/magazin/laborcontainer-fertigung-haigerloch'), 'Über uns verlinkt auf den Beitrag');

console.log(fehler ? `\n${fehler} Prüfung(en) ROT` : '\nAlle Prüfungen grün');
process.exit(fehler ? 1 : 0);
