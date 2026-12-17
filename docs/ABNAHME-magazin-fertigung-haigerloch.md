# Abnahme – Magazin-Meldung „Neue Laborcontainer-Fertigung in Haigerloch“ + LinkedIn

Auftrag (Joachim, 17.12.2026): Aus dem Zeitungsbericht „Labore für Europa und die Welt“ (Seite Haigerloch,
Text und Foto Thomas Kost) einen Blogbeitrag und einen LinkedIn-Beitrag machen. Pressebereich vorerst nicht.
Stufe: gross (neue Seite DE + EN mit Schema). Branch `magazin-fertigung-haigerloch`.
Prüfskript: `node scripts/pruefung/magazin-fertigung-haigerloch.mjs` (gegen `dist/client`).

## Inhalt und Fakten
1. Wenn man den Beitrag liest, dann stehen nur Angaben aus dem Zeitungsbericht oder von bestehenden Planexus-Seiten darin: Halle im Stunzachtal zwischen Haigerloch und Gruol, früheres Gelände Rilling & Pohl, bisher Lager, künftig Montagehalle mit knapp 850 m² Nutzfläche, Container werden dort fertiggestellt und geprüft, außen keine Änderung, innen Büro, Besprechung, Kantine, Umkleiden, WCs, Ortschaftsrat Kernstadt im November ohne Anlass zur Ablehnung.
2. Wenn man nach „Albstadt“ sucht, dann gibt es 0 Treffer (die Zeitung nennt den alten Sitz; laut Website ist Haigerloch seit Dezember 2026 einziger Standort).
3. Wenn man nach Text aus dem Zeitungsartikel sucht, dann gibt es kein wörtlich übernommenes Stück über 15 Wörter (Urheberrecht); das Zeitungsfoto ist nicht eingebunden.
4. Wenn man nach `€`, `EUR`, `Euro` sucht, dann gibt es 0 Treffer.
5. Wenn eine fremde Firma genannt wird, dann nur als Ortsangabe (früheres Gelände), nie als Kunde oder Referenz.
6. Wenn man den Text auf KI-Muster prüft („nicht X, sondern Y“, Negationslisten, „Das Ergebnis?“), dann bleibt keines übrig.

## SEO und Schema
7. Title ≤ 60 Zeichen vor „ | Planexus“, Meta-Description ≤ 155 Zeichen, genau eine H1 (DE und EN).
8. JSON-LD: Article (NewsArticle), BreadcrumbList, FAQPage; `publisher.logo` = `https://planexus.de/images/planexus-logo.png`.
9. FAQPage-`name` wortgleich mit den sichtbaren `<summary>`-Fragen (DE und EN).
10. Mindestens 10 interne Links im Artikelkörper, alle Ziele existieren im Build.
11. Sichtbare Brotkrümel.
12. Bilder mit Alt-Text, der nur Sichtbares beschreibt, feste Maße, WebP-Quelle.

## Englisch und Einbindung
13. `/en/magazine/lab-container-production-haigerloch` ist die britisch-englische Fassung mit denselben Abschnitten und FAQ.
14. hreflang DE↔EN über `DE_TO_EN`.
15. `/magazin` und `/en/magazine` zeigen den Beitrag oben mit 17. Dezember 2026 / 17 December 2026.
16. Beide Adressen stehen in der Sitemap.
17. Drei verwandte Artikel; mindestens eine bestehende Seite verlinkt auf den Beitrag.

## Technik
18. `npm run build` Exit 0, `npm run check` 0 Fehler.
19. 375 px: kein waagrechter Überlauf; Konsole ohne Fehler.

## LinkedIn
20. Post-Text im Chat und in `.claude/linkedin/linkedin-fertigung-haigerloch.md`, Bild 1200 × 627 ohne Zeitungsfoto, Link auf die DE-Adresse.

## Prüfweg
21. `python3 ~/.claude/hooks/prueftor.py gross` grün, ein Zweitprüfer mit „Urteil: freigegeben“.
22. Live erst nach Joachims Ja; danach beide Adressen 200.
