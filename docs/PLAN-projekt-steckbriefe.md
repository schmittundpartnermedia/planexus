# Plan: Projekt-Steckbriefe auf /projekte und /en/projects (14.12.2026)

Stufe: gross (neuer Seitenabschnitt). Skills: frontend-design (Gestaltung), copywriting/copy-editing (Texte), verification-before-completion.

**Auftrag:** Die fünf PDF-Steckbriefe von Planexus (Übergröße, Unsichtbar, Beeindruckend, Bodenlos, Der Palast) als Abschnitt „Ausgewählte Projekte“ auf der Projekte-Seite zeigen, im Stil der PDFs, aber ohne Kunden- und Standortnamen (Joachim: „die Namen müssen raus“; Sven: „nimm nur die Namen weg“).

**Entfernt:** Hochschule Weihenstephan → „Hochschule in Bayern“; Hafen Straubing → „Hafengelände in Niederbayern“; CureVac AG, Tübingen → „Biotech-Unternehmen in Baden-Württemberg“; Robert Bosch, Eisenach → „Industrieunternehmen in Thüringen“; KIT Campus Nord → „Forschungszentrum in Baden-Württemberg“. Logo und „GmbH“-Reste aus den Fotos weggeschnitten.

**Bau:**
1. Fotos aus den gerenderten PDFs ohne Logo/Text zuschneiden (1200 × 692, JPG + WebP) nach `public/images/projekte/`.
2. Komponente `src/components/ProjektSteckbriefe.astro` (statisch, kein JS) mit Prop `locale` (de/en): dunkle Karte, Foto, zweifarbiges Titelwort, Untertitel, grüne Linie, Liste Standort/Anzahl Container/Laborart/Besonderheiten mit Symbolen, angeschnittenes grünes X.
3. In `src/pages/projekte.astro` und `src/pages/en/projects.astro` vor der Galerie einbinden.

**Entscheidung (sicherere Auslegung):** „BSL 1 Labor“ aus dem PDF heißt auf Deutsch „S1-Labor“ (deutsche Bezeichnung nach GenTSV), auf Englisch „BSL-1 laboratory“. Die Besonderheiten-Texte sind sprachlich geglättet, inhaltlich unverändert.
