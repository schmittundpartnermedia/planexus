// Prüft den Build (dist/client) gegen docs/ABNAHME-magazin-labor-erweitern.md.
// Aufruf nach `npm run build`:  node scripts/check-magazin-labor-erweitern.mjs
// Exit 0 = alle Prüfungen grün, Exit 1 = mindestens eine rot (werden aufgelistet).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "dist/client";
const pages = {
  de: { path: "/magazin/labor-erweitern", file: "magazin/labor-erweitern/index.html", keyword: /labor erweitern/i, list: "magazin/index.html", date: "10. Dezember 2026" },
  en: { path: "/en/magazine/expanding-laboratory-space", file: "en/magazine/expanding-laboratory-space/index.html", keyword: /laborator(y|ies) space|lab(oratory)? expansion|expand(ing)? (a |your )?lab/i, list: "en/magazine/index.html", date: "10 December 2026" },
};
// Offene Kundenzahlen (docs/FRAGEN-kunde-phase3.md) und Preise dürfen nicht vorkommen.
const verboten = [
  /€/, /\bEUR\b/, /\bEuro\b/i,
  /48\s*(Stunden|hours|h\b)/i, /15\s*(bis|to|–|-)\s*20\s*(Jahre|years)/i, /50\+/, /\b10\+/,
  /8\s*(bis|to|–|-)\s*14\s*(Wochen|weeks)/i, /24 Monate und länger|24 months (or|and) (more|longer)/i,
  /Wiederverkauf|resale value/i, /Planexus-Projekt|Planexus project/i,
];

const results = [];
const check = (name, ok, info = "") => results.push({ name, ok: Boolean(ok), info });
const read = (rel) => (existsSync(join(root, rel)) ? readFileSync(join(root, rel), "utf8") : null);
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x27;/g, "'");
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");

function allHtml(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) allHtml(p, out);
    else if (n.endsWith(".html")) out.push(p);
  }
  return out;
}

for (const [lang, pg] of Object.entries(pages)) {
  const html = read(pg.file);
  check(`${lang}: Seite gebaut (${pg.file})`, html);
  if (!html) continue;

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const titleCore = title.replace(/\s*\|\s*Planexus.*$/, "");
  check(`${lang}: Title ≤ 60 Zeichen vor „| Planexus“`, titleCore.length > 0 && titleCore.length <= 60, `${titleCore.length}: ${titleCore}`);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  check(`${lang}: Description ≤ 155 Zeichen`, desc.length > 0 && desc.length <= 155, `${desc.length}`);

  const h1s = [...html.matchAll(/<h1[\s\S]*?<\/h1>/g)].map((m) => text(m[0]).trim());
  check(`${lang}: genau eine H1 mit Keyword`, h1s.length === 1 && pg.keyword.test(h1s[0] || ""), h1s.join(" / "));

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const flat = ld.flatMap((o) => (o["@graph"] ? o["@graph"] : [o]));
  const types = new Set(flat.map((o) => o["@type"]));
  check(`${lang}: Article, BreadcrumbList, FAQPage vorhanden`, ["Article", "BreadcrumbList", "FAQPage"].every((t) => types.has(t)), [...types].join(","));
  const article = flat.find((o) => o["@type"] === "Article");
  check(`${lang}: publisher.logo korrekt`, article?.publisher?.logo?.url === "https://planexus.de/images/planexus-logo.png");
  check(`${lang}: datePublished 2026-12-10`, article?.datePublished === "2026-12-10");

  const faq = flat.find((o) => o["@type"] === "FAQPage");
  const schemaQ = (faq?.mainEntity || []).map((q) => q.name);
  const summaries = [...html.matchAll(/<summary[^>]*>([\s\S]*?)<svg/g)].map((m) => decode(m[1]).replace(/<[^>]+>/g, "").trim());
  const same = schemaQ.length > 0 && schemaQ.length === summaries.length && schemaQ.every((q, i) => q === summaries[i]);
  check(`${lang}: FAQ-Schema wortgleich zu <summary> (${schemaQ.length}/${summaries.length})`, same);

  const art = (html.match(/<article[\s\S]*?<\/article>/) || [""])[0];
  const internal = [...art.matchAll(/href="(\/[^"#]*)/g)].map((m) => m[1]);
  check(`${lang}: ≥ 10 interne Links im Artikel`, internal.length >= 10, `${internal.length}`);
  const broken = [...new Set(internal)].filter((h) => {
    const rel = h.replace(/^\//, "").replace(/\/$/, "");
    return !(existsSync(join(root, rel, "index.html")) || existsSync(join(root, rel)) || (rel === "" && existsSync(join(root, "index.html"))));
  });
  check(`${lang}: alle internen Ziele im Build vorhanden`, broken.length === 0, broken.join(", "));

  // Nur eigener Inhalt: Artikel und FAQ (seitenweite Bausteine wie Lead-Magnet/Fußzeile gehören nicht dazu).
  const faqHtml = [...html.matchAll(/<details[\s\S]*?<\/details>/g)].map((m) => m[0]).join(" ");
  const body = text(art + " " + faqHtml + " " + title + " " + desc);
  const hits = verboten.filter((re) => re.test(body)).map(String);
  check(`${lang}: keine Preise und keine offenen Kundenzahlen`, hits.length === 0, hits.join(" "));

  const imgs = [...art.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
  const imgOk = imgs.length > 0 && imgs.every((i) => /alt="[^"]{10,}"/.test(i) && /loading="lazy"/.test(i) && /width="\d+"/.test(i) && /height="\d+"/.test(i));
  const webp = /<source[^>]+type="image\/webp"/.test(art);
  check(`${lang}: Bilder mit Alt, lazy, Maßen, WebP`, imgOk && webp, `${imgs.length} Bild(er), webp=${webp}`);

  const other = lang === "de" ? pages.en.path : pages.de.path;
  check(`${lang}: hreflang auf Gegenstück`, html.includes(`hreflang="${lang === "de" ? "en" : "de"}" href="https://planexus.de${other}"`));

  const list = read(pg.list) || "";
  check(`${lang}: in Magazinliste mit Datum`, list.includes(`href="${pg.path}"`) && list.includes(pg.date));
}

const sitemap = read("sitemap-0.xml") || "";
check("Sitemap enthält DE und EN", sitemap.includes("https://planexus.de/magazin/labor-erweitern<") && sitemap.includes("https://planexus.de/en/magazine/expanding-laboratory-space<"));

const files = existsSync(root) ? allHtml(root) : [];
for (const [lang, pg] of Object.entries(pages)) {
  const from = files.filter((f) => !f.endsWith(pg.file) && !f.includes(`${lang === "de" ? "magazin" : "en/magazine"}/index.html`) && readFileSync(f, "utf8").match(new RegExp(`<article[\\s\\S]*href="${pg.path}"[\\s\\S]*</article>|<main[\\s\\S]*<p[^>]*>[^<]*<a href="${pg.path}"`)));
  check(`${lang}: mindestens 2 andere Seiten verlinken im Text`, from.length >= 2, `${from.length}`);
}

let red = 0;
for (const r of results) {
  if (!r.ok) red++;
  console.log(`${r.ok ? "GRÜN" : "ROT "}  ${r.name}${r.info ? `  [${r.info}]` : ""}`);
}
console.log(`\n${results.length - red}/${results.length} grün`);
process.exit(red ? 1 : 0);
