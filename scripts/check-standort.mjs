// Prüft im Build (dist/client), dass nur noch der Standort Haigerloch genannt wird.
// Aufruf nach `npm run build`: node scripts/check-standort.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "dist/client";
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html") || p.endsWith(".txt")) files.push(p);
  }
})(root);

// Alte Büro-Angaben, die nirgends mehr stehen dürfen.
const verboten = [
  "Steinbach", "72459", "7435", "Albstadt-Laufen", "Albstadt – Laufen",
  "Firmensitz)", "registered seat", "Büro Albstadt", "office in Albstadt",
  "Sitz Albstadt", "Sitz in Albstadt", "based in Albstadt", "aus Albstadt",
  "from Albstadt", "in Albstadt", "planned in Albstadt", "geplant in Albstadt",
  "Haigerloch works\"", "– Fertigung\"", "GmbH – Büro", "GmbH - Büro", "4273000 ", "7474 / 4273000",
];
// Lebenslauf von Sven Biewald (Ausbildung, IHK) ist Vergangenheit und bleibt.
const erlaubt = [/IHK Albstadt\/Reutlingen/g];

const fehler = [];
for (const f of files) {
  let html = readFileSync(f, "utf8");
  for (const re of erlaubt) html = html.replace(re, "");
  for (const v of verboten) if (html.includes(v)) fehler.push(`${f}: enthält „${v}“`);
}

// Pflicht: Organisation im Layout-Schema trägt die neue Adresse und Geo-Daten.
const start = readFileSync(join(root, "index.html"), "utf8");
for (const muss of ['"streetAddress":"Hospach 1"', '"postalCode":"72401"', '"addressLocality":"Haigerloch"', '"latitude":48.3436602', '"telephone":"+49 7474 4273000"', "Planexus GmbH – Standort"]) {
  if (!start.includes(muss)) fehler.push(`dist/client/index.html: fehlt ${muss}`);
}
for (const [seite, muss] of [
  ["impressum/index.html", "Hospach 1"], ["datenschutz/index.html", "Hospach 1"],
  ["kontakt/index.html", "Hospach 1"], ["en/imprint/index.html", "Hospach 1"],
  ["en/privacy/index.html", "Hospach 1"], ["en/contact/index.html", "Hospach 1"],
]) {
  const html = readFileSync(join(root, seite), "utf8");
  if (!html.includes(muss)) fehler.push(`${seite}: fehlt ${muss}`);
}

console.log(`${files.length} Dateien geprüft.`);
if (fehler.length) {
  console.log(fehler.slice(0, 80).join("\n"));
  console.log(`ROT: ${fehler.length} Befunde`);
  process.exit(1);
}
console.log("GRÜN: nur noch Standort Haigerloch");
