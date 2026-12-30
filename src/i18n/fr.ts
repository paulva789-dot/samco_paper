import type { Dictionary } from "./en";

/* French is the second official language of Cameroon; this dictionary mirrors en.ts. */
export const fr: Dictionary = {
  code: "fr",
  htmlLang: "fr",

  nav: {
    home: "Accueil",
    about: "À propos",
    products: "Produits",
    locations: "Agences",
    gallery: "Galerie",
    contact: "Contact",
    quote: "Demander un devis",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    primary: "Principale",
    productCategories: "Catégories de produits",
    allProducts: "Voir tous les produits",
    language: "Langue",
    theme: {
      toDark: "Passer en mode sombre",
      toLight: "Passer en mode clair",
      dark: "Sombre",
      light: "Clair"
    }
  },

  common: {
    address: "Adresse",
    telephone: "Téléphone",
    email: "E-mail",
    hours: "Heures d'ouverture",
    hoursWeekdays: "Lundi – Vendredi : 08h00 – 17h00",
    hoursSaturday: "Samedi : 08h00 – 13h00",
    hoursSunday: "Dimanche : fermé",
    headOffice: "Siège social",
    salesDepot: "Dépôt de vente",
    viewMap: "Voir sur la carte",
    newTab: "(ouvre un nouvel onglet)",
    whatsapp: "Discuter sur WhatsApp",
    callUs: "Appelez-nous",
    backToTop: "Retour en haut",
    skipToContent: "Aller au contenu principal",
    loading: "Chargement",
    since: "Papier de qualité depuis 1992"
  },

  home: {
    eyebrow: "Bienvenue chez",
    titleLine1: "Samco Paper",
    titleLine2: "Company Ltd",
    intro:
      "L'un des principaux marchands de papier du Cameroun, fournissant des produits papetiers de qualité aux industries de l'impression, de l'édition, de l'emballage et de la papeterie depuis 1992.",
    ctaPrimary: "Découvrir nos produits",
    ctaSecondary: "Demander un devis",
    meta: ["Importation", "Transformation", "Distribution"],

    welcomeTitle: "Bienvenue chez Samco Paper",
    welcomeBody: [
      "Samco Paper Company Limited est l'un des marchands de papier nationaux les plus performants du Cameroun. Nous vendons du papier de qualité au bon grammage, à la bonne substance et au bon nombre de feuilles depuis 1992.",
      "Avec cinq dépôts de vente et une usine de transformation stratégiquement implantés à travers le Cameroun, nous approvisionnons les secteurs de l'impression, de l'édition, de la signalétique, de l'emballage et de la papeterie, avec une présence croissante dans les secteurs public et privé.",
      "Notre gamme va des banderoles grand format au papier de photocopie quotidien, en passant par les papiers spéciaux. Nous transformons également des cahiers de différents formats aux couvertures attrayantes.",
      "Au-delà du Cameroun, nous servons des clients en République centrafricaine, au Tchad et en Guinée équatoriale — avec la même exigence de service pour chaque client."
    ],
    welcomeImageAlt: "Cahier à couverture rigide illustré de portraits de dirigeants africains",
    reelAlt: "Bobines de papier empilées dans le magasin",

    statsLabel: "L'entreprise en bref",
    stats: [
      "Années d'activité",
      "Dépôts de vente",
      "Qualités de papier en stock",
      "Marchés d'exportation"
    ],

    whyTitle: "Pourquoi choisir Samco Paper ?",
    reasons: [
      {
        title: "Qualité supérieure",
        body: "Un papier sourcé à l'international, livré au bon grammage, à la bonne substance et au bon nombre de feuilles — à chaque commande."
      },
      {
        title: "Distribution nationale",
        body: "Cinq dépôts stratégiquement situés et l'usine de transformation d'Ombe assurent des livraisons rapides partout au Cameroun."
      },
      {
        title: "De confiance depuis 1992",
        body: "Plus de trois décennies au service des imprimeurs, éditeurs, emballeurs, écoles et institutions publiques."
      },
      {
        title: "Coupé à vos formats",
        body: "Notre unité de coupe transforme les bobines aux formats et conditionnements exigés par votre presse ou votre atelier."
      }
    ],

    ctaTitle: "Exigez la qualité. Exigez Samco Paper.",
    ctaBody:
      "Dites-nous ce que vous imprimez, emballez ou publiez : notre équipe vous recommandera le papier, le grammage et le format adaptés, au juste prix.",
    ctaButton: "Parler à notre équipe commerciale"
  },

  about: {
    heroTitle: "À propos de Samco Paper",
    heroSub: "Des solutions papetières de qualité depuis 1992",

    companyTitle: "Notre entreprise",
    companyBody: [
      "Samco Paper Company Limited a été fondée en 1992 et s'est imposée comme un acteur majeur de la transformation et de la distribution de produits papetiers de qualité, au niveau national et régional.",
      "Son capital est détenu à 100 % par des Camerounais.",
      "L'entreprise s'est bâti une solide réputation grâce à une qualité constante, un approvisionnement fiable et un service client irréprochable."
    ],

    activitiesTitle: "Nos principales activités",
    activities: [
      {
        title: "Importation",
        body: "Importation de papiers fins et de cahiers auprès de fournisseurs internationaux soigneusement sélectionnés."
      },
      {
        title: "Transformation",
        body: "Transformation des bobines de papier en feuilles de différents formats et conditionnements à notre usine d'Ombe."
      },
      {
        title: "Distribution",
        body: "Distribution via nos cinq dépôts de vente et notre réseau de livraison à travers le Cameroun."
      }
    ],

    facilitiesTitle: "Nos installations",
    factoryTitle: "Usine de transformation, Ombe",
    factoryBody:
      "Notre unité de coupe d'Ombe transforme les bobines importées en feuilles finies, aux formats et conditionnements précisés par nos clients.",
    depotsTitle: "Cinq dépôts de vente",
    depotsIntro: "Nos dépôts stratégiquement situés se trouvent à :",

    marketsTitle: "Les marchés que nous servons",
    marketsBody:
      "Nos principaux clients sont les imprimeries, les éditeurs, les transformateurs d'emballage et les papeteries de tout le Cameroun. Nous approvisionnons également des clients à l'export en République centrafricaine, au Tchad et en Guinée équatoriale.",
    marketsList: [
      "Imprimeries et maisons d'édition",
      "Transformateurs d'emballage et de carton",
      "Écoles, universités et librairies",
      "Administrations publiques et entreprises",
      "Signalétique, PLV et publicité",
      "Clients à l'export en Afrique centrale"
    ],

    peopleTitle: "Nos équipes",
    peopleBody:
      "Samco Paper fidélise ses équipes par des avantages sociaux avant-gardistes, une formation continue, des normes strictes de sécurité au travail et des programmes communautaires dans les villes où nous opérons.",

    missionTitle: "Notre mission",
    missionBody:
      "Fournir à nos clients des produits papetiers de haute qualité, portés par un service d'excellence, une distribution fiable et des prix compétitifs.",
    visionTitle: "Notre vision",
    visionBody:
      "Rester le premier fournisseur de papier du Cameroun tout en étendant notre présence en Afrique centrale par l'innovation et l'excellence.",

    valuesTitle: "Nos valeurs fondamentales",
    values: ["Qualité", "Fiabilité", "Innovation", "Satisfaction client"],

    certTitle: "Certifications et partenaires",
    certPlaceholder:
      "Les partenariats fournisseurs et certifications qualité seront présentés ici. Transmettez-nous les certificats et partenariats que vous souhaitez publier."
  },

  products: {
    heroTitle: "Nos produits",
    heroSub: "Des solutions papetières pour chaque secteur",
    introTitle: "Une gamme papetière complète",
    introBody:
      "Samco Paper tient en stock seize qualités de papier et de carton pour l'impression, l'édition, l'emballage, le bureau et la papeterie. Les grammages, formats et conditionnements indiqués sont indicatifs — la disponibilité exacte est confirmée au devis.",

    searchLabel: "Rechercher un produit",
    searchPlaceholder: "Rechercher par nom de produit ou appellation française...",
    filterLabel: "Filtrer par catégorie",
    allCategories: "Tous les produits",
    showing: "Affichage de {count} produits sur {total}",

    emptyTitle: "Aucun produit ne correspond à votre recherche",
    emptyBody:
      "Essayez un autre mot-clé ou une autre catégorie, ou contactez notre équipe commerciale — nous pouvons sourcer des qualités non listées ici.",
    clearFilters: "Réinitialiser les filtres",

    specGrammage: "Grammage",
    specSizes: "Formats",
    specPackaging: "Conditionnement",
    indicative: "Spécification indicative — confirmée au devis",

    quote: "Demander un devis",
    quoteFor: "Demander un devis pour {product}",

    bannerEyebrow: "Exigez la qualité",
    bannerTitle: "Exigez Samco Paper",
    bannerBody:
      "Des produits papetiers fiables, portés par plus de trois décennies d'expérience.",
    bannerButton: "Nous contacter"
  },

  locations: {
    heroTitle: "Nos agences",
    heroSub: "Stratégiquement implantées à travers le Cameroun",
    introTitle: "Servir le Cameroun grâce à notre réseau d'agences",
    introBody: [
      "Samco Paper dispose d'agences idéalement situées dans les principaux centres économiques du Cameroun.",
      "Nos agences sont reliées par des routes bitumées facilitant le transport des marchandises, et chacune est desservie par un aéroport ou un port à proximité."
    ],
    depotsTitle: "Nos dépôts de vente",
    mapTitle: "Carte de {city}",
    showMap: "Afficher la carte",
    hideMap: "Masquer la carte",
    mapArea:
      "Cette carte montre le quartier, pas la porte. Appelez l'agence pour vous guider.",
    stockPhoto: "Papier de notre stock",
    photoAlt: "Samco Paper à {city}",
    reamsAlt: "Rames de papier emballées sur une palette",
    cartonsAlt: "Cartons de cahiers Samco Paper"
  },

  gallery: {
    heroTitle: "Galerie",
    heroSub: "Notre usine, nos dépôts, notre papier",
    introBody:
      "Un aperçu de Samco Paper — l'usine de transformation d'Ombe, nos dépôts à travers le Cameroun et les qualités de papier que nous stockons.",
    filterAll: "Tout",
    filterFacility: "Installations",
    filterBranches: "Agences",
    filterProducts: "Produits",
    openImage: "Agrandir l'image",
    closeImage: "Fermer l'image",
    previous: "Image précédente",
    next: "Image suivante",
    placeholderNote:
      "D'autres photos arrivent bientôt — envoyez-nous des images supplémentaires de l'usine, des dépôts et des produits à publier ici."
  },

  contact: {
    heroTitle: "Contacter Samco Paper",
    heroSub: "Nous sommes toujours prêts à vous aider",
    introTitle: "Nous écrire",
    introBody:
      "Vous êtes toujours les bienvenus pour poser vos questions à Samco Paper. Choisissez l'agence la plus proche, appelez-nous, ou envoyez le message ci-dessous : il parviendra directement au bon bureau.",

    formTitle: "Envoyez-nous un message",
    officeLabel: "Quelle agence doit recevoir ce message ?",
    name: "Votre nom",
    email: "Adresse e-mail",
    phone: "Numéro de téléphone",
    company: "Société",
    country: "Pays",
    message: "Votre message",
    requiredNote: "* Champs obligatoires",
    send: "Envoyer le message",
    sending: "Envoi en cours...",
    success:
      "Votre message a été envoyé. Un e-mail de confirmation a été adressé à l'adresse indiquée.",
    error:
      "Nous n'avons pas pu envoyer votre message. Veuillez réessayer ou appeler directement l'agence.",

    infoTitle: "Nos agences",
    writeHere: "Nous écrire ici",
    socialTitle: "Suivez-nous",
    socialLabel: "Samco Paper sur {network}",

    newsletterTitle: "Abonnez-vous à notre newsletter",
    newsletterBody:
      "Recevez nos actualités : nouveaux produits, arrivages de stock et informations sur l'entreprise.",
    newsletterPlaceholder: "Saisissez votre e-mail",
    subscribe: "S'abonner",
    newsletterThanks: "Merci — {email} a été ajouté à notre liste de diffusion.",

    quotePrefill:
      "Je souhaite un devis pour : {product}.\n\nQuantité souhaitée :\nGrammage / format :\nVille de livraison :"
  },

  notFound: {
    eyebrow: "Erreur 404",
    title: "Page introuvable",
    body: "La page que vous recherchez a été déplacée ou n'existe plus.",
    help: "Consultez notre catalogue produits, trouvez le dépôt le plus proche, ou contactez-nous : nous vous orienterons.",
    home: "Retour à l'accueil",
    products: "Voir les produits"
  },

  privacy: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : août 2026",
    intro:
      "Cette politique explique quelles données personnelles Samco Paper Company Limited collecte via ce site, pourquoi nous les collectons et comment elles sont traitées.",
    sections: [
      {
        title: "Ce que nous collectons",
        body: "Lorsque vous envoyez le formulaire de contact ou de devis, nous collectons le nom, l'adresse e-mail, le téléphone, la société, le pays et le message que vous fournissez, ainsi que l'agence sélectionnée. Le formulaire de newsletter ne collecte que votre adresse e-mail."
      },
      {
        title: "Pourquoi nous les collectons",
        body: "Ces informations servent uniquement à répondre à votre demande, établir un devis et, si vous êtes abonné, vous envoyer occasionnellement des actualités produits et entreprise. Nous ne vendons ni ne louons vos données."
      },
      {
        title: "Où elles vont",
        body: "Les envois de formulaire sont transmis par e-mail à l'agence Samco Paper que vous avez choisie, et une confirmation est envoyée à votre adresse. Les messages sont conservés dans notre messagerie le temps nécessaire au traitement de votre demande."
      },
      {
        title: "Cookies et mesure d'audience",
        body: "Ce site enregistre votre langue et votre préférence de thème clair/sombre dans le stockage local de votre navigateur. Il ne dépose aucun cookie publicitaire et ne vous suit pas sur d'autres sites."
      },
      {
        title: "Vos droits",
        body: "Vous pouvez à tout moment demander la correction ou la suppression des données personnelles transmises, ou vous désabonner de notre liste de diffusion. Écrivez à info@samcopaper.net ou appelez le siège à Limbé."
      }
    ]
  },

  footer: {
    blurb:
      "Le marchand de papier de confiance au Cameroun, fournissant des produits papetiers de qualité aux industries de l'impression, de l'édition, de l'emballage et de la papeterie depuis 1992.",
    quickLinks: "Liens rapides",
    productsTitle: "Produits",
    legal: "Mentions légales",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
    tagline: "Exigez la qualité. Exigez Samco Paper.",
    footerNav: "Pied de page"
  }
};
