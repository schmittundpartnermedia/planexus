# Abnahme: Faktenprüfung Magazin „Klimatisierung im Laborcontainer“ (DE/EN)

Auftrag (10.12.2026): Alle Norm- und Zahlenaussagen des Artikels
`/magazin/laborcontainer-klimatisierung-lueftung-normen` und seines Gegenstücks
`/en/magazine/lab-container-hvac-ventilation-standards` gegen öffentliche Primärquellen prüfen,
Unbelegtes streichen oder korrekt mit Quelle formulieren. Stufe: **technik** (Berichtigung an bestehender Seite).

Regel für Normen hinter Bezahlschranke (DIN, VDI, SIA, ÖNORM): Es wird nur zitiert, was öffentlich prüfbar ist
(Titel, Ausgabe, Anwendungsbereich laut Herausgeber). Zahlen „aus“ solchen Normen, die öffentlich nicht nachprüfbar
sind, fliegen raus. Planungs-Richtwerte ohne Quelle fliegen raus oder werden als Annahme eines Rechenbeispiels markiert.

Prüfung: `node scripts/check-magazin-klimatisierung.mjs` nach `npm run build` (prüft `dist/client`).

| # | Wenn … | dann … |
|---|---|---|
| A1 | man die DE- oder EN-Seite liest | steht nirgends „25 m³/h pro Person“ / „per person“, und nirgends, dass die DIN 1946-7 einen 8-fachen Luftwechsel fordert. |
| A2 | man die Luftwechsel-Aussage liest | steht dort 25 m³/h je m² Nutzfläche mit Quelle **TRGS 526 Nr. 6.2.5**, inklusive der Abweichungsregel (Gefährdungsbeurteilung, Kennzeichnung „Achtung: Reduzierter Luftwechsel!“). |
| A3 | man die DIN 1946-7 erwähnt findet | steht die gültige Ausgabe **DIN 1946-7:2022-08** mit Titel und Anwendungsbereich laut DIN Media; keine Zahlenwerte, die der Norm zugeschrieben werden. |
| A4 | man die Unterdruck-Aussagen liest | steht: Pflicht nach **TRBA 100 Nr. 4.4.2** (Schutzstufe 3, ständiger kontrollierter Unterdruck, Alarm, HEPA-Abluft); Schutzstufe 2 und (**)-Biostoffe nach Gefährdungsbeurteilung; keine Pascal-Werte als Norm-Vorgabe; nicht mehr „BSL-2 Unterdruck vorgeschrieben“. |
| A5 | man die Abzugs-Aussagen liest | steht keine „geforderte“ Frontalgeschwindigkeit 0,3–0,5 m/s mehr; stattdessen TRGS 526 Nr. 6.3.1 (selbsttätige Überwachung, optischer und akustischer Alarm) und Nr. 7.3 (mindestens jährliche Prüfung). |
| A6 | man die Luftwechsel-Tabelle liest | gibt es keine Luftwechselzahlen mehr, die ASR A3.6, TRBA 100 oder ISO 14644/EU-GMP zugeschrieben werden; jede Zeile nennt nur, was die Quelle wirklich regelt (ASR A3.6: CO₂ 1000 ppm; Annex 1: Partikelgrenzwerte Tabelle 1). |
| A7 | man die Länder-Abschnitte liest | wird ÖNORM H 6020 nicht mehr als Laborlüftungsnorm geführt (sie gilt für medizinisch genutzte Räume) und SIA 382/1 nicht als „Pendant zu DIN 1946-7“. |
| A8 | man Energie-Aussagen liest | stehen keine unbelegten Prozentwerte (40–60 %, 30–50 %, 20–30 %, 60–80 %) mehr; der Hauptenergiebedarf wird mit der DGUV-Schrift FBRCI-022 belegt. |
| A9 | man die Wartungstabelle liest | stehen Abzugsprüfung „mindestens jährlich, TRGS 526 Nr. 7.3“, Reinraum-Requalifizierung „höchstens 6/12 Monate, EU-GMP Annex 1 Nr. 4.32“ und Kältemittel-Dichtheitskontrolle „abhängig von CO₂-Äquivalent, VO (EU) 2024/573 Art. 5“; keine unbelegten VDI-6022-Intervalle. |
| A10 | man die Filter-Aussagen liest | stehen H13 ≥ 99,95 % und H14 ≥ 99,995 % (DIN EN 1822-1), keine falsche Gleichsetzung F7 = „ISO ePM1 60 %“ und kein „HEPA Pflicht ab ISO 7“. |
| A11 | man Temperaturangaben liest | stehen die Mindestwerte der **ASR A3.5** (20 °C sitzend, 19 °C stehend bei leichter Arbeit; 26 °C als Obergrenze-Sollwert) statt einer unbelegten Labortyp-Tabelle. |
| A12 | man die FAQ prüft | ist jedes `name` im FAQPage-JSON-LD wortgleich mit der sichtbaren `<summary>`-Frage, und die Antworttexte enthalten keine der in A1, A4, A8 gestrichenen Aussagen. |
| A13 | man ans Artikelende scrollt | steht ein Quellenblock mit allen genutzten Primärquellen (Ausgabe/Stand). |
| A14 | man das Article-Schema prüft | ist `dateModified` 2026-12-10; Title ≤ 60 Zeichen, Description ≤ 155 Zeichen, genau eine H1, ≥ 10 interne Links, alle internen Ziele existieren. |
| A15 | man die EN-Seite liest | gelten A1–A14 sinngemäß in British English. |
| A16 | `npm run build` und `npm run check` laufen | laufen beide ohne Fehler durch; das Prüfskript ist grün (vor der Berichtigung rot). |
