import type { Locale } from '../i18n/routes';

export interface MagazinPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
}

export interface MagazinLocaleFields {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export const magazinEn: Record<string, MagazinLocaleFields> = {
  "laborcontainer-fertigung-haigerloch": {
    slug: "lab-container-production-haigerloch",
    title: "Lab container production in Haigerloch: new assembly hall",
    excerpt: "A former warehouse in the Stunzach valley becomes an assembly hall with almost 850 m² of usable space, where Planexus will complete and test its lab containers.",
    date: "17 December 2026",
    category: "Company news",
  },
  "labor-erweitern": {
    slug: "expanding-laboratory-space",
    title: "Expanding laboratory space: refurbishment, new build or module?",
    excerpt: "Three routes to more lab space compared on the same criteria: suitability of the existing building, building permit, operation during works, connection to services and what happens at the end.",
    date: "10 December 2026",
    category: "Guide",
  },
  "laborabzug-pruefen": {
    slug: "fume-cupboard-testing",
    title: "Fume cupboard testing: obligations, intervals and procedure",
    excerpt: "Who tests, how often and what is measured: TRGS 526 intervals, scope by year of manufacture, on-site testing to EN 14175-4 and the required test record.",
    date: "20 November 2026",
    category: "Safety",
  },
  "anforderungen-laborraeume": {
    slug: "laboratory-room-requirements-germany",
    title: "Laboratory room requirements in Germany: what every lab must provide",
    excerpt: "Doors, escape routes, ventilation, emergency showers, gas shut-off and room height: what TRGS 526 and DGUV 213-850 require of every laboratory room, with sources.",
    date: "13 November 2026",
    category: "Safety",
  },
  "s1-s2-labor-anforderungen": {
    slug: "s1-s2-lab-requirements-germany",
    title: "S2 lab requirements in Germany: what is mandatory and what you can skip",
    excerpt: "Floors, basin, safety cabinet, autoclave, ventilation and registration: what GenTSV and the Biological Agents Ordinance require for S1 and S2 labs, and which costly extras no rule asks for.",
    date: "22 October 2026",
    category: "Safety",
  },
  "pfas-analytik-labor-laborcontainer": {
    slug: "pfas-analysis-lab-capacity-lab-container",
    title: "PFAS analysis: expanding laboratory capacity with lab containers",
    excerpt: "PFAS limit in German drinking water since January 2026, PFAS-4 from 2028: what an LC-MS/MS trace lab needs and how lab containers add measurement capacity fast.",
    date: "8 October 2026",
    category: "Environmental & water analysis",
  },
  "laborcontainer-ausschreibung-lastenheft": {
    slug: "lab-container-tender-specifications",
    title: "Tendering a lab container: specification",
    excerpt: "A vague tender makes lab-container bids look cheap but technically incomparable. What belongs in the requirements, the specification of works and the bid comparison.",
    date: "22 September 2026",
    category: "Guide",
  },
  "made-in-germany-qualitaet-tempo-laborbau": {
    slug: "made-in-germany-quality-speed-lab-construction",
    title: "Made in Germany: quality and speed in lab builds",
    excerpt: "Why Made in Germany is not at odds with pace in modular lab construction: turnkey laboratories in 8–14 weeks, GMP, BSL and ATEX compliant from Haigerloch.",
    date: "22 July 2026",
    category: "Guide",
  },
  "wenn-das-neue-labor-zu-spaet-kommt-5-planungsfehler": {
    slug: "when-the-new-lab-arrives-too-late-5-planning-mistakes",
    title: "When the new lab arrives too late: 5 planning mistakes",
    excerpt: "Most laboratory delays are not caused by technical failures, but by avoidable errors early on. The five most common planning mistakes — and how to avoid them.",
    date: "25 June 2026",
    category: "Guide",
  },
  "laborcontainer-laborabzug-din-en-14175": {
    slug: "lab-container-fume-hood-din-en-14175",
    title: "Fume hoods in lab containers — capture performance and DIN EN 14175",
    excerpt: "The fume hood is the most important safety device in a laboratory — and in a container it is also the largest energy consumer.",
    date: "16 June 2026",
    category: "Technology & ventilation",
  },
  "laborcontainer-brandschutz-feuerwiderstand": {
    slug: "lab-container-fire-protection",
    title: "Fire protection in lab containers — fire resistance, hazardous storage and escape routes",
    excerpt: "Structural, technical and organisational fire protection in laboratory containers.",
    date: "11 June 2026",
    category: "Safety & fire protection",
  },
  "laborcontainer-kosten-preise-2026": {
    slug: "lab-container-costs-prices-2026",
    title: "Lab container costs: what really drives the price",
    excerpt: "The eight cost blocks that shape a project, and when renting, buying or hire-purchase makes sense.",
    date: "28 May 2026",
    category: "Costs & calculation",
  },
  "uebergangslabor-sanierung-mietcontainer": {
    slug: "temporary-lab-renovation-rental-containers",
    title: "Temporary labs during renovation — rental containers as a bridging solution",
    excerpt: "Major refurbishment without a research or production shutdown, using rental containers as a temporary laboratory.",
    date: "20 May 2026",
    category: "Rental & renovation",
  },
  "laborcontainer-aufstellung-bodenplatte-statik": {
    slug: "lab-container-installation-foundation-statics",
    title: "Installation, foundation slab and structural design for lab containers",
    excerpt: "Ground conditions, load assumptions, foundation options and crane logistics for laboratory containers.",
    date: "14 May 2026",
    category: "Construction & foundations",
  },
  "laborcontainer-digitalisierung-lims-iot-remote-monitoring": {
    slug: "lab-container-digitalization-lims-iot-remote-monitoring",
    title: "Digitalisation in lab containers — LIMS, IoT sensors and remote monitoring",
    excerpt: "Smart lab in a container: LIMS integration, IoT sensing and 24/7 remote monitoring.",
    date: "7 May 2026",
    category: "Digitalisation & Smart Lab",
  },
  "laborcontainer-baustelle-materialpruefung": {
    slug: "lab-container-construction-site-materials-testing",
    title: "Lab containers on the construction site — mobile materials testing & QA",
    excerpt: "How a container laboratory on site keeps testing windows on schedule.",
    date: "30 April 2026",
    category: "Construction & materials testing",
  },
  "laborcontainer-energiewende-h2-batterie-ex-schutz": {
    slug: "lab-container-energy-transition-h2-battery-ex-protection",
    title: "Lab containers for H₂ research and battery testing — explosion protection and gas detection",
    excerpt: "Hydrogen and battery laboratories in containers: ATEX zones, H₂ gas detection and funding.",
    date: "20 April 2026",
    category: "Energy transition & explosion protection",
  },
  "laborcontainer-katastropheneinsatz-krisenreaktion": {
    slug: "lab-container-disaster-response",
    title: "Lab containers in disaster response — rapid laboratory capacity in crises and pandemics",
    excerpt: "Self-sufficient laboratory containers delivering full on-site analytics within 48 hours.",
    date: "9 April 2026",
    category: "Disaster response",
  },
  "analytica-2026-rueckblick-labtogo-premiere": {
    slug: "analytica-2026-review-labtogo-premiere",
    title: "analytica 2026 — Planexus presents the LABtoGO",
    excerpt: "Review of the world premiere of the LABtoGO at analytica 2026 in Munich.",
    date: "2 April 2026",
    category: "Trade fairs & events",
  },
  "laborcontainer-ausstattung-checkliste": {
    slug: "lab-container-equipment-checklist",
    title: "Lab container equipment — the complete A-to-Z checklist",
    excerpt: "Laboratory furniture, media supply, safety systems — what a lab container actually needs.",
    date: "12 March 2026",
    category: "Guide",
  },
  "laborcontainer-klimatisierung-lueftung-normen": {
    slug: "lab-container-hvac-ventilation-standards",
    title: "Climate control in lab containers — temperature, ventilation and standards",
    excerpt: "DIN 1946-7, TRGS 526, HEPA filtration and negative-pressure concepts in container laboratories.",
    date: "5 March 2026",
    category: "Technology & standards",
  },
  "laborcontainer-genehmigung-baurecht-vorschriften": {
    slug: "lab-container-permits-building-law",
    title: "Lab container permits — building law, regulations and a practical guide",
    excerpt: "16 state building codes, special cases for laboratories and common permitting mistakes.",
    date: "26 February 2026",
    category: "Guide",
  },
  "laborcontainer-projektablauf-von-idee-bis-uebergabe": {
    slug: "lab-container-project-process",
    title: "From idea to handover: a lab container project",
    excerpt: "The complete project process with timeline and checklist for clients.",
    date: "18 February 2026",
    category: "Guide",
  },
  "laborcontainer-mieten-oder-kaufen": {
    slug: "lab-containers-rent-or-buy",
    title: "Rent vs buy a lab container: a decision guide for research leads",
    excerpt: "Break-even rule of thumb, decision matrix and practical checklist for rent vs buy.",
    date: "10 February 2026",
    category: "Guide",
  },
  "gmp-reinraum-container-pharma-produktion": {
    slug: "gmp-cleanroom-container-pharma-production",
    title: "GMP cleanroom in a container: pharmaceutical production in a compact footprint",
    excerpt: "What GMP-compliant container cleanrooms can do, what they cost, and where the limits are.",
    date: "10 February 2026",
    category: "Pharma & biotech",
  },
  "innovation-modulbau-zukunft-mobiles-labor": {
    slug: "innovation-modular-construction-mobile-lab",
    title: "Innovation in modular construction: the future of the mobile laboratory",
    excerpt: "Why container laboratories are a genuine alternative to conventional construction.",
    date: "12 January 2026",
    category: "Technology",
  },
  "nachhaltigkeit-laborbau-energieeffizienz": {
    slug: "sustainability-lab-construction-energy-efficiency",
    title: "Sustainability in laboratory construction: energy efficiency meets high-tech",
    excerpt: "Sustainable materials and smart climate technology reduce the CO2 footprint.",
    date: "5 January 2026",
    category: "Sustainability",
  },
  "bsl-2-bsl-3-container-labor": {
    slug: "bsl-2-bsl-3-container-lab",
    title: "BSL-2 and BSL-3 in a container: is it possible?",
    excerpt: "How the highest biosafety requirements are realised in mobile units.",
    date: "20 December 2025",
    category: "Safety",
  },
};

export function localizePost(post: MagazinPost, locale: Locale = 'de') {
  if (locale !== 'en') {
    return { ...post, href: `/magazin/${post.slug}` };
  }
  const en = magazinEn[post.slug];
  const slug = en?.slug ?? post.slug;
  return {
    ...post,
    slug,
    title: en?.title ?? post.title,
    excerpt: en?.excerpt ?? post.excerpt,
    date: en?.date ?? post.date,
    category: en?.category ?? post.category,
    href: `/en/magazine/${slug}`,
  };
}

export const magazinPosts: MagazinPost[] = [
  {
    id: -22,
    slug: "laborcontainer-fertigung-haigerloch",
    title: "Laborcontainer-Fertigung in Haigerloch: neue Montagehalle",
    excerpt: "Eine bisherige Lagerhalle im Stunzachtal wird zur Montagehalle mit knapp 850 m² Nutzfläche. Dort wird Planexus künftig seine Laborcontainer fertigstellen und prüfen.",
    date: "17. Dezember 2026",
    author: "Sven Biewald",
    category: "Unternehmen",
    image: "/images/magazin/montagehalle-haigerloch-stunzachtal.jpg",
  },
  {
    id: -21,
    slug: "labor-erweitern",
    title: "Labor erweitern: Umbau, Neubau oder Modul?",
    excerpt: "Drei Wege zu mehr Laborfläche im Vergleich: Eignung des Bestands, Baugenehmigung nach MBO, Betrieb während der Bauzeit, Anschluss an die Technik und Rückbau.",
    date: "10. Dezember 2026",
    author: "Thomas Boss",
    category: "Ratgeber",
    image: "/attached_assets/Laborcontainer_010_1769690502589.jpg",
  },
  {
    id: -20,
    slug: "laborabzug-pruefen",
    title: "Laborabzug prüfen: Prüfpflicht, Fristen und Ablauf",
    excerpt: "Wer prüft, wie oft und was gemessen wird: Fristen nach TRGS 526, Prüfumfang nach Baujahr, Vor-Ort-Prüfung nach DIN EN 14175-4 und das Prüfprotokoll.",
    date: "20. November 2026",
    author: "Thomas Boss",
    category: "Sicherheit",
    image: "/attached_assets/Labor_1_1769690564538.jpg",
  },
  {
    id: -19,
    slug: "anforderungen-laborraeume",
    title: "Anforderungen an Laborräume: Was ein Labor baulich braucht",
    excerpt: "Türen, Fluchtwege, Lüftung, Notdusche, Gasabsperrung und Raumhöhe: was TRGS 526 und DGUV 213-850 für jeden Laborraum verlangen, mit Fundstelle.",
    date: "13. November 2026",
    author: "Thomas Boss",
    category: "Sicherheit",
    image: "/images/blog-laborraeume-anforderungen.jpg",
  },
  {
    id: -18,
    slug: "s1-s2-labor-anforderungen",
    title: "S2-Labor Anforderungen: Was Pflicht ist und was Sie sich sparen können",
    excerpt: "Boden, Waschbecken, Werkbank, Autoklav, Lüftung und Anmeldung: was GenTSV und Biostoffverordnung für S1- und S2-Labore verlangen, und welche teuren Extras keine Vorschrift fordert.",
    date: "22. Oktober 2026",
    author: "Thomas Boss",
    category: "Sicherheit",
    image: "/images/blog-s2-labor-anforderungen.jpg",
  },
  {
    id: -17,
    slug: "pfas-analytik-labor-laborcontainer",
    title: "PFAS-Analytik: Laborkapazität mit Laborcontainern erweitern",
    excerpt: "PFAS-Grenzwert im Trinkwasser seit Januar 2026, PFAS-4 ab 2028: Was ein Labor für LC-MS/MS-Spurenanalytik braucht und wie Laborcontainer schnell Messkapazität schaffen.",
    date: "8. Oktober 2026",
    author: "Thomas Boss",
    category: "Umwelt- & Wasseranalytik",
    image: "/images/blog-pfas-analytik-laborcontainer.jpg",
  },
  {
    id: -16,
    slug: "laborcontainer-ausschreibung-lastenheft",
    title: "Laborcontainer ausschreiben – Lastenheft",
    excerpt: "Eine ungenaue Ausschreibung macht Laborcontainer-Angebote scheinbar günstig, aber technisch unvergleichbar. Was in Lastenheft, Leistungsbeschreibung und Angebotsvergleich gehört.",
    date: "22. September 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-laborcontainer-ausschreibung-lastenheft.jpg",
  },
  {
    id: -15,
    slug: "made-in-germany-qualitaet-tempo-laborbau",
    title: "Made in Germany: Qualität und Tempo im Laborbau",
    excerpt: "Warum Made in Germany im modularen Laborbau kein Widerspruch zu Tempo ist: schlüsselfertige Labore in 8–14 Wochen, GMP-, BSL- und ATEX-konform aus Haigerloch.",
    date: "22. Juli 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-made-in-germany-qualitaet-tempo-laborbau.jpg",
  },
  {
    id: -14,
    slug: "wenn-das-neue-labor-zu-spaet-kommt-5-planungsfehler",
    title: "Wenn das Labor zu spät kommt: 5 Planungsfehler",
    excerpt: "Die meisten Laborverzögerungen entstehen nicht durch technische Pannen, sondern durch vermeidbare Fehler in der Anfangsphase. Die 5 häufigsten Planungsfehler – und wie Sie sie vermeiden.",
    date: "25. Juni 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-wenn-das-neue-labor-zu-spaet-kommt-5-planungsfehler.jpg",
  },
  {
    id: -13,
    slug: "laborcontainer-laborabzug-din-en-14175",
    title: "Laborabzüge im Container – Abzugstechnik, Rückhaltevermögen und DIN EN 14175",
    excerpt: "Der Laborabzug ist die wichtigste Schutzeinrichtung im Labor – und im Container der größte Energieverbraucher.",
    date: "16. Juni 2026",
    author: "Thomas Boss",
    category: "Technik & Lüftung",
    image: "/attached_assets/generated_images/laborcontainer-laborabzug-din-en-14175.png",
  },
  {
    id: -12,
    slug: "laborcontainer-brandschutz-feuerwiderstand",
    title: "Brandschutz im Laborcontainer – Feuerwiderstand, Gefahrstofflager und Rettungswege",
    excerpt: "Baulicher, anlagentechnischer und organisatorischer Brandschutz im Laborcontainer.",
    date: "11. Juni 2026",
    author: "Thomas Boss",
    category: "Sicherheit & Brandschutz",
    image: "/attached_assets/generated_images/laborcontainer-brandschutz-feuerwiderstand.png",
  },
  {
    id: -11,
    slug: "laborcontainer-kosten-preise-2026",
    title: "Laborcontainer-Kosten: Was den Preis wirklich bestimmt",
    excerpt: "Welche acht Kostenblöcke ein Projekt aufbauen und wann sich Miete, Kauf oder Mietkauf rechnet.",
    date: "28. Mai 2026",
    author: "Sven Biewald",
    category: "Kosten & Kalkulation",
    image: "/magazin/laborcontainer-kosten-preise-hero.png",
  },
  {
    id: -10,
    slug: "uebergangslabor-sanierung-mietcontainer",
    title: "Übergangslabor bei Sanierung – Mietcontainer als Brückenlösung",
    excerpt: "Generalsanierung ohne Forschungs- oder Produktionsstillstand mit Mietcontainern als Übergangslabor.",
    date: "20. Mai 2026",
    author: "Sven Biewald",
    category: "Mietlösung & Sanierung",
    image: "/magazin/uebergangslabor-sanierung-hero.png",
  },
  {
    id: -9,
    slug: "laborcontainer-aufstellung-bodenplatte-statik",
    title: "Aufstellung, Bodenplatte und Statik für Laborcontainer – der Praxisleitfaden",
    excerpt: "Baugrund, Lastannahmen, Gründungsvarianten und Kran-Logistik für Laborcontainer.",
    date: "14. Mai 2026",
    author: "Sven Biewald",
    category: "Bau & Gründung",
    image: "/attached_assets/generated_images/laborcontainer-aufstellung-kran-bodenplatte.png",
  },
  {
    id: -8,
    slug: "laborcontainer-digitalisierung-lims-iot-remote-monitoring",
    title: "Digitalisierung im Laborcontainer – LIMS, IoT-Sensoren & Remote-Monitoring",
    excerpt: "Smart Lab im Container: LIMS-Integration, IoT-Sensorik und 24/7-Remote-Monitoring.",
    date: "7. Mai 2026",
    author: "Sven Biewald",
    category: "Digitalisierung & Smart Lab",
    image: "/attached_assets/Kopf_green-scaled_1768306688943.jpg",
  },
  {
    id: -7,
    slug: "laborcontainer-baustelle-materialpruefung",
    title: "Laborcontainer auf der Baustelle – Mobile Materialprüfung & Qualitätssicherung",
    excerpt: "Wie ein Containerlabor direkt auf der Baustelle Prüffenster einhält.",
    date: "30. April 2026",
    author: "Sven Biewald",
    category: "Bau & Materialprüfung",
    image: "/images/magazin/baustellenlabor-materialpruefung.jpg",
  },
  {
    id: -6,
    slug: "laborcontainer-energiewende-h2-batterie-ex-schutz",
    title: "Laborcontainer für H₂-Forschung & Batterietests – Ex-Schutz, Gasdetektion und Förderung",
    excerpt: "Wasserstoff- und Batterielabore im Container: ATEX-Zonen, H₂-Gasdetektion und Förderung.",
    date: "20. April 2026",
    author: "Sven Biewald",
    category: "Energiewende & Ex-Schutz",
    image: "/images/magazin/h2-batterie-laborcontainer.webp",
  },
  {
    id: -5,
    slug: "laborcontainer-katastropheneinsatz-krisenreaktion",
    title: "Laborcontainer im Katastropheneinsatz – Schnelle Laborkapazität bei Krisen & Pandemien",
    excerpt: "Autarke Laborcontainer innerhalb von 48 Stunden vollwertige Analytik vor Ort.",
    date: "9. April 2026",
    author: "Redaktion Planexus",
    category: "Katastrophenschutz",
    image: "/images/blog-laborcontainer-katastropheneinsatz.jpg",
  },
  {
    id: -4,
    slug: "analytica-2026-rueckblick-labtogo-premiere",
    title: "analytica 2026 — Planexus präsentiert den LABtoGO",
    excerpt: "Rückblick auf die Weltpremiere des LABtoGO auf der analytica 2026 in München.",
    date: "2. April 2026",
    author: "Sven Biewald",
    category: "Messe & Events",
    image: "/images/analytica-2026/hero.jpg",
  },
  {
    id: -3,
    slug: "laborcontainer-ausstattung-checkliste",
    title: "Laborcontainer Ausstattung – Die komplette Checkliste von A bis Z",
    excerpt: "Labormöbel, Medienversorgung, Sicherheitseinrichtungen – was ein Laborcontainer wirklich braucht.",
    date: "12. März 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-laborcontainer-ausstattung.jpg",
  },
  {
    id: -2,
    slug: "laborcontainer-klimatisierung-lueftung-normen",
    title: "Klimatisierung im Laborcontainer – Temperatur, Lüftung & Normen",
    excerpt: "DIN 1946-7, TRGS 526, HEPA-Filtration und Unterdruckkonzepte im Containerlabor.",
    date: "5. März 2026",
    author: "Sven Biewald",
    category: "Technik & Normen",
    image: "/images/blog-laborcontainer-klimatisierung.jpg",
  },
  {
    id: -1,
    slug: "laborcontainer-genehmigung-baurecht-vorschriften",
    title: "Laborcontainer Genehmigung – Baurecht, Vorschriften & Praxisleitfaden",
    excerpt: "16 Landesbauordnungen, Sonderfälle für Labore und häufige Genehmigungsfehler.",
    date: "26. Februar 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-laborcontainer-genehmigung.jpg",
  },
  {
    id: 0,
    slug: "laborcontainer-projektablauf-von-idee-bis-uebergabe",
    title: "Von der Idee bis zur Übergabe – So läuft ein Laborcontainer-Projekt ab",
    excerpt: "Der komplette Projektablauf mit Zeitplan und Checkliste für Auftraggeber.",
    date: "18. Februar 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-laborcontainer-projektablauf.jpg",
  },
  {
    id: 2,
    slug: "laborcontainer-mieten-oder-kaufen",
    title: "Laborcontainer mieten vs. kaufen: Der Entscheidungsguide für Forschungsleiter",
    excerpt: "Break-Even-Faustformel, Entscheidungsmatrix und Praxis-Checkliste für Miete vs. Kauf.",
    date: "10. Februar 2026",
    author: "Sven Biewald",
    category: "Ratgeber",
    image: "/images/blog-laborcontainer-mieten-oder-kaufen.jpg",
  },
  {
    id: 3,
    slug: "gmp-reinraum-container-pharma-produktion",
    title: "GMP-Reinraum im Container: Pharmazeutische Produktion auf kleinstem Raum",
    excerpt: "Was GMP-konforme Container-Reinräume leisten, was sie kosten und wo die Grenzen liegen.",
    date: "10. Februar 2026",
    author: "Thomas Boss",
    category: "Pharma & Biotech",
    image: "/images/backgrounds/magazin-gmp-reinraum.webp",
  },
  {
    id: 4,
    slug: "innovation-modulbau-zukunft-mobiles-labor",
    title: "Innovation im Modulbau: Die Zukunft des mobilen Labors",
    excerpt: "Warum Containerlabore eine echte Alternative zum Massivbau sind.",
    date: "12. Januar 2026",
    author: "Sven Biewald",
    category: "Technologie",
    image: "/images/backgrounds/magazin-innovation-modulbau.webp",
  },
  {
    id: 5,
    slug: "nachhaltigkeit-laborbau-energieeffizienz",
    title: "Nachhaltigkeit im Laborbau: Energieeffizienz trifft High-Tech",
    excerpt: "Nachhaltige Materialien und smarte Klimatechnik senken den CO2-Fußabdruck.",
    date: "05. Januar 2026",
    author: "Thomas Boss",
    category: "Nachhaltigkeit",
    image: "/images/backgrounds/lab-ausstattung.webp",
  },
  {
    id: 6,
    slug: "bsl-2-bsl-3-container-labor",
    title: "BSL-2 und BSL-3 im Container: Geht das?",
    excerpt: "Wie höchste Sicherheitsanforderungen in mobilen Einheiten realisiert werden.",
    date: "20. Dezember 2025",
    author: "Redaktion Planexus",
    category: "Sicherheit",
    image: "/images/backgrounds/magazin-bsl-labor.webp",
  },
];

/** Thematische Verwandtschaft – 3 Slugs pro Artikel */
const relatedSlugsMap: Record<string, string[]> = {
  "laborcontainer-fertigung-haigerloch": [
    "made-in-germany-qualitaet-tempo-laborbau",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
    "analytica-2026-rueckblick-labtogo-premiere",
  ],
  "labor-erweitern": [
    "uebergangslabor-sanierung-mietcontainer",
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-mieten-oder-kaufen",
  ],
  "anforderungen-laborraeume": [
    "s1-s2-labor-anforderungen",
    "laborcontainer-laborabzug-din-en-14175",
    "laborcontainer-brandschutz-feuerwiderstand",
  ],
  "s1-s2-labor-anforderungen": [
    "bsl-2-bsl-3-container-labor",
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-klimatisierung-lueftung-normen",
  ],
  "pfas-analytik-labor-laborcontainer": [
    "laborcontainer-klimatisierung-lueftung-normen",
    "laborcontainer-laborabzug-din-en-14175",
    "uebergangslabor-sanierung-mietcontainer",
  ],
  "laborcontainer-ausschreibung-lastenheft": [
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
    "laborcontainer-kosten-preise-2026",
    "wenn-das-neue-labor-zu-spaet-kommt-5-planungsfehler",
  ],
  "made-in-germany-qualitaet-tempo-laborbau": [
    "innovation-modulbau-zukunft-mobiles-labor",
    "gmp-reinraum-container-pharma-produktion",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
  ],
  "wenn-das-neue-labor-zu-spaet-kommt-5-planungsfehler": [
    "laborcontainer-ausschreibung-lastenheft",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
    "laborcontainer-genehmigung-baurecht-vorschriften",
  ],
  "laborabzug-pruefen": [
    "laborcontainer-laborabzug-din-en-14175",
    "anforderungen-laborraeume",
    "laborcontainer-klimatisierung-lueftung-normen",
  ],
  "laborcontainer-laborabzug-din-en-14175": [
    "laborabzug-pruefen",
    "laborcontainer-klimatisierung-lueftung-normen",
    "laborcontainer-ausstattung-checkliste",
  ],
  "laborcontainer-brandschutz-feuerwiderstand": [
    "bsl-2-bsl-3-container-labor",
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-ausstattung-checkliste",
  ],
  "laborcontainer-kosten-preise-2026": [
    "laborcontainer-ausschreibung-lastenheft",
    "laborcontainer-mieten-oder-kaufen",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
  ],
  "uebergangslabor-sanierung-mietcontainer": [
    "labor-erweitern",
    "laborcontainer-mieten-oder-kaufen",
    "laborcontainer-genehmigung-baurecht-vorschriften",
  ],
  "laborcontainer-aufstellung-bodenplatte-statik": [
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
    "laborcontainer-baustelle-materialpruefung",
  ],
  "laborcontainer-digitalisierung-lims-iot-remote-monitoring": [
    "innovation-modulbau-zukunft-mobiles-labor",
    "gmp-reinraum-container-pharma-produktion",
    "laborcontainer-ausstattung-checkliste",
  ],
  "laborcontainer-baustelle-materialpruefung": [
    "pfas-analytik-labor-laborcontainer",
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-aufstellung-bodenplatte-statik",
  ],
  "laborcontainer-energiewende-h2-batterie-ex-schutz": [
    "laborcontainer-brandschutz-feuerwiderstand",
    "bsl-2-bsl-3-container-labor",
    "laborcontainer-klimatisierung-lueftung-normen",
  ],
  "laborcontainer-katastropheneinsatz-krisenreaktion": [
    "bsl-2-bsl-3-container-labor",
    "laborcontainer-klimatisierung-lueftung-normen",
    "laborcontainer-baustelle-materialpruefung",
  ],
  "analytica-2026-rueckblick-labtogo-premiere": [
    "uebergangslabor-sanierung-mietcontainer",
    "innovation-modulbau-zukunft-mobiles-labor",
    "laborcontainer-ausstattung-checkliste",
  ],
  "laborcontainer-ausstattung-checkliste": [
    "laborcontainer-klimatisierung-lueftung-normen",
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
  ],
  "laborcontainer-klimatisierung-lueftung-normen": [
    "laborcontainer-laborabzug-din-en-14175",
    "laborcontainer-ausstattung-checkliste",
    "pfas-analytik-labor-laborcontainer",
  ],
  "laborcontainer-genehmigung-baurecht-vorschriften": [
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
    "laborcontainer-aufstellung-bodenplatte-statik",
    "laborcontainer-mieten-oder-kaufen",
  ],
  "laborcontainer-projektablauf-von-idee-bis-uebergabe": [
    "laborcontainer-ausschreibung-lastenheft",
    "laborcontainer-genehmigung-baurecht-vorschriften",
    "laborcontainer-kosten-preise-2026",
  ],
  "laborcontainer-mieten-oder-kaufen": [
    "laborcontainer-kosten-preise-2026",
    "uebergangslabor-sanierung-mietcontainer",
    "laborcontainer-projektablauf-von-idee-bis-uebergabe",
  ],
  "gmp-reinraum-container-pharma-produktion": [
    "bsl-2-bsl-3-container-labor",
    "laborcontainer-klimatisierung-lueftung-normen",
    "laborcontainer-digitalisierung-lims-iot-remote-monitoring",
  ],
  "innovation-modulbau-zukunft-mobiles-labor": [
    "nachhaltigkeit-laborbau-energieeffizienz",
    "laborcontainer-digitalisierung-lims-iot-remote-monitoring",
    "bsl-2-bsl-3-container-labor",
  ],
  "nachhaltigkeit-laborbau-energieeffizienz": [
    "innovation-modulbau-zukunft-mobiles-labor",
    "laborcontainer-klimatisierung-lueftung-normen",
    "laborcontainer-energiewende-h2-batterie-ex-schutz",
  ],
  "bsl-2-bsl-3-container-labor": [
    "s1-s2-labor-anforderungen",
    "gmp-reinraum-container-pharma-produktion",
    "laborcontainer-brandschutz-feuerwiderstand",
  ],
};

export function getRelatedArticles(currentSlug: string, count = 3): MagazinPost[] {
  const bySlug = new Map(magazinPosts.map((post) => [post.slug, post]));
  const current = bySlug.get(currentSlug);
  const manual = relatedSlugsMap[currentSlug] ?? [];
  const picked: MagazinPost[] = [];

  for (const slug of manual) {
    if (slug === currentSlug) continue;
    const post = bySlug.get(slug);
    if (post && !picked.some((p) => p.slug === slug)) {
      picked.push(post);
    }
    if (picked.length >= count) return picked;
  }

  if (current) {
    for (const post of magazinPosts) {
      if (post.slug === currentSlug) continue;
      if (post.category !== current.category) continue;
      if (picked.some((p) => p.slug === post.slug)) continue;
      picked.push(post);
      if (picked.length >= count) return picked;
    }
  }

  for (const post of magazinPosts) {
    if (post.slug === currentSlug) continue;
    if (picked.some((p) => p.slug === post.slug)) continue;
    picked.push(post);
    if (picked.length >= count) return picked;
  }

  return picked;
}
