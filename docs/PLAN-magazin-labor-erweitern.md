# Magazin-Artikel B „Labor erweitern“ – Plan

> Umsetzung inline in dieser Sitzung (executing-plans), ein Zweitprüfer am Ende (Prüfweg Stufe gross).

**Ziel:** Neuer Magazin-Artikel DE/EN „Labor erweitern: Umbau, Neubau oder Modul?“, der die Suchanfragen „labor erweitern“, „laborerweiterung (modular)“, „laborfläche erweitern“ besser beantwortet als die Top-Treffer und Leser zur Anfrage führt.

**Aufbau:** Bestehende Magazin-Vorlage (`src/pages/magazin/laborabzug-pruefen.astro`) wird übernommen: Hero dunkel, Brotkrümel, Kurz-gesagt-Kasten, Inhaltsverzeichnis, Vergleichstabelle, Abschnitte mit Fundstellen, Checkliste, Autorbox, Quellenzeile, Seitenleiste, Lead-Magnet, FAQ, verwandte Artikel.

**Technik:** Astro 5, Tailwind v4, JSON-LD inline.

**Vertrag:** `docs/ABNAHME-magazin-labor-erweitern.md` (25 Sätze).

## Feste Vorgaben
- Keine Preise/€-Beträge; keine offenen Planexus-Zahlen (Liste `docs/FRAGEN-kunde-phase3.md` Nr. 11–18, dazu 8–14 Wochen und „Festbau 24 Monate“).
- Fremde Firmen nur als Quelle/Markt, nie als Kunde.
- FAQ `name` wortgleich zu `<summary>`.
- `publisher.logo` = `https://planexus.de/images/planexus-logo.png`.
- Grüner Fließtext `#5c7300`, Hero dunkel, Schriften und Farben unverändert.
- Datum: 10. Dezember 2026 / 10 December 2026, Autor Thomas Boss.
- Bild: `/attached_assets/Laborcontainer_010_1769690502589.jpg` (WebP vorhanden), Alt-Text nur Sichtbares.

## Prüfschwerpunkte (was ohne gezielte Prüfung am ehesten schiefgeht)
1. Rechtsaussagen zum Umbau im Bestand (Bestandsschutz, Nutzungsänderung) zu pauschal → nur mit Fundstelle, sonst Verweis auf Einzelfall/Bauaufsicht.
2. Widerspruch zu bestehenden Genehmigungsaussagen → Abgleich mit Satz 7.
3. EN-Fassung weicht inhaltlich ab oder FAQ-Anzahl verschieden → Prüfskript zählt beides.
4. Tabelle läuft auf dem Handy über → Sichtprüfung 375 px.
5. Neue Seite ohne eingehende Links → Satz 19.

## Aufgabe 1: Recherche und Gliederung
- Datei: `scratchpad/recherche-labor-erweitern.md` (Helfer), Ergebnis in PRUEFUNG Satz 1/2.
- [ ] Top-Treffer und Lücken auswerten, Fakten mit Fundstelle übernehmen, Gliederung festlegen.

## Aufgabe 2: Prüfskript zuerst (rot)
- Datei: `scripts/check-magazin-labor-erweitern.mjs`
- Prüft gegen `dist/client`: Dateien DE/EN vorhanden; Title-Länge; Description-Länge; genau eine H1 mit Keyword; JSON-LD-Typen ≥ 3; publisher.logo; FAQ `name` = `<summary>` (Menge und Text); ≥ 10 interne Links im `<article>`; 0 Treffer für €/EUR/Euro und offene Zahlen; Bild mit alt, lazy, width/height; hreflang DE↔EN; Eintrag in `/magazin` und `/en/magazine`; beide URLs in `sitemap-0.xml`; Links auf den Artikel aus mindestens zwei anderen Seiten.
- [ ] Skript schreiben, gegen den aktuellen Build laufen lassen → erwartet ROT (Seite fehlt).

## Aufgabe 3: Artikel DE
- Create: `src/pages/magazin/labor-erweitern.astro`
- Modify: `src/data/magazin.ts` (`magazinPosts` oben, id −21; `relatedArticles["labor-erweitern"]`), `src/i18n/routes.ts` (`DE_TO_EN`).
- [ ] Text nach Gliederung, Kurz-gesagt, Tabelle, FAQ (8), Quellen.

## Aufgabe 4: Artikel EN
- Create: `src/pages/en/magazine/expanding-laboratory-space.astro`; Modify: `magazinEn` in `src/data/magazin.ts`.
- [ ] Vollständige britisch-englische Fassung, gleiche Abschnitte und FAQ.

## Aufgabe 5: Einbindung
- Modify: je ein Kontextlink in zwei passenden bestehenden Beiträgen (DE+EN) und `relatedArticles` dort, wo das Thema passt.

## Aufgabe 6: Prüfung
- [ ] `lockf -t 3600 /tmp/elevum-bau.lock sh -c 'npm run check && npm run build'` → Exit 0.
- [ ] Prüfskript → grün. FAQ-Abgleich per grep. Browser 375 px und Konsole.
- [ ] PRUEFUNG-Datei füllen, commit, `prueftor.py gross`, Zweitprüfer, Merge `--ff-only`, Frage „live?“.
