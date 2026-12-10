# Abnahme – Magazin-Artikel B „Labor erweitern: Umbau, Neubau oder Modul?“

Auftrag (Joachim, 10.12.2026): „mach nun den Blog beitrag“ → auf Rückfrage „B jetzt“.
Stufe: gross (neuer Inhalt mit Schema, DE und EN). Branch `magazin-labor-erweitern`.

Fertig, wenn jeder Satz unten in `docs/PRUEFUNG-magazin-labor-erweitern.md` belegt ist (geprüft wie, Ergebnis, Commit).

## Inhalt und Fakten
1. Wenn die Recherche fertig ist, dann steht in der PRUEFUNG: welche Suchmaschine, die Top-Treffer je Keyword, ihre Gliederung und die Lücken, die der Artikel füllt.
2. Wenn eine Rechtsnorm, Regel oder Zahl im Artikel steht, dann gibt es dafür eine Fundstelle in der Quellenzeile oder im Schema `citation`, und sie ist in der Recherche-Datei mit URL und Abrufdatum belegt.
3. Wenn man den Artikel (DE und EN) nach `€`, `EUR`, `Euro` durchsucht, dann gibt es 0 Treffer.
4. Wenn man nach Planexus-Zahlen sucht, die beim Kunden noch offen sind (48 Stunden, 15 bis 20 Jahre, 50+ Projekte, 8 bis 14 Wochen, 24 Monate Festbau, Wiederverkaufswert), dann gibt es 0 Treffer.
5. Wenn eine fremde Firma oder Institution genannt wird, dann nur als Quelle oder Marktkontext, nie als Kunde oder Referenz (UWG).
6. Wenn der Leser den Artikel liest, dann findet er einen Vergleich der drei Wege Umbau im Bestand, Neubau und Modul/Container nach denselben Kriterien (Tabelle) und einen Entscheidungsweg.
7. Wenn der Leser nach der Genehmigung fragt, dann widerspricht der Artikel nicht den bestehenden Seiten (Genehmigung, Mieten, Kaufen): Container ist bauliche Anlage (§ 2 Abs. 1 MBO), befristete Genehmigung möglich (§ 72 Abs. 3 MBO), kein Fliegender Bau im Regelfall (§ 76 MBO).
8. Wenn man den Text auf KI-Muster prüft („nicht X, sondern Y“-Enthüllungen, Negationslisten, „Das Ergebnis?“), dann bleibt keines übrig.

## SEO und Schema
9. Wenn man `dist/client/magazin/labor-erweitern/index.html` öffnet, dann ist der Title ≤ 60 Zeichen vor „ | Planexus“, die Meta-Description ≤ 155 Zeichen, es gibt genau eine H1 mit „Labor erweitern“.
10. Wenn man das JSON-LD zählt, dann gibt es Article, BreadcrumbList und FAQPage (≥ 3 Typen), `publisher.logo` = `https://planexus.de/images/planexus-logo.png`.
11. Wenn man die FAQPage-`name`-Felder mit den sichtbaren `<summary>`-Fragen vergleicht, dann sind sie wortgleich (DE und EN).
12. Wenn man die internen Links im Artikelkörper zählt (ohne Navigation und Fußzeile), dann sind es mindestens 10, und alle Ziele liefern im Build eine Seite.
13. Wenn man die Brotkrümel ansieht, dann sind sie sichtbar und als Schema vorhanden.
14. Wenn man das Bild prüft, dann hat es Alt-Text, der nur Sichtbares beschreibt (kein „Planexus-Projekt“), `loading="lazy"`, feste Maße und eine WebP-Quelle.

## Englisch und Einbindung
15. Wenn man `/en/magazine/expanding-laboratory-space` öffnet, dann gibt es die vollständige britisch-englische Fassung mit denselben Abschnitten und FAQ.
16. Wenn man die DE-Seite öffnet, dann zeigt hreflang auf die EN-Seite und umgekehrt (`DE_TO_EN`).
17. Wenn man `/magazin` und `/en/magazine` öffnet, dann steht der Artikel oben mit Datum 10. Dezember 2026 bzw. 10 December 2026.
18. Wenn man die Sitemap im Build öffnet, dann stehen beide Adressen darin.
19. Wenn man die verwandten Artikel ansieht, dann hat der neue Artikel 3 passende Empfehlungen, und mindestens zwei bestehende Seiten verlinken im Text auf ihn (keine Waisenseite).

## Technik und Darstellung
20. Wenn `npm run build` läuft, dann endet er mit Exit 0, und `npm run check` meldet keine neuen Fehler.
21. Wenn man die Seite bei 375 px Breite ansieht, dann gibt es keinen waagrechten Überlauf, Tabelle scrollt in ihrem Kasten.
22. Wenn man die Browser-Konsole auf beiden Seiten ansieht, dann gibt es keine Fehler.

## Prüfweg
23. Wenn alles committet ist, dann ist `python3 ~/.claude/hooks/prueftor.py gross` grün.
24. Wenn ein neu gestarteter Zweitprüfer die Frage „Bringt diese Seite Anfragen?“ prüft, dann steht sein Urteil „freigegeben“ in `.claude/pruef-tor/review-<commit>.md`.
25. Wenn Joachim „live“ freigibt, dann ist main gepusht (main = origin/main), bevor er den SSH-Einzeiler startet, und danach liefern beide Live-Adressen 200.
