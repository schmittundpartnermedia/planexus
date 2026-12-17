# Prüfung – Magazin-Meldung „Laborcontainer-Fertigung in Haigerloch“ (17.12.2026)

Abnahmeliste: `docs/ABNAHME-magazin-fertigung-haigerloch.md`. Prüfskript: `scripts/pruefung/magazin-fertigung-haigerloch.mjs`.
Gegenprobe: Vor dem Bau lief das Skript rot (Seiten, Sitemap, Über-uns-Link fehlten); nach dem Bau 38 von 38 grün.

| Nr. | Geprüft wie | Ergebnis |
|---|---|---|
| 1 | Text Satz für Satz mit dem Zeitungsbericht (Foto von Joachim, 17.12.2026) und `src/lib/planexus-address.ts` abgeglichen | Nur belegte Angaben; Betriebszeiten, Mitarbeiterzahl und Geländegeschichte bewusst weggelassen |
| 2 | Prüfskript „kein Albstadt“ (DE/EN) | grün |
| 3 | Eigene Formulierungen, keine Passage über 15 Wörter aus dem Zeitungsartikel; Prüfskript „kein Zeitungsfoto“; Bild ist das eigene LABtoGO-Foto | grün |
| 4 | Prüfskript „keine Preise/€“ | grün |
| 5 | Rilling & Pohl nur als früherer Geländenutzer; keine Kunden genannt | erfüllt |
| 6 | KI-Muster gelesen; „Für Sie als Kunde heißt das:“ ersetzt | erfüllt |
| 7 | Prüfskript: Title 43/47 Zeichen, Description 147/146, je 1 H1 | grün |
| 8 | Prüfskript: NewsArticle, BreadcrumbList, FAQPage, publisher.logo | grün |
| 9 | Prüfskript: FAQ-Schema = sichtbare Fragen 5/5 (DE/EN) | grün |
| 10 | Prüfskript: 19 interne Links je Sprache, alle Ziele im Build | grün |
| 11 | Prüfskript + Browser: Brotkrümel sichtbar | grün |
| 12 | Prüfskript: Alt-Text, Maße, WebP | grün |
| 13–16 | Prüfskript: EN-Seite, hreflang beidseitig, oben in beiden Listen mit Datum, Sitemap | grün |
| 17 | Verwandte Artikel (manuelle Zuordnung, 3); Über uns DE/EN verlinkt auf den Beitrag | grün |
| 18 | `astro check` 0 Fehler, `npm run build` Exit 0 | grün |
| 19 | Eingebauter Browser, Build-Server: 375 px DE und EN scrollWidth = 375; Desktop angesehen; Konsole ohne Fehler | grün |
| 20 | LinkedIn-Text und Bild 1200 × 627 in `.claude/linkedin/` (Hauptordner, nicht in Git) | erledigt |
| 21 | Prüftor gross + Zweitprüfer | siehe Stempel und Review |
| 22 | Live | wartet auf Joachims Ja |

Offen bei Joachim: Name und Datum der Zeitung (online nicht auffindbar), eigenes Foto der Halle.

## Nachtrag 17.12.2026 – Zeitungsfoto (Joachims Entscheidung) und Prüferbefunde
- Joachim wollte ausdrücklich das Zeitungsfoto (Hinweis auf § 72/§ 19a UrhG vorher gegeben). Eingebaut als `public/images/magazin/montagehalle-haigerloch-stunzachtal.jpg` (+ WebP, 330 × 208, Ausschnitt aus dem Zeitungsbild) mit Fotonachweis „Foto: Thomas Kost“ / „Photo: Thomas Kost“.
- Zweitprüfer-Befunde umgesetzt: Zeitform „künftig“ in Teaser DE/EN, FAQ und Nutzen-Satz; Telefon als `tel:`-Link im Anfrage-Kasten.
- Gegenprobe: neues Prüfskript gegen den alten Build 4× rot (Foto, Telefon DE/EN); nach Umbau alle grün. Build Exit 0, check 0 Fehler, 375 px ohne Überlauf, Konsole leer.

## Nachtrag 17.12.2026 – Teilen-Bild (Joachim: „beim Teilen ist immer noch das alte Bild drin“)
- Ursache: `ogImage` und Schema-`image` zeigten noch auf `/images/lab-to-go-planexus.jpg`.
- Lösung: eigenes Teilen-Bild 1200 × 630 (Layout meldet diese Maße) mit Zeitungsfoto und Fotonachweis, DE `og-fertigung-haigerloch.jpg`, EN `og-fertigung-haigerloch-en.jpg`.
- Prüfskript um „Teilen-Bild“ erweitert (live vorher rot: og:image = LABtoGO), Build Exit 0, alle Prüfungen grün.
- Joachim: dieselbe Grafik auch als Bild im Beitrag. Umgesetzt (DE/EN, Magazin-Übersicht), WebP erzeugt, reines Fotostück entfernt (nicht mehr benutzt). Build Exit 0, check 0 Fehler, Prüfskript grün, 375 px ohne Überlauf, Konsole leer.
