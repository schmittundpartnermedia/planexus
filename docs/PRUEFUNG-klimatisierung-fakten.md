# Prüfprotokoll: Faktenprüfung Magazin „Klimatisierung im Laborcontainer“ (DE/EN)

Abnahme: `docs/ABNAHME-klimatisierung-fakten.md` · Stufe: technik · Branch `klimatisierung-fakten` · Stand 10.12.2026
Seiten: `/magazin/laborcontainer-klimatisierung-lueftung-normen`, `/en/magazine/lab-container-hvac-ventilation-standards`

## 1. Befunde: Aussage vorher → Primärquelle → Berichtigung

| # | Aussage vorher (DE, EN sinngemäß gleich) | Primärquelle (öffentlich) | Berichtigung |
|---|---|---|---|
| B1 | „DIN 1946-7 fordert mindestens 25 m³/h pro Person und zusätzlich 8-fachen Luftwechsel“ (Text, Säulen-Box, FAQ) | TRGS 526 Nr. 6.2.5 Abs. 1 (BAuA, Feb. 2008; Volltext BGN-Branchenwissen, wörtlich auch in DGUV FBRCI-022): „25 m³/h je m² Nutzfläche“. DIN 1946-7 ist kostenpflichtig, die Zahl ist öffentlich nicht belegbar. | 25 m³/h je m² Nutzfläche mit Quelle TRGS 526 Nr. 6.2.5, Abweichungsregel (Gefährdungsbeurteilung, „kleinster Maßstab“, Schild „Achtung: Reduzierter Luftwechsel!“, im Einzelfall mehr). Keine 8-fach-Pflicht mehr; 9-fach nur noch als Rechenergebnis 30 m² × 25 ÷ 81 m³. |
| B2 | DIN 1946-7 ohne Ausgabe bzw. als Quelle von Zahlenwerten | DIN Media, Produktseite DIN 1946-7:2022-08 (Titel, Ersatz für 2009-07, Anwendungsbereich) | Nur noch Ausgabe, Titel, Anwendungsbereich; Hinweis, dass die Norm nicht regelt, ob eine RLT-Anlage nötig ist, und dass die „25 m³/h“ aus der TRGS stammen. |
| B3 | TRGS 526 als „verbindliche technische Regel“ | TRGS 400 Nr. 6, zitiert in DGUV FBRCI-022: Vermutungswirkung, Abweichung mit gleichwertigem Schutz | „Wer ihre Maßnahmen umsetzt, kann davon ausgehen …; wer abweicht, muss … nachweisen“. |
| B4 | „Unterdruck bei BSL-2 vorgeschrieben“, Pascal-Spannen (−10 bis −30 Pa usw.) als Norm-Vorgabe | TRBA 100 (Nov. 2025) Nr. 4.3 Abs. 10 (SS2: kein Unterdruck), Nr. 4.4.1 Abs. 8 (RG3(**) nach GBU), Nr. 4.4.2 Abs. 8 (SS3: ständiger kontrollierter Unterdruck, Druckgefälle Schleuse–Labor, Alarm, HEPA, keine Rückführung); keine Pa-Werte in der TRBA | Pflicht nur ab Schutzstufe 3, (**) nach GBU, SS2 kein Unterdruck; Druckdifferenz legt die Planung fest (Verweis ABAS-Empfehlung 16/2010). Pa nur noch für Reinräume: Annex 1 Nr. 4.14 „mindestens 10 Pa“ als Richtwert. |
| B5 | Abzug: „den geforderten Frontalgeschwindigkeitsbereich von 0,3 bis 0,5 m/s einhalten“ | TRGS 526 Nr. 4.11.1, 6.3.1 Abs. 1/4/5, 7.3 – keine Einströmgeschwindigkeit genannt | Rückhaltung, Luftzufuhr bei geschlossenem Schieber, selbsttätige Überwachung mit optischem und akustischem Alarm (Motorleuchte reicht nicht), Prüfung jährlich bzw. Überwachung spätestens alle 3 Jahre. Satz „TRGS 526 nennt keine Einströmgeschwindigkeit“. |
| B6 | Säulen-Box „Luftwechsel 8–15× pro Stunde“; Luftwechsel-Tabelle: ASR A3.6 „2–4-fach“, Reinraum „300–600-fach“, BSL-Werte | ASR A3.6 (2012/2018) Nr. 6.3, Tabelle 1 (CO₂ 1000 ppm), Nr. 2 Abs. 3; TRBA 100 ohne Luftwechselzahlen; EU-GMP Annex 1 (2022) Tabelle 1 (Partikel), keine Luftwechselzahlen | Tabelle nennt je Regel nur, was sie verlangt (CO₂, m²-Wert, Schutzziel, Partikelgrenzwerte). |
| B7 | Säulen-Box „20–25 °C ± 1–2 K“, FAQ „20 bis 25 °C bei maximal ±2 K“, Labortyp-Tabelle (z. B. Standardlabor 20–25 °C ± 2 K) ohne Quelle; „Temperaturbereich 20 bis 26 °C“ der DIN zugeschrieben | ASR A3.5 (2010/2022) Tabelle 1, Nr. 4.2 Abs. 3, Nr. 4.4 | Mindestwerte 20 °C sitzend / 19 °C stehend bei leichter Arbeit, 26 °C Soll-Obergrenze; engere Werte aus Verfahren und Geräten. |
| B8 | Feuchte „DIN 1946-7: 30 bis 65 %“ | ASR A3.6 Nr. 4.3 Abs. 3, Tabelle 2 (Höchstwerte 80 % bei 20 °C … 55 % bei 26 °C); DIN-Zahl nicht belegbar | ASR-Höchstwerte mit Hinweis „keine Laborvorgabe“; Laborwerte aus Geräten/Verfahren. |
| B9 | Energie: „40–60 % des Energiebedarfs“, WRG „60–80 %“, VAV „30–50 %“, EC „20–30 %“ | DGUV FBRCI-022 (Stand 05.12.2022): Hauptverbrauch durch Zu-/Abluft und Zuluft-Erwärmung; Nr. 1.2, 1.7, 1.8 | Keine Prozentwerte mehr. WRG nur mit vollständiger Trennung (TRGS 526 Nr. 6.2.5), VAV mit Untergrenze TRGS, DIN EN 14175-6 (Titel DIN Media), Ventilator-Proportionalitätsgesetz (physikalisch), Absenkregeln nach FBRCI-022. |
| B10 | Filter: „mindestens F7-Filter (ISO ePM1 60 %)“, „HEPA H13 … Pflicht in Reinräumen ab ISO-Klasse 7“ | DIN EN 1822-1:2019-10 über Hersteller-Datenblätter (H13 ≥ 99,95 %, H14 ≥ 99,995 % bei MPPS); TRBA 100 Nr. 4.4.2 (HEPA-Abluft SS3); TRGS 526 Nr. 6.2.5 Abs. 2 (Umluft) | Feinfilterklasse nach Außenluft/Nutzung; HEPA-Werte mit Norm; HEPA-Abluft Pflicht nur SS3; Aktivkohle macht Abluft nicht rückführbar. |
| B11 | Reinraum-Tabelle mit erfundenen Luftwechsel- und Pa-Zahlen | EU-GMP Annex 1 Nr. 4.14, 4.29, 4.32, Tabelle 1 | Nur Annex-Werte: ≥ 10 Pa Richtwert, Erholzeit < 20 min Richtwert, Requalifizierung 6/12 Monate, Partikelklassen. |
| B12 | Wartung: „Sichtkontrolle Filter – Monatlich – VDI 6022“, „Filterwechsel Vorstufe (G4) 3–6 Monate“ u. a. unbelegte Intervalle | TRGS 526 Nr. 7.1, 7.3; Annex 1 Nr. 4.32; VO (EU) 2024/573 Art. 5; VDI 6022 kostenpflichtig | Tabelle nur mit belegten Intervallen; Filter nach Differenzdruck/Hersteller; VDI 6022 „nach Normtext“. |
| B13 | „SIA 382/1 ist das Schweizer Pendant zu DIN 1946-7“ | suissetec-Merkblatt LUEF251: SIA 382/1:2025 „Mechanische Lüftung in Gebäuden – Grundlagen und Anforderungen“, gültig ab 01.02.2025, Prozessluft ausgenommen | Allgemeine Lüftungsnorm, keine Laborlüftungsnorm. Unbelegter Satz zu Suva/EKAS gestrichen. |
| B14 | „ÖNORM H 6020 regelt lüftungstechnische Anforderungen an Labore“ | Austrian Standards: ÖNORM H 6020 (2024-03) „Lüftungstechnische Anlagen für medizinisch genutzte Räume“ | Richtiggestellt: medizinisch genutzte Räume, nicht Labore; AT-Arbeitnehmerschutz über ASchG/GKV. |
| B15 | Praxisbeispiel mit DIN-Mindestwerten (25 m³/h × Personen, 8-fach) | TRGS 526 Nr. 6.2.5 | Rechnung 30 m² × 25 = 750 m³/h ≈ 9,3-fach; Abzug- und Wärmewerte als Annahmen markiert; Hinweis, dass bei abgesenktem Abzug eine Raumabluft die 750 m³/h sichern muss. |
| B16 | kein Quellenverzeichnis, `dateModified` 2026-03-05 | – | Quellenblock `id="quellen"` mit Ausgabe/Stand jeder Quelle; `dateModified` 2026-12-10. |

Primärquellen (abgerufen 10.12.2026): TRGS 526 – baua.de (Seite „Ausgabe Februar 2008“; PDF wegen Bot-Schutz nicht ladbar) und Volltext `vorschriften.bgn-branchenwissen.de/daten/tr/trgs526/`; TRBA 100, ASR A3.5, ASR A3.6 – PDF baua.de; DGUV FBRCI-022 – publikationen.dguv.de (Artikel 4669); EU-GMP Annex 1 – health.ec.europa.eu (PDF 2022); VO (EU) 2024/573 – EUR-Lex; DIN 1946-7, DIN EN 14175-6 – dinmedia.de Produktseiten; DIN EN 1822-1 – Datenblätter Trox, Mann+Hummel; ÖNORM H 6020 – Austrian Standards Shop; SIA 382/1 – suissetec Merkblatt LUEF251.

## 2. Abnahmesätze

| # | geprüft wie | Ergebnis | Commit |
|---|---|---|---|
| A1 | Prüfskript `verboten` (pro Person/per person, 1946-7…8-fach, mindestens 8-fach), DE+EN | grün; vorher rot („25 m³/h pro Person“, „1946-7 requires … eightfold“) | siehe unten |
| A2 | Prüfskript `pflicht` TRGS 526 Nr. 6.2.5 + 25 m³/h je m², Schild-Text | grün | siehe unten |
| A3 | Prüfskript `pflicht` DIN 1946-7:2022-08; Sichtprüfung: keine DIN-Zahlen | grün | siehe unten |
| A4 | Prüfskript: TRBA 100 Nr. 4.4.2 Pflicht; „Unterdruck vorgeschrieben“, Pa-Spannen verboten | grün; vorher rot (−10 bis −30 Pa) | siehe unten |
| A5 | Prüfskript: TRGS 526 Nr. 6.3.1 und 7.3 Pflicht; 0,3 bis 0,5 m/s verboten | grün | siehe unten |
| A6 | Prüfskript: 1000 ppm, Annex 1 Tabelle 1 Pflicht; 2–4×, 300–600 verboten | grün | siehe unten |
| A7 | Prüfskript: SIA-„Pendant“, ÖNORM H 6020 als Labornorm verboten | grün | siehe unten |
| A8 | Prüfskript: 40–60/30–50/20–30/60–80 % verboten, FBRCI-022 Pflicht | grün | siehe unten |
| A9 | Prüfskript: Annex 1 Nr. 4.32, 2024/573, TRGS 7.3 Pflicht; VDI 6022 monatlich verboten | grün | siehe unten |
| A10 | Prüfskript: DIN EN 1822-1 Pflicht; ePM1 60, „Pflicht ab ISO“ verboten | grün | siehe unten |
| A11 | Prüfskript: ASR A3.5 Pflicht; „30 bis 65 %“ verboten | grün | siehe unten |
| A12 | Prüfskript FAQ-Abgleich + `grep '"@type":"Question","name"'` in dist/client | 6/6 DE, 6/6 EN wortgleich | siehe unten |
| A13 | Prüfskript `id="quellen"`, grep in dist/client | je 1 Treffer DE/EN | siehe unten |
| A14 | Prüfskript: dateModified, Title 41, Description 148 (EN 142), 1 H1, ≥ 10 interne Links, alle Ziele vorhanden | grün; dateModified 2026-12-10 | siehe unten |
| A15 | alle Prüfungen laufen für EN genauso | grün | siehe unten |
| A16 | `lockf … npm run build` / `npm run check`; Prüfskript vorher gegen main-Build | build=0, check=0 (0 Fehler, 0 Warnungen); Skript 82/82 grün, vorher 14/82 (exit 1) | siehe unten |

Gegenprobe rot (unveränderter main-Build `a5be19d`): `node scripts/check-magazin-klimatisierung.mjs ../planexus/dist/client` → 14/82 grün, exit 1.
Nach der Berichtigung: `node scripts/check-magazin-klimatisierung.mjs` → 82/82 grün, exit 0.

Commit: Branch `klimatisierung-fakten`, Commit-Kürzel in `git log` (dieses Protokoll ist Teil des Commits).
