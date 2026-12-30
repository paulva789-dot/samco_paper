/**
 * Single source of truth for company facts.
 * Offices, addresses and P.O. boxes: samcopaper.net (locations.php / about.php).
 *
 * Phone numbers are in the 9-digit form Cameroon has used since 21 November 2014: the
 * older 8-digit numbers on samcopaper.net gained a leading 2. Checked range by range for
 * all five towns in the regulator's notice:
 * https://www.itu.int/dms_pub/itu-t/oth/02/02/T02020000240001PDFF.pdf
 */

export const company = {
  legalName: "Samco Paper Company Limited",
  shortName: "Samco Paper",
  founded: 1992,
  tagline: "Insist on Quality! Insist on Samco Paper",
  /* TODO: confirm registration / taxpayer number for the footer. */
  registrationNumber: "",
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
  emails: string[];
  /* What the map searches for. Checked December 2026 by opening each one. */
  mapQuery: string;
  /* True where Google Maps has no Samco listing, so the map can only show the area. */
  mapShowsArea: boolean;
}

export const branches: Branch[] = [
  {
    id: "limbe",
    city: "Limbe",
    isHeadOffice: true,
    address: "Manga William Avenue, P.O. Box 233, Limbe",
    phones: ["+237 233 33 24 70", "+237 233 33 25 00", "+237 233 33 28 07"],
    emails: ["info@samcopaper.net", "contact@samcopaper.net"],
    mapQuery: "Samco Paper Company LTD, Limbe, Cameroon",
    mapShowsArea: false
  },
  {
    id: "douala-bonaberi",
    city: "Douala — Bonaberi",
    isHeadOffice: false,
    address: "Immeuble 4 Étages, Sodiko, Bonaberi, P.O. Box 3668, Douala",
    phones: ["+237 233 39 12 55"],
    emails: ["contact@samcopaper.net"],
    mapQuery: "Bonabéri, Douala, Cameroon",
    mapShowsArea: true
  },
  {
    id: "douala-akwa",
    city: "Douala — Akwa",
    isHeadOffice: false,
    address: "Rue Alfred Saker (Rue Kontchupe), Akwa, Douala",
    phones: ["+237 233 42 71 37"],
    emails: ["contact@samcopaper.net"],
    mapQuery: "Samco Paper, Akwa, Douala, Cameroon",
    mapShowsArea: false
  },
  {
    id: "yaounde",
    city: "Yaoundé",
    isHeadOffice: false,
    address: "Poste Nlongkak, P.O. Box 1467, Yaoundé",
    phones: ["+237 222 20 94 99"],
    emails: ["info@samcopaper.net"],
    mapQuery: "Rond point Nlongkak, Yaoundé",
    mapShowsArea: true
  },
  {
    id: "bamenda",
    city: "Bamenda",
    isHeadOffice: false,
    address: "Adjacent Express Union, Commercial Avenue, P.O. Box 89, Bamenda",
    phones: ["+237 233 36 23 54"],
    emails: ["info@samcopaper.net"],
    mapQuery: "Commercial Avenue, Bamenda, Cameroon",
    mapShowsArea: true
  }
];

/* The head office line and address are the company-wide contacts. They are read from
   the branch above, so the header, footer and contact page can never disagree. */
export const headOffice = branches.find((branch) => branch.isHeadOffice) ?? branches[0];
export const primaryPhone = headOffice.phones[0];
export const primaryEmail = headOffice.emails[0];

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/* TODO: confirm the WhatsApp Business number. The head office landline is assumed. */
const whatsappNumber = primaryPhone;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${whatsappNumber.replace(/\D/g, "")}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
