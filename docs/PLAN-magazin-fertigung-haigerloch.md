# Magazin-Meldung „Laborcontainer-Fertigung in Haigerloch“ – Plan

**Goal:** Aus dem Zeitungsbericht über die neue Montagehalle eine Magazin-Meldung (DE/EN) und einen LinkedIn-Beitrag machen.

**Architecture:** Neue Magazin-Seiten nach der bestehenden Vorlage (analytica-Rückblick), Eintrag in `magazinPosts`, `magazinEn`, `relatedSlugsMap`, `DE_TO_EN`; Link von Über uns DE/EN. Kein neuer Code außer Seiten und Prüfskript.

**Tech Stack:** Astro 5, Tailwind v4, Picture.astro.

**Spec:** `docs/ABNAHME-magazin-fertigung-haigerloch.md`

## Global Constraints
- Keine Preise/€; keine Kunden oder Referenzen erfinden; Fremdfirma nur als Ortsangabe.
- Kein Zeitungstext über 15 Wörter, kein Zeitungsfoto (Urheberrecht Thomas Kost).
- „Hauptsitz Albstadt“ nicht übernehmen (Website: Haigerloch einziger Standort seit 12/2026).
- Title ≤ 60, Description ≤ 155, eine H1, ≥ 3 Schema-Typen, ≥ 10 interne Links, FAQ-Schema wortgleich.
- Englisch: British English.

## Review Focus
1. Aussage zur Genehmigung: Ortschaftsrat sah keinen Anlass zur Ablehnung – nicht als „genehmigt“ darstellen.
2. Zeitform: Halle wird umgebaut, Fertigung „künftig“ – nichts als bereits laufend behaupten, was die Zeitung als Plan nennt.
3. EN-Liste: Beitrag ohne EN-Seite würde in `/en/magazine` auf 404 zeigen → EN-Seite Pflicht.
4. Handy 375 px: kein Überlauf durch lange Wörter in der H1.
5. LinkedIn-Link erst nach Livegang posten.

### Task 1: Prüfskript (rot)
- Create: `scripts/pruefung/magazin-fertigung-haigerloch.mjs` – prüft Sätze 2–4, 7–17 gegen `dist/client`.
- Run vor dem Bau: rot (Seiten fehlen).

### Task 2: Seiten DE/EN + Einbindung
- Create: `src/pages/magazin/laborcontainer-fertigung-haigerloch.astro`, `src/pages/en/magazine/lab-container-production-haigerloch.astro`
- Modify: `src/data/magazin.ts` (id -22, Kategorie „Unternehmen“/„Company news“, 17. Dezember 2026), `src/i18n/routes.ts`, `src/pages/ueber-uns.astro`, `src/pages/en/about.astro`
- Run: `astro check`, `npm run build`, Prüfskript grün; Browser 375 px und Desktop.

### Task 3: LinkedIn
- Text und Bild 1200 × 627 nach `.claude/linkedin/` im Hauptordner (nicht in Git).

### Task 4: Prüfweg
- Commit, `prueftor.py gross`, ein Zweitprüfer („Bringt diese Seite Anfragen?“), merge ff, live nach Joachims Ja.
