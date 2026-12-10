# Abnahme: Kopfbereiche mit Höhengrenze (schwarzes Google-Bild)

Auftrag (Joachim, 10.12.2026): Das schwarze Bild im Search-Console-Live-Test beheben. Bild und Animation im Start-Hero
dürfen nicht kaputtgehen und bleiben. Stufe: technik.

Ursache (belegt 10.12.2026, live): `min-h-screen` ohne Obergrenze. Googles Renderer nutzt ein sehr hohes Fenster; bei
412 × 12.000 war der Start-Hero 12.000 px hoch, die H1 begann bei 5.775 px, oben nur das vergrößerte dunkle Bild.
Betroffen laut Messung aller 142 Sitemap-Seiten: `/`, `/en`, `/laborcontainer/labtogo`, `/en/lab-containers/labtogo`.

1. Wenn die vier Seiten in einem Handy-Fenster 412 × 12.000 geladen werden, dann ist der erste Kopfbereich höchstens
   1.400 px hoch und der erste Text im Kopfbereich (Startseite: H1, LABtoGO: Zeile unter dem Logo; die LABtoGO-H1 steht schon heute unter dem Kopfbereich) beginnt oberhalb von 1.400 px.
2. Wenn dieselben Seiten im Desktop-Fenster 1280 × 9.000 geladen werden, gilt dasselbe.
3. Wenn die Seiten auf normalen Geräten (412 × 915, 1440 × 900) geladen werden, dann ist der Kopfbereich genau so hoch
   wie vorher (Startseite = Fensterhöhe; LABtoGO Handy 90 % bzw. Desktop 100 % der Fensterhöhe).
4. Wenn die Startseite am Desktop geladen wird, dann läuft die LiquidDistortion-Animation (WebGL-Leinwand im Hero,
   so groß wie der Hero). Am Handy ist das Hero-Bild geladen und füllt den Hero.
5. Bild, Animation, Logo, Alt-Texte und Ladeverhalten im Start-Hero sind im Code unverändert (Diff zeigt nur die
   Höhenklasse der Hero-Section).
6. `npm run build` und `npm run check` laufen sauber.
