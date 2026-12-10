# Abnahme: Lüftungs-Normaussagen auf weiteren Seiten berichtigen (DE/EN)

Auftrag (10.12.2026, Joachim: „Erledige diese Aufgabe hier“): Die im Klimatisierungsartikel berichtigten Fehlaussagen
(siehe `docs/PRUEFUNG-klimatisierung-fakten.md`) auch auf allen anderen Seiten finden und berichtigen. Stufe: **technik**.

Regel (wie beim Klimatisierungsartikel): Berichtigt wird jede Aussage, die einer Vorschrift oder Norm etwas zuschreibt,
das dort nicht steht oder öffentlich nicht belegbar ist, jede Norm mit falschem Anwendungsbereich oder veralteter Ausgabe
und jede Quelle, die es nicht gibt. Planexus-eigene Ausführungswerte, die als „typisch“, „Planexus-Standard“ oder
Produktmerkmal formuliert sind, bleiben stehen; sie sind keine Normaussagen und werden im Bericht gesondert aufgeführt.

Prüfung: `node scripts/check-lueftung-seiten.mjs` nach `npm run build` (prüft alle Seiten in `dist/client`).

| # | Wenn … | dann … |
|---|---|---|
| A1 | man irgendeine Seite liest | wird der DIN 1946-7 nirgends ein 8-facher Luftwechsel („8-fach“, „≥ 8/h“, „typisch 8/h“) zugeschrieben. |
| A2 | man die Luftmenge für Labore liest | steht 25 m³/h je m² Nutzfläche mit Quelle TRGS 526 (Nr. 6.2.5), nicht „nach DIN 1946-7“. |
| A3 | man Unterdruck-Aussagen liest | steht nirgends „der Verordnungsgeber fordert −50 Pa“; Pflichten nur nach TRBA 100 Nr. 4.4.2 (Schutzstufe 3: ständiger kontrollierter Unterdruck, Alarm, HEPA-Abluft); für BSL-2 keine Pa-Werte oder H13-Pflicht als Vorgabe. |
| A4 | man den H₂-Artikel liest | wird keine „DGUV Information 213-053“ mehr zitiert (in der DGUV-Datenbank nicht vorhanden) und das Explosionsschutzdokument richtig nach GefStoffV § 6 Abs. 9 verortet. |
| A5 | man die Länderhinweise liest | wird ÖNORM H 6020 nicht als Lüftungsnorm für Labore geführt. |
| A6 | DIN 1946-7 mit Ausgabe zitiert wird | steht die gültige Ausgabe 2022-08, nicht 2009. |
| A7 | man den Startseiten-Teaser zum Klimaartikel liest | steht dort nicht mehr VDI 2167 (Krankenhaus-RLT) als Labor-HVAC-Regel. |
| A8 | man Reinraum- und Abzugsangaben liest | werden der DIN EN ISO 14644-4 keine Luftwechselzahlen und der DIN EN 14175 kein fester Wert 0,5 m/s ± 20 % zugeschrieben. |
| A9 | man Planungs- und Schulseiten liest | steht keine „Luftwechselberechnung nach DIN 1946-7“ und keine unbelegten RiSU-Paragrafen zur Lüftung. |
| A10 | man die geänderten Seiten liest | steht dort die belegte Ersatzaussage (Prüfskript, Pflichtmuster je Seite). |
| A11 | man FAQ-Schema und sichtbare Fragen vergleicht | ist jedes `name` wortgleich als sichtbare Frage auf der Seite vorhanden. |
| A12 | `npm run build` und `npm run check` laufen | laufen beide ohne Fehler; das Prüfskript ist grün und war gegen den Stand vorher rot. |
