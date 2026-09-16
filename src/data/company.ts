/**
 * Single source of truth for company facts.
 * Verified against samcopaper.net (locations.php / about.php), August 2026.
 */

export const company = {
  legalName: "Samco Paper Company Limited",
  shortName: "Samco Paper",
  founded: 1992,
  tagline: "Insist on Quality! Insist on Samco Paper",
  /* TODO: confirm registration / taxpayer number for the footer. */
  registrationNumber: "",
  primaryPhone: "+237 33 33 24 70",
  primaryPhoneHref: "tel:+23733332470",
  primaryEmail: "info@samcopaper.net",
  secondaryEmail: "contact@samcopaper.net",
  /* TODO: confirm the WhatsApp business number — head office line assumed. */
  whatsapp: "23733332470",
  /* Machine-readable hours for structured data; human-readable strings live in i18n.
     TODO: confirm official opening hours with the head office. */
  openingHours: ["Mo-Fr 08:00-17:00", "Sa 08:00-13:00"],
  exportMarkets: ["Central African Republic", "Chad", "Equatorial Guinea"],
  factory: "Ombe sheeting and conversion factory",
  /* TODO: replace placeholder profile URLs with the official accounts. */
  socials: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
    instagram: "https://www.instagram.com/"
  }
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${company.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const mapSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const mapEmbedUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export interface Branch {
  id: string;
  city: string;
  isHeadOffice: boolean;
  address: string;
  phones: string[];
  fax?: string[];
  emails: string[];
  mapQuery: string;
}

export const branches: Branch[] = [
  {
    id: "limbe",
    city: "Limbe",
    isHeadOffice: true,
    address: "Manga William Avenue, P.O. Box 233, Limbe",
    phones: ["+237 33 33 24 70", "+237 33 33 25 00", "+237 33 33 28 07"],
    fax: ["+237 33 33 28 07", "+237 33 33 24 70"],
    emails: ["info@samcopaper.net", "contact@samcopaper.net"],
    mapQuery: "Manga William Avenue, Limbe, Cameroon"
  },
  {
    id: "douala-bonaberi",
    city: "Douala — Bonaberi",
    isHeadOffice: false,
    address: "4e Étage Sodiko, Bonaberi, P.O. Box 3668",
    phones: ["+237 33 39 12 55"],
    fax: ["+237 33 39 12 55"],
    emails: ["contact@samcopaper.net"],
    mapQuery: "Sodiko, Bonaberi, Douala, Cameroon"
  },
  {
    id: "douala-akwa",
    city: "Douala — Akwa",
    isHeadOffice: false,
    address: "Rue Alfred Saker (Rue Kontchupe), Akwa, Douala",
    phones: ["+237 33 42 71 37"],
    emails: ["contact@samcopaper.net"],
    mapQuery: "Rue Alfred Saker, Akwa, Douala, Cameroon"
  },
  {
    id: "yaounde",
    city: "Yaoundé",
    isHeadOffice: false,
    address: "Poste Nlongkak, P.O. Box 1467, Yaoundé",
    phones: ["+237 22 20 94 99"],
    emails: ["info@samcopaper.net"],
    mapQuery: "Poste Nlongkak, Yaounde, Cameroon"
  },
  {
    id: "bamenda",
    city: "Bamenda",
    isHeadOffice: false,
    address: "Adjacent Express Union, Commercial Avenue, P.O. Box 89, Bamenda",
    phones: ["+237 33 36 23 54"],
    emails: ["info@samcopaper.net"],
    mapQuery: "Commercial Avenue, Bamenda, Cameroon"
  }
];

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
