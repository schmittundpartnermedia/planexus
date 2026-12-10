# Prüfung: Kopfbereiche mit Höhengrenze

Stand 10.12.2026 · Stufe technik · Skills: systematic-debugging (Ursache), test-driven-development (rot → grün),
verification-before-completion.

Test: `scripts/pruefung/hero-hoehe.mjs` (Playwright-Chromium, 4 Seiten × 4 Fenster).
Rot gegen live/main a8f808b: `docs/pruefung-hero-hoehe/rot.txt` (8 rot). Grün gegen den Bau dieses Branches:
`docs/pruefung-hero-hoehe/gruen.txt` (24/24 grün).

| # | Satz der Abnahme | geprüft wie | Ergebnis |
|---|---|---|---|
| 1 | Handy 412 × 12.000: Hero ≤ 1.400, erster Hero-Text < 1.400 | Test `handy-hoch` | vorher Hero 12.000 / H1 5.775 (Start), 10.800 / Text 5.311 (LABtoGO) → nachher 1.400 / H1 475, 1.260 / Text 541 ✓ |
| 2 | Desktop 1280 × 9.000 ebenso | Test `desktop-hoch` | vorher 9.000 / 4.352 → nachher 1.400 / 552 (Start), 1.400 / 574 (LABtoGO) ✓ |
| 3 | Normale Geräte unverändert | Test `handy` 412 × 915, `desktop` 1440 × 900 | Start 915 bzw. 900 = Fensterhöhe, LABtoGO 824 (90 %) bzw. 900 – identisch zu live ✓ |
| 4 | Animation läuft, Hero-Bild füllt den Hero | Test: Leinwand-Höhe = Hero, Bild geladen und Höhe = Hero; Bildschirmfoto Desktop 1440 × 900 (Animation sichtbar, Leinwand 1440 × 900) | ✓ |
| 5 | Bild, Animation, Logo, Alt-Texte, Ladeverhalten unverändert | `git diff`: je Datei nur die Höhenklasse der Section (`min-h-screen` → `min-h-[min(100vh,1400px)]`, LABtoGO `min-h-[min(90vh,1260px)] md:min-h-[min(100vh,1400px)]`) | ✓ |
| 6 | Build und Check sauber | `npm run build` (Exit 0), `npm run check` (0 Fehler, 0 Warnungen) | ✓ |

Hinweis: Auf echten Bildschirmen mit mehr als 1.400 CSS-Pixel Fensterhöhe (z. B. 4K-Monitor ohne Skalierung) füllt der
Hero nicht mehr das ganze Fenster; darunter beginnt direkt der nächste Abschnitt. Derselbe Wert gilt bei Stüble.
Offen bis nach dem Livegang: neuer Live-Test in der Search Console (Startseite und LABtoGO).

## Live-Prüfung (10.12.2026, nach Deploy durch Joachim)
- Server auf a5de51f gebaut, PM2 `planexus` neu gestartet (online).
- Live-HTML enthält `min-h-[min(100vh,1400px)]` (Start) und `min-h-[min(90vh,1260px)]` (LABtoGO).
- Test gegen https://planexus.de: 24/24 grün (`docs/pruefung-hero-hoehe/live.txt`).
- Offen: Search-Console-Live-Test (Startseite, LABtoGO) durch Joachim; danach zeigt der Screenshot H1 und Knöpfe statt Schwarz.
- Skill-Protokoll: systematic-debugging, test-driven-development, verification-before-completion.
