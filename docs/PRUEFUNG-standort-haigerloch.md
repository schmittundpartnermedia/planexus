# Prüfung: Ein Standort Haigerloch (10.12.2026)

Gegenprobe: `node scripts/check-standort.mjs` vor der Änderung (frischer Build von main c10d692): **ROT, 1274 Befunde**.
Nach der Änderung: frischer `npm run build` (exit 0), `npm run check` (0 Fehler, 0 Warnungen), Prüfskript **GRÜN** (147 Dateien).

| Satz | geprüft wie | Ergebnis |
|---|---|---|
| 1 Footer | Text von dist/client/impressum, datenschutz, kontakt, en/imprint, en/contact | „Standort/Location Hospach 1 72401 Haigerloch +49 7474 4273000 info@planexus.de“; keine Spalte Büro/Fertigung (Footer jetzt 3 Spalten) |
| 2 Impressum | Text dist/client/impressum, en/imprint | Hospach 1, 72401 Haigerloch; „Angaben gemäß § 5 DDG“, Haftung §§ 7–10 DDG; EN „Section 5 DDG“ |
| 3 Datenschutz | Text dist/client/datenschutz | „Verantwortliche Stelle Planexus GmbH Hospach 1 72401 Haigerloch … +49 7474 4273000“; EN privacy per Prüfskript |
| 4 Kontakt | Text dist/client/kontakt, en/contact; Quelle Map | eine Karte „Standort“/„Location“; Map Mittelpunkt und einziger Marker 48.3436602 / 8.7965042, Zoom 13 |
| 5 JSON-LD | JSON aus dist/client/index.html geparst | Organization und LocalBusiness: address Hospach 1/72401/Haigerloch, geo 48.3436602/8.7965042, telephone +49 7474 4273000, location = 1 Ort „Planexus GmbH – Standort“; Branchen-, Money-, Team-Seiten per Prüfskript ohne alte Werte |
| 6 Keine Altadresse | Prüfskript über alle 147 HTML/TXT-Dateien | 0 Treffer; Albstadt nur im Lebenslauf Sven Biewald (Ausbildung Mayer & Cie., IHK Albstadt/Reutlingen) |
| 7 Telefon | `grep -rhoE 'href="tel:[^"]*"' dist/client` | 556 × tel:+4974744273000, keine andere Nummer |
| 8 Build/Check | siehe oben | sauber |

Koordinaten: OpenStreetMap/Nominatim, Weg „Hospach“, 72401 Haigerloch (osm way 676305261): 48.3436602, 8.7965042.
