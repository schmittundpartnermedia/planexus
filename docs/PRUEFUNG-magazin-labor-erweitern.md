# Prüfung – Magazin-Artikel B „Labor erweitern: Umbau, Neubau oder Modul?“

Vertrag: `docs/ABNAHME-magazin-labor-erweitern.md`. Branch `magazin-labor-erweitern`, Stand 10.12.2026.
Build: `lockf … npm run check && npm run build` → check 0 Fehler / 0 Warnungen (480 Hinweise, unverändert Altbestand), build Exit 0.
Prüfskript: `node scripts/check-magazin-labor-erweitern.mjs` → **31/31 grün**. Gegenprobe vor dem Bau: 0/5 grün (Seite fehlte, Exit 1). Skript zusätzlich am bekannten guten Artikel „Laborabzug prüfen“ geprüft: 31/31 grün (nach Korrektur eines Fehlalarms: 48-h-Satz im seitenweiten Lead-Magnet wurde mitgezählt; Prüfung jetzt nur auf Artikel + FAQ).

| # | Satz (kurz) | geprüft wie | Ergebnis |
|---|---|---|---|
| 1 | Recherche dokumentiert | Recherche-Datei (Scratchpad `recherche-labor-erweitern.md`), Zusammenfassung unten | Google DE blockiert (CAPTCHA/429), Grundlage Bing DE im eingebauten Browser. LAB Modulbau Platz 1 bei 3 von 4 Keywords; Infraserv/bs-labor nur bei „labor umbau oder neubau“. Lücke: kein Top-Treffer vergleicht Umbau/Neubau/Modul nebeneinander, keiner nennt Baurecht, TRGS 526, DIN 1946-7 oder Rückbau. |
| 2 | Jede Norm/Zahl mit Fundstelle | Quellenzeile + Schema `citation` gegen Recherche; MBO-Paragrafen selbst im Wortlaut der aktuellen Fassung (DIBt-PDF, geändert 26./27.09.2024) nachgelesen: § 2 Abs. 1, § 59, § 61 Abs. 1 Nr. 1a und 13, § 61 Abs. 2, § 72 Abs. 3, § 72a, § 76 | belegt. Nicht belegbares weggelassen: Hersteller-Prozente zur Bauzeit, „Bestandsschutz“, „TRGS 526 nur für neue Labore“. |
| 3 | 0 Treffer €/EUR/Euro | Prüfskript (Artikel + FAQ + Title + Description, DE/EN) | grün |
| 4 | Keine offenen Kundenzahlen | Prüfskript-Muster (48 h, 15–20 Jahre, 50+, 10+, 8–14 Wochen, 24 Monate, Wiederverkauf, Planexus-Projekt) | grün |
| 5 | Fremdfirmen nur als Quelle | Volltextsuche dist DE/EN nach Roche, ETH, Polaroid, Umicore, KIT, Infraserv, KLEUSBERG | je 0. Genannt sind nur Quellen (HIS, Bundestag, DGUV, DIBt, ingenieur.de) und TU Ilmenau als Beispiel aus der HIS-Studie, nicht als Kunde. |
| 6 | Dreier-Vergleich + Entscheidungsweg | Sichtprüfung | Tabelle mit 6 Kriterien, Abschnitt „Entscheidung in fünf Fragen“ |
| 7 | Kein Widerspruch zu Genehmigung/Mieten/Kaufen | Abgleich mit den Aussagen dieser Seiten (§ 2 Abs. 1, § 72 Abs. 3, § 76, § 61 Abs. 1 Nr. 13) | übereinstimmend |
| 8 | Keine KI-Muster | Skript-Suche nach „nicht X, sondern“, „Das Ergebnis“, Gedankenstrichen, Füllwörtern; Satzlängen > 30 Wörter | 0 Muster (Gedankenstriche nur im Aktenzeichen WD 8 – 3000 – 024/23); zwei Doppelpunkt-Enthüllungen und ein zu langer Satz umgeschrieben |
| 9 | Title/Description/H1 | Prüfskript | DE Title 54, Description 143, eine H1; EN 52 / 154 / eine H1 |
| 10 | ≥ 3 Schema-Typen, publisher.logo | Prüfskript | Article, BreadcrumbList, FAQPage (+ Layout: Organization, LocalBusiness, WebSite); Logo korrekt |
| 11 | FAQ wortgleich | Prüfskript + `grep '"@type":"Question"'` | DE 8/8, EN 8/8 |
| 12 | ≥ 10 interne Links, alle Ziele da | Prüfskript | je 24, keine toten Ziele |
| 13 | Brotkrümel sichtbar + Schema | Quelltext / Browser | vorhanden |
| 14 | Bild: Alt nur Sichtbares, lazy, Maße, WebP | Prüfskript + Browser (`currentSrc` = .webp, geladen) | grün; Alt-/Bildtext ohne Planexus-Zuschreibung |
| 15 | EN vollständig, British English | Abschnitte/FAQ gezählt, Browser | gleiche 10 Abschnitte, 8 FAQ, typografische Anführungszeichen wie die übrigen EN-Seiten |
| 16 | hreflang DE↔EN | Prüfskript + grep | de, en, x-default korrekt |
| 17 | In Magazinlisten mit Datum | Prüfskript | DE „10. Dezember 2026“, EN „10 December 2026“ |
| 18 | Sitemap | Prüfskript | beide Adressen in `sitemap-0.xml` |
| 19 | Verwandte Artikel + eingehende Links | `relatedSlugsMap`, Prüfskript | 3 Empfehlungen; Textlinks aus „Übergangslabor während der Sanierung“ und „Genehmigung und Baurecht“ (DE und EN); Übergangslabor empfiehlt den neuen Artikel |
| 20 | Build/Check sauber | siehe oben | Exit 0 / 0 Fehler |
| 21 | 375 px ohne Überlauf | Browser 375×812, `scrollWidth` | DE und EN 375; Tabelle 640 px scrollt im Kasten (343 px) |
| 22 | Konsole ohne Fehler | `read_console_messages` DE und EN | keine Einträge |
| 23 | Prüftor gross grün | `python3 ~/.claude/hooks/prueftor.py gross` | siehe Nachtrag |
| 24 | Zweitprüfer „freigegeben“ | `.claude/pruef-tor/review-<commit>.md` | siehe Nachtrag |
| 25 | Push vor Deploy, Live 200 | nach Joachims Ja | offen bis Freigabe |

## Entscheidungen (sicherere Auslegung)
- Adresse `/magazin/labor-erweitern` (Hauptkeyword wörtlich), EN `/en/magazine/expanding-laboratory-space`; Kategorie Ratgeber/Guide.
- Bild: vorhandenes Foto `Laborcontainer_010`, Herkunft nicht belegt → Bildtext beschreibt nur Sichtbares.
- Keine Planexus-Zeit- oder Mengenangaben, weil sie beim Kunden offen sind (`docs/FRAGEN-kunde-phase3.md`).
- HIS-Studie (2007) als Hauptquelle für Bestandseignung, Alter im Text genannt.
- Österreich/Schweiz nicht behandelt (nicht sicher belegbar); Artikel verweist auf die Landesbauordnung.

## Nebenbefund (nicht Teil dieses Auftrags)
- `magazin/laborcontainer-klimatisierung-lueftung-normen` (FAQ und Text): „Die DIN 1946-7 fordert mindestens 25 m³/h pro Person und zusätzlich 8-fachen Luftwechsel“. Das 25-m³-Maß steht in der TRGS 526 je m² Nutzfläche, nicht je Person; die DIN-Aussage ist ohne Normtext nicht belegt. Vorschlag: eigener Auftrag „Faktenprüfung Klimatisierungsartikel“.
