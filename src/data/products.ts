import bondPaper from "../assets/products/bond-paper.jpg";
import newsprint from "../assets/products/newsprint.jpg";
import cardboard from "../assets/products/cardboard.jpg";
import artPaper from "../assets/products/art-paper.jpg";
import foldingBoard from "../assets/products/folding-board.jpg";
import greyBoard from "../assets/products/grey-board.jpg";
import exerciseBook from "../assets/products/exercise-book.jpg";

/**
 * Full catalogue as published on samcopaper.net, with the French trade names the
 * Cameroonian market uses.
 *
 * Grammages, sheet sizes and packaging are indicative industry values for each grade —
 * they are labelled as such in the UI and must be confirmed on quotation.
 * TODO: replace with Samco's own stock specification sheet when available.
 * TODO: photography is missing for several grades; the closest available image is used.
 */

export type CategoryId =
  | "printing"
  | "packaging"
  | "office"
  | "specialty"
  | "stationery";

export interface Product {
  id: string;
  name: string;
  nameFr: string;
  category: CategoryId;
  image: string;
  grammage: string;
  sizes: string;
  packaging: { en: string; fr: string };
  description: { en: string; fr: string };
}

export const categories: { id: CategoryId; en: string; fr: string }[] = [
  { id: "printing", en: "Printing & Publishing", fr: "Impression & édition" },
  { id: "packaging", en: "Packaging & Board", fr: "Emballage & carton" },
  { id: "office", en: "Office Paper", fr: "Papier de bureau" },
  { id: "specialty", en: "Specialty Paper", fr: "Papiers spéciaux" },
  { id: "stationery", en: "Stationery", fr: "Papeterie" }
];

export const products: Product[] = [
  {
    id: "woodfree-bond-paper",
    name: "Woodfree Bond Paper",
    nameFr: "Papier Offset",
    category: "printing",
    image: bondPaper,
    grammage: "60 – 120 g/m²",
    sizes: "61 × 86 cm · 70 × 100 cm · A4 · A3",
    packaging: { en: "500-sheet reams, palletised", fr: "Rames de 500 feuilles, palettisées" },
    description: {
      en: "High quality uncoated offset paper for commercial printing, publishing and office documents.",
      fr: "Papier offset non couché de haute qualité pour l'impression commerciale, l'édition et les documents de bureau."
    }
  },
  {
    id: "newsprint",
    name: "Newsprint Paper",
    nameFr: "Papier Journal",
    category: "printing",
    image: newsprint,
    grammage: "45 – 49 g/m²",
    sizes: "Reels 78 cm / 86 cm · sheets 61 × 86 cm",
    packaging: { en: "Reels or 500-sheet reams", fr: "Bobines ou rames de 500 feuilles" },
    description: {
      en: "Economical web printing stock for newspapers, magazines and high-volume runs.",
      fr: "Papier économique pour l'impression rotative de journaux, magazines et gros tirages."
    }
  },
  {
    id: "art-paper",
    name: "Art Paper, 2 Sides Coated",
    nameFr: "Papier Couché 2 faces",
    category: "printing",
    image: artPaper,
    grammage: "90 – 300 g/m²",
    sizes: "65 × 90 cm · 70 × 100 cm",
    packaging: { en: "250 or 500-sheet reams", fr: "Rames de 250 ou 500 feuilles" },
    description: {
      en: "Premium double-coated stock for sharp images, brochures, covers and catalogues.",
      fr: "Papier couché deux faces haut de gamme pour images nettes, brochures, couvertures et catalogues."
    }
  },
  {
    id: "cash-coated-paper",
    name: "Cash Coated Paper (Chromulux)",
    nameFr: "Papier Chromulux",
    category: "specialty",
    image: artPaper,
    grammage: "70 – 90 g/m²",
    sizes: "70 × 100 cm",
    packaging: { en: "500-sheet reams", fr: "Rames de 500 feuilles" },
    description: {
      en: "Cast-coated one side with a high gloss finish — used for labels, wrappers and packaging print.",
      fr: "Couché brillant une face — utilisé pour étiquettes, emballages et impression publicitaire."
    }
  },
  {
    id: "self-copying-paper",
    name: "Self Copying Paper",
    nameFr: "Papier Autocopiant",
    category: "specialty",
    image: bondPaper,
    grammage: "50 – 60 g/m²",
    sizes: "61 × 86 cm · A4",
    packaging: { en: "CB / CFB / CF reams", fr: "Rames CB / CFB / CF" },
    description: {
      en: "Carbonless paper for invoice books, delivery notes and multi-part business forms.",
      fr: "Papier sans carbone pour carnets de factures, bons de livraison et liasses commerciales."
    }
  },
  {
    id: "linen-embossed-board",
    name: "Linen Embossed Boards",
    nameFr: "Papier Toile",
    category: "specialty",
    image: cardboard,
    grammage: "180 – 250 g/m²",
    sizes: "65 × 100 cm · A4",
    packaging: { en: "100 or 250-sheet packs", fr: "Paquets de 100 ou 250 feuilles" },
    description: {
      en: "Textured linen-finish board for certificates, menus, business cards and covers.",
      fr: "Carton texturé finition toile pour certificats, menus, cartes de visite et couvertures."
    }
  },
  {
    id: "cardboards",
    name: "Cardboards (Bristol & Dossier)",
    nameFr: "Cartons Bristol & Dossier",
    category: "packaging",
    image: cardboard,
    grammage: "160 – 250 g/m²",
    sizes: "65 × 100 cm · A4",
    packaging: { en: "100-sheet packs", fr: "Paquets de 100 feuilles" },
    description: {
      en: "Strong bristol and file board for folders, dividers, packaging and creative work.",
      fr: "Bristol et carton dossier résistants pour chemises, intercalaires, emballage et travaux créatifs."
    }
  },
  {
    id: "one-side-coated-board",
    name: "1 Side Coated Board",
    nameFr: "Papier Couché 1 face",
    category: "packaging",
    image: foldingBoard,
    grammage: "200 – 400 g/m²",
    sizes: "70 × 100 cm",
    packaging: { en: "Palletised sheets", fr: "Feuilles palettisées" },
    description: {
      en: "Coated on the print side, uncoated reverse — ideal for cartons and promotional packaging.",
      fr: "Couché côté impression, verso non couché — idéal pour étuis et emballages promotionnels."
    }
  },
  {
    id: "folding-box-board",
    name: "Folding Box Board (Tam White)",
    nameFr: "Carton Plié (Tam White)",
    category: "packaging",
    image: foldingBoard,
    grammage: "230 – 400 g/m²",
    sizes: "70 × 100 cm",
    packaging: { en: "Palletised sheets", fr: "Feuilles palettisées" },
    description: {
      en: "Durable folding carton board for boxes, cases and commercial packaging applications.",
      fr: "Carton plié durable pour boîtes, étuis et applications d'emballage commercial."
    }
  },
  {
    id: "grey-board",
    name: "T Grey Board",
    nameFr: "Carton Gris",
    category: "packaging",
    image: greyBoard,
    grammage: "400 – 1500 g/m² (1 – 2 mm)",
    sizes: "70 × 100 cm",
    packaging: { en: "Palletised sheets", fr: "Feuilles palettisées" },
    description: {
      en: "Heavy duty rigid board for book covers, box rigidity, files and industrial uses.",
      fr: "Carton gris rigide pour couvertures de livres, rigidification de boîtes, dossiers et usages industriels."
    }
  },
  {
    id: "kraft-envelope-paper",
    name: "Kraft Envelope Paper",
    nameFr: "Papier Kraft pour Enveloppes",
    category: "packaging",
    image: greyBoard,
    grammage: "70 – 120 g/m²",
    sizes: "Reels and sheets to order",
    packaging: { en: "Reels or palletised sheets", fr: "Bobines ou feuilles palettisées" },
    description: {
      en: "Strong brown kraft for envelopes, wrapping and light packaging conversion.",
      fr: "Kraft brun résistant pour enveloppes, emballage et transformation légère."
    }
  },
  {
    id: "photocopy-paper",
    name: "Photocopy Paper",
    nameFr: "Papier Photocopie",
    category: "office",
    image: bondPaper,
    grammage: "70 – 80 g/m²",
    sizes: "A4 · A3 · Legal",
    packaging: { en: "500-sheet reams, 5 reams per box", fr: "Rames de 500 feuilles, 5 rames par carton" },
    description: {
      en: "Everyday copier and laser paper for offices, schools and administrations.",
      fr: "Papier courant pour photocopieurs et imprimantes laser en bureau, école et administration."
    }
  },
  {
    id: "duplicating-paper",
    name: "Duplicating Paper",
    nameFr: "Papier Duplicateur",
    category: "office",
    image: bondPaper,
    grammage: "55 – 70 g/m²",
    sizes: "A4 · Foolscap",
    packaging: { en: "500-sheet reams", fr: "Rames de 500 feuilles" },
    description: {
      en: "Economical stock for duplicating machines, internal circulars and bulk runs.",
      fr: "Papier économique pour duplicateurs, circulaires internes et tirages en nombre."
    }
  },
  {
    id: "typing-sheet",
    name: "Typing Sheet",
    nameFr: "1er Frappe",
    category: "office",
    image: bondPaper,
    grammage: "45 – 60 g/m²",
    sizes: "A4",
    packaging: { en: "500-sheet reams", fr: "Rames de 500 feuilles" },
    description: {
      en: "Lightweight typing and copy sheet for correspondence and duplicate filing.",
      fr: "Papier léger pour frappe et copie, courrier et archivage en double."
    }
  },
  {
    id: "exercise-books",
    name: "Exercise Books",
    nameFr: "Cahiers",
    category: "stationery",
    image: exerciseBook,
    grammage: "56 – 70 g/m² inner pages",
    sizes: "A5 · A4 · 40 to 200 pages",
    packaging: { en: "Bundles and cartons", fr: "Paquets et cartons" },
    description: {
      en: "Locally converted exercise books in several sizes with bright, eye-catching covers.",
      fr: "Cahiers transformés localement, plusieurs formats, avec des couvertures attrayantes."
    }
  },
  {
    id: "ledger-notebooks",
    name: "Ledgers Notebook",
    nameFr: "Registres",
    category: "stationery",
    image: exerciseBook,
    grammage: "70 – 80 g/m² inner pages",
    sizes: "2 to 6 quire · hard cover",
    packaging: { en: "Individually wrapped", fr: "Emballés à l'unité" },
    description: {
      en: "Hard-cover ledgers and record books for accounting, registries and stock control.",
      fr: "Registres à couverture rigide pour comptabilité, greffes et gestion des stocks."
    }
  }
];
