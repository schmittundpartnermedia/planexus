// Prüft den Build (dist/client) gegen docs/ABNAHME-klimatisierung-fakten.md.
// Aufruf nach `npm run build`:  node scripts/check-magazin-klimatisierung.mjs [dist/client]
// Exit 0 = alle Prüfungen grün, Exit 1 = mindestens eine rot (werden aufgelistet).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] || "dist/client";
const pages = {
  de: { file: "magazin/laborcontainer-klimatisierung-lueftung-normen/index.html" },
  en: { file: "en/magazine/lab-container-hvac-ventilation-standards/index.html" },
};

// Aussagen, die nach der Faktenprüfung nicht mehr vorkommen dürfen (DE + EN).
const verboten = [
  ["A1 25 m³/h pro Person", /m³\/h (pro|per|je) Person/i],
  ["A1 DIN 1946-7 fordert 8-fach", /1946-7[^.]{0,80}(8-fach|8×|8x|eightfold|8 air changes|achtfach)/i],
  ["A1 8-fach als Pflicht", /(mindestens|at least) (8-fach|an eightfold)/i],
  ["A4 BSL-2 Unterdruck vorgeschrieben", /Unterdruck (ist )?vorgeschrieben|negative pressure is prescribed/i],
  ["A4 Pascal-Spannen als Vorgabe", /[-−–]\s?10 (bis|to) [-−–]\s?30 Pa|[-−–]\s?15 Pa|[-−–]\s?30 Pa|[-−–]\s?50 (bis|to) [-−–]\s?80 Pa/],
  ["A5 Frontalgeschwindigkeit 0,3–0,5 gefordert", /0[,.]3 (bis|to) 0[,.]5 m\/s/],
  ["A6 ASR A3.6 Luftwechsel 2–4", /2[–-]4×/],
  ["A6 Reinraum 300–600-fach", /300[–-]600|600-fach|600-fold/],
  ["A7 SIA 382/1 Pendant/ersetzt DIN", /Pendant zu DIN 1946-7|counterpart to DIN 1946-7|SIA 382\/1 (ersetzt|replaces)/i],
  ["A7 ÖNORM H 6020 als Laborlüftung", /ÖNORM H 6020[^<]{0,60}(Labor|laborator|regelt lüftungstechnische|regulates ventilation)/i],
  ["A8 40–60 % Energie", /40 (bis|to) 60 ?(%|Prozent|per cent)|40–60 %/],
  ["A8 30–50 % Einsparung", /30 (bis|to) 50 ?(%|Prozent|per cent)/],
  ["A8 EC 20–30 %", /20 (bis|to) 30 ?(%|Prozent|per cent)/],
  ["A8 WRG 60–80 %", /60 (bis|to) 80 ?(%|Prozent|per cent)/],
  ["A10 F7 = ePM1 60", /ePM1 60/],
  ["A10 HEPA Pflicht ab ISO 7", /(Pflicht|mandatory) in (Reinräumen|cleanrooms) (ab|from) ISO/i],
  ["A11 DIN 1946-7 Feuchte 30–65", /30 (bis|to) 65 ?%/],
  ["A9 VDI 6022 Monatskontrolle", /Monatlich<\/td>\s*<td[^>]*>VDI 6022|Monthly<\/td>\s*<td[^>]*>VDI 6022/],
  ["Verbindliche TRGS (falsch: Vermutungswirkung)", /verbindliche technische Regel|binding technical rule/i],
];

// Aussagen, die mit Quelle vorkommen müssen.
const pflicht = [
  ["A2 TRGS 526 Nr. 6.2.5 mit 25 m³/h je m²", /25 m³\/h (je|per) (m²|square metre)[^.]{0,80}Nutzfläche|25 m³\/h (je|per) m² (of )?(usable )?(laboratory )?floor area/i, /TRGS 526 (Nr\.|no\.) 6\.2\.5/],
  ["A2 Kennzeichnung reduzierter Luftwechsel", /Achtung: Reduzierter Luftwechsel!/],
  ["A3 DIN 1946-7:2022-08", /DIN 1946-7:2022-08/],
  ["A4 TRBA 100 Nr. 4.4.2", /TRBA 100 (Nr\.|no\.) 4\.4\.2/],
  ["A5 TRGS 526 Nr. 6.3.1", /TRGS 526 (Nr\.|no\.) 6\.3\.1/],
  ["A5/A9 TRGS 526 Nr. 7.3", /TRGS 526 (Nr\.|no\.) 7\.3/],
  ["A6 ASR A3.6 CO₂ 1000 ppm", /1[.,]?000 ppm/],
  ["A6 Annex 1 Tabelle 1", /Annex 1[^.]{0,60}(Tabelle|Table) 1/],
  ["A8 DGUV FBRCI-022", /FBRCI-022/],
  ["A9 Annex 1 Nr. 4.32", /(Nr\.|no\.) 4\.32/],
  ["A9 VO (EU) 2024/573", /2024\/573/],
  ["A10 DIN EN 1822-1", /EN 1822-1/],
  ["A11 ASR A3.5", /ASR A3\.5/],
];

const results = [];
const check = (name, ok, info = "") => results.push({ name, ok: Boolean(ok), info });
const read = (rel) => (existsSync(join(root, rel)) ? readFileSync(join(root, rel), "utf8") : null);
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x27;/g, "'");
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");

for (const [lang, pg] of Object.entries(pages)) {
  const html = read(pg.file);
  check(`${lang}: Seite gebaut (${pg.file})`, html);
  if (!html) continue;

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const flat = ld.flatMap((o) => (o["@graph"] ? o["@graph"] : [o]));
  const article = flat.find((o) => o["@type"] === "Article");
  const faq = flat.find((o) => o["@type"] === "FAQPage");

  const art = (html.match(/<article[\s\S]*?<\/article>/) || [""])[0];
  const faqText = (faq?.mainEntity || []).map((q) => `${q.name} ${q.acceptedAnswer?.text || ""}`).join(" ");
  // Geprüft wird sichtbarer Artikeltext (mit HTML für Tabellenregeln), FAQ-JSON-LD und Article-Beschreibung.
  const haystack = `${text(art)} ${art} ${faqText} ${article?.description || ""}`;

  for (const [name, re] of verboten) {
    const m = haystack.match(re);
    check(`${lang}: nicht mehr enthalten – ${name}`, !m, m ? m[0].slice(0, 80) : "");
  }
  for (const [name, ...res] of pflicht) {
    check(`${lang}: belegt enthalten – ${name}`, res.every((re) => re.test(haystack)));
  }

  const schemaQ = (faq?.mainEntity || []).map((q) => q.name);
  const summaries = [...html.matchAll(/<summary[^>]*>([\s\S]*?)<svg/g)].map((m) => decode(m[1]).replace(/<[^>]+>/g, "").trim());
  check(`${lang}: A12 FAQ-Schema wortgleich zu <summary> (${schemaQ.length}/${summaries.length})`,
    schemaQ.length > 0 && schemaQ.length === summaries.length && schemaQ.every((q, i) => q === summaries[i]));

  check(`${lang}: A13 Quellenblock vorhanden`, /id="quellen"/.test(art));
  check(`${lang}: A14 dateModified 2026-12-10`, article?.dateModified === "2026-12-10", article?.dateModified);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "").replace(/\s*\|\s*Planexus.*$/, "");
  check(`${lang}: A14 Title ≤ 60`, title.length > 0 && title.length <= 60, `${title.length}`);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  check(`${lang}: A14 Description ≤ 155`, desc.length > 0 && desc.length <= 155, `${desc.length}`);
  check(`${lang}: A14 genau eine H1`, (html.match(/<h1[\s>]/g) || []).length === 1);
  const internal = [...art.matchAll(/href="(\/[^"#]*)/g)].map((m) => m[1]);
  check(`${lang}: A14 ≥ 10 interne Links im Artikel`, internal.length >= 10, `${internal.length}`);
  const broken = [...new Set(internal)].filter((h) => {
    const rel = h.replace(/^\//, "").replace(/\/$/, "");
    return !(existsSync(join(root, rel, "index.html")) || existsSync(join(root, rel)) || (rel === "" && existsSync(join(root, "index.html"))));
  });
  check(`${lang}: A14 alle internen Ziele vorhanden`, broken.length === 0, broken.join(", "));
}

let red = 0;
for (const r of results) {
  if (!r.ok) red++;
  console.log(`${r.ok ? "GRÜN" : "ROT "}  ${r.name}${r.info ? `  [${r.info}]` : ""}`);
}
console.log(`\n${results.length - red}/${results.length} grün`);
process.exit(red ? 1 : 0);
