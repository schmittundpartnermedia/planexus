// Einziger Standort der Planexus GmbH (Sitz, Büro und Fertigung) seit Dezember 2026.
export const planexusPostalAddress = {
  "@type": "PostalAddress",
  streetAddress: "Hospach 1",
  postalCode: "72401",
  addressLocality: "Haigerloch",
  addressRegion: "Baden-Württemberg",
  addressCountry: "DE",
} as const;

// Koordinaten der Straße Hospach, 72401 Haigerloch (OpenStreetMap, Weg 676305261).
export const planexusGeo = {
  "@type": "GeoCoordinates",
  latitude: 48.3436602,
  longitude: 8.7965042,
} as const;

export const planexusContact = {
  telephone: "+49 7474 4273000",
  email: "info@planexus.de",
} as const;

// Für JSON-LD `location`: ein Standort, überall gleich benannt.
export function planexusLocations(locale: string) {
  return [
    {
      "@type": "Place",
      name: locale === "en" ? "Planexus GmbH – location" : "Planexus GmbH – Standort",
      address: planexusPostalAddress,
      geo: planexusGeo,
      telephone: planexusContact.telephone,
    },
  ];
}
