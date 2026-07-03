/**
 * ============================================================
 *  CONFIG.ts — LE fichier unique à modifier pour un nouveau client.
 * ============================================================
 *  Tout le contenu du site (nom, coordonnées, produits, parcours
 *  de scroll 3D, variantes, hotspots, textes) est défini ici.
 *  Les couleurs de marque sont dans tailwind.config.ts.
 */

export type ProductVariant = {
  id: string;
  label: string;
  /** Couleur hexadécimale appliquée en temps réel au matériau cuir du modèle 3D. */
  hex: string;
  roughness?: number;
};

export type Hotspot = {
  id: string;
  /** Position [x, y, z] dans l'espace du modèle 3D. */
  position: [number, number, number];
  title: string;
  text: string;
};

export type Keyframe = {
  /** Rotation Y du produit (radians). */
  rotY: number;
  /** Rotation X du produit (radians). */
  rotX?: number;
  /** Distance caméra (zoom) — 5 par défaut. */
  camZ?: number;
  /** Décalage vertical du produit. */
  posY?: number;
  /** Décalage horizontal du produit. */
  posX?: number;
};

export type JourneyStep = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "right" | "center";
  /** Rendu "hero" : très grande typographie display. */
  hero?: boolean;
  keyframe: Keyframe;
};

export type ProductModelType = "bag" | "tote" | "wallet" | "belt";

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  price: string;
  category: string;
  description: string;
  details: string[];
  /** Forme procédurale utilisée tant qu'aucun scan .glb n'est fourni. */
  modelType: ProductModelType;
  /** Chemin d'un vrai scan 3D (ex: "/models/sac-confluence.glb"). Laisser undefined pour le modèle procédural. */
  modelSrc?: string;
  /** Mot géant affiché en parallaxe derrière le produit. */
  accentWord: string;
  variants: ProductVariant[];
  hotspots: Hotspot[];
  journey: JourneyStep[];
};

/* ------------------------------------------------------------------ */
/*  Identité du commerce (FICTIF — site de démonstration)              */
/* ------------------------------------------------------------------ */

export const BUSINESS = {
  name: "Atelier Rive",
  legalNote:
    "Site de démonstration — Atelier Rive est un commerce fictif imaginé pour présenter cette expérience.",
  tagline: "Maroquinerie d'art, façonnée à Lyon",
  city: "Lyon",
  address: "14 rue des Tanneurs, 69005 Lyon",
  phone: "+33478000000",
  phoneDisplay: "04 78 00 00 00",
  email: "bonjour@atelier-rive.fr",
  instagram: "@atelier.rive",
  instagramUrl: "https://instagram.com/atelier.rive",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=14+rue+des+Tanneurs+69005+Lyon",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Vieux+Lyon+69005&output=embed",
  hours: [
    { days: "Mardi — Vendredi", hours: "10 h — 19 h" },
    { days: "Samedi", hours: "10 h — 19 h 30" },
    { days: "Dimanche & Lundi", hours: "Fermé" },
  ],
  founded: "2011",
} as const;

/** Active / désactive l'assistant IA « Conseiller boutique » (route /api/chat). */
export const ENABLE_AI_ASSISTANT = true;

/** URL publique du site (sitemap, Open Graph). Surchargée par NEXT_PUBLIC_SITE_URL. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://atelier-rive.vercel.app";

/* ------------------------------------------------------------------ */
/*  Produits                                                           */
/* ------------------------------------------------------------------ */

export const PRODUCTS: Product[] = [
  {
    slug: "sac-confluence",
    name: "Sac « Confluence »",
    shortName: "Confluence",
    price: "1 490 €",
    category: "Sac porté main",
    accentWord: "CONFLUENCE",
    description:
      "Notre pièce signature. Un sac structuré au cuir de taurillon pleine fleur, monté main sur une armature rigide, fermé par un fermoir en laiton massif poli à la brosse.",
    details: [
      "Cuir de taurillon pleine fleur, tannage végétal",
      "Doublure chèvre velours, poche zippée intérieure",
      "Fermoir laiton massif, finition brossée",
      "26 × 19 × 11 cm — 38 heures de façonnage",
    ],
    modelType: "bag",
    variants: [
      { id: "noir", label: "Noir grainé", hex: "#241f1b" },
      { id: "cognac", label: "Cognac", hex: "#8a5a2e" },
      { id: "grenat", label: "Grenat", hex: "#5E1B26" },
      { id: "foret", label: "Vert forêt", hex: "#2c3b2e" },
    ],
    hotspots: [
      {
        id: "cuir",
        position: [0.55, 0.25, 0.3],
        title: "Cuir pleine fleur",
        text: "Taurillon français tanné végétal, sélectionné peau par peau. Il se patine et s'embellit avec les années.",
      },
      {
        id: "fermoir",
        position: [0, 0.62, 0.3],
        title: "Fermoir laiton massif",
        text: "Usiné puis brossé à la main dans notre atelier. Garanti à vie.",
      },
      {
        id: "couture",
        position: [-0.62, -0.2, 0.28],
        title: "Couture sellier main",
        text: "Point sellier au fil de lin ciré, deux aiguilles. Indémaillable, contrairement à une couture machine.",
      },
    ],
    journey: [
      {
        hero: true,
        align: "center",
        eyebrow: "La pièce signature",
        title: "Confluence",
        text: "Là où la rigueur rencontre la rondeur.",
        keyframe: { rotY: -0.4, rotX: 0.05, camZ: 5.2, posY: -0.1 },
      },
      {
        align: "left",
        eyebrow: "La matière",
        title: "Un cuir qui vivra plus longtemps que la mode",
        text: "Taurillon pleine fleur, tannage végétal lent de neuf mois. Aucune correction de grain : chaque sac porte les marques de la peau qui l'a fait naître.",
        keyframe: { rotY: 1.1, rotX: 0.12, camZ: 3.6, posX: 0.5 },
      },
      {
        align: "right",
        eyebrow: "Le geste",
        title: "38 heures entre les mains d'un seul artisan",
        text: "Coupe, parage, teinte des tranches, point sellier. Un seul compagnon suit votre sac du premier trait de coupe au dernier polissage.",
        keyframe: { rotY: 2.6, rotX: -0.08, camZ: 3.2, posX: -0.5 },
      },
      {
        align: "left",
        eyebrow: "Le détail",
        title: "Un fermoir usiné comme une pièce d'horlogerie",
        text: "Laiton massif coulé, ajusté, brossé. Il claque net, il tient trente ans. Nous le garantissons à vie.",
        keyframe: { rotY: 3.6, rotX: 0.55, camZ: 2.6, posY: -0.35 },
      },
      {
        align: "center",
        eyebrow: "L'atelier",
        title: "Douze exemplaires par mois, pas un de plus",
        text: "Chaque Confluence est numéroté et signé. Le vôtre vous attend rue des Tanneurs.",
        keyframe: { rotY: 5.2, rotX: 0.1, camZ: 4.2, posY: 0 },
      },
    ],
  },
  {
    slug: "cabas-presquile",
    name: "Cabas « Presqu'île »",
    shortName: "Presqu'île",
    price: "1 190 €",
    category: "Cabas",
    accentWord: "PRESQU'ÎLE",
    description:
      "Le cabas des jours pleins. Souple mais tenu, il avale un ordinateur, un pull et deux livres sans jamais perdre sa ligne. Anses roulées main, rivets laiton.",
    details: [
      "Cuir de vachette souple, tannage végétal",
      "Anses roulées et cousues main",
      "Rivets laiton massif",
      "36 × 32 × 13 cm — porté main ou épaule",
    ],
    modelType: "tote",
    variants: [
      { id: "cognac", label: "Cognac", hex: "#8a5a2e" },
      { id: "noir", label: "Noir grainé", hex: "#241f1b" },
      { id: "miel", label: "Miel", hex: "#b07a3f" },
    ],
    hotspots: [
      {
        id: "anses",
        position: [0.35, 0.85, 0.15],
        title: "Anses roulées main",
        text: "Roulées autour d'une âme de cuir, cousues main. Elles se forment à votre épaule.",
      },
      {
        id: "rivets",
        position: [-0.45, 0.45, 0.28],
        title: "Rivets laiton",
        text: "Posés à la presse manuelle, ils reprennent la charge des anses. Testés à 40 kg.",
      },
      {
        id: "fond",
        position: [0, -0.62, 0.3],
        title: "Fond renforcé",
        text: "Double épaisseur de cuir et quatre pieds laiton : posez-le partout, il ne s'affaisse jamais.",
      },
    ],
    journey: [
      {
        hero: true,
        align: "center",
        eyebrow: "Le quotidien, en mieux",
        title: "Presqu'île",
        text: "Le cabas qui traverse les années sans plier.",
        keyframe: { rotY: 0.35, rotX: 0.04, camZ: 5.4, posY: -0.05 },
      },
      {
        align: "left",
        eyebrow: "La ligne",
        title: "Souple dehors, architecturé dedans",
        text: "Une vachette souple montée sur un fond double épaisseur : il se porte relâché mais ne s'effondre jamais.",
        keyframe: { rotY: 1.4, rotX: 0.1, camZ: 3.8, posX: 0.5 },
      },
      {
        align: "right",
        eyebrow: "Les anses",
        title: "Roulées main autour d'une âme de cuir",
        text: "C'est le point le plus long de sa fabrication — et la raison pour laquelle elles ne scient jamais l'épaule.",
        keyframe: { rotY: 2.8, rotX: 0.45, camZ: 3.0, posY: -0.3 },
      },
      {
        align: "left",
        eyebrow: "L'usage",
        title: "13 pouces, deux livres, un pull",
        text: "Une poche plaquée pour le téléphone, un mousqueton pour les clés. Rien d'autre : un grand volume net.",
        keyframe: { rotY: 4.1, rotX: -0.05, camZ: 3.4, posX: -0.5 },
      },
      {
        align: "center",
        eyebrow: "La promesse",
        title: "Repris, recousu, reteinté à vie",
        text: "Notre atelier entretient chaque Presqu'île, aussi longtemps que vous le portez.",
        keyframe: { rotY: 5.9, rotX: 0.08, camZ: 4.4, posY: 0 },
      },
    ],
  },
  {
    slug: "portefeuille-traboule",
    name: "Portefeuille « Traboule »",
    shortName: "Traboule",
    price: "340 €",
    category: "Petite maroquinerie",
    accentWord: "TRABOULE",
    description:
      "Six cartes, des billets pliés, une poche secrète — dans neuf millimètres d'épaisseur. Le portefeuille qui disparaît dans une poche de veste.",
    details: [
      "Cuir de veau, tranches teintées et lissées à l'agate",
      "6 emplacements cartes + poche billets + poche secrète",
      "Point sellier au fil de lin",
      "11 × 8,5 × 0,9 cm",
    ],
    modelType: "wallet",
    variants: [
      { id: "noir", label: "Noir grainé", hex: "#241f1b" },
      { id: "grenat", label: "Grenat", hex: "#5E1B26" },
      { id: "cognac", label: "Cognac", hex: "#8a5a2e" },
    ],
    hotspots: [
      {
        id: "tranches",
        position: [0.72, 0, 0.12],
        title: "Tranches lissées à l'agate",
        text: "Teintées, poncées, cirées puis lissées à la pierre d'agate. Cinq passes pour un fini miroir.",
      },
      {
        id: "point",
        position: [-0.6, 0.35, 0.12],
        title: "Point sellier",
        text: "Fil de lin ciré, cousu deux aiguilles. Si un point casse, le reste tient.",
      },
      {
        id: "poche",
        position: [0, -0.4, 0.14],
        title: "Poche secrète",
        text: "Glissée entre doublure et dos : un billet plié, une photo, un mot.",
      },
    ],
    journey: [
      {
        hero: true,
        align: "center",
        eyebrow: "L'essentiel",
        title: "Traboule",
        text: "Neuf millimètres d'épaisseur. Tout y est.",
        keyframe: { rotY: -0.3, rotX: 0.35, camZ: 4.6, posY: 0 },
      },
      {
        align: "left",
        eyebrow: "La coupe",
        title: "Un seul veau, huit pièces, zéro superflu",
        text: "Chaque élément est coupé dans la même peau pour vieillir du même pas. L'intérieur n'est pas doublé de toile : c'est du cuir, jusqu'au cœur.",
        keyframe: { rotY: 1.2, rotX: 0.5, camZ: 3.2, posX: 0.45 },
      },
      {
        align: "right",
        eyebrow: "La tranche",
        title: "Lissée à la pierre d'agate, cinq fois",
        text: "C'est à la tranche qu'on reconnaît la main. La nôtre est teintée, cirée et polie jusqu'au fini miroir.",
        keyframe: { rotY: 2.4, rotX: -0.2, camZ: 2.6, posX: -0.45 },
      },
      {
        align: "center",
        eyebrow: "L'usage",
        title: "Il s'ouvre à plat, d'une main",
        text: "Six cartes, billets pliés, poche secrète. Après un mois, il aura pris exactement la forme de votre poche.",
        keyframe: { rotY: 3.8, rotX: 0.3, camZ: 3.8, posY: -0.1 },
      },
    ],
  },
  {
    slug: "ceinture-saone",
    name: "Ceinture « Saône »",
    shortName: "Saône",
    price: "260 €",
    category: "Ceinture",
    accentWord: "SAÔNE",
    description:
      "Une lanière de bride de 3,4 mm, une boucle laiton coulée au sable, cinq crans. La ceinture qu'on achète une fois.",
    details: [
      "Cuir de bride, pleine fleur, 3,4 mm",
      "Boucle laiton massif coulée au sable",
      "Largeur 32 mm — coupée à votre taille en boutique",
      "Tranches teintées et cirées",
    ],
    modelType: "belt",
    variants: [
      { id: "noir", label: "Noir", hex: "#241f1b" },
      { id: "cognac", label: "Cognac", hex: "#8a5a2e" },
      { id: "grenat", label: "Grenat", hex: "#5E1B26" },
    ],
    hotspots: [
      {
        id: "boucle",
        position: [0, 0.15, 0.55],
        title: "Boucle coulée au sable",
        text: "Laiton massif coulé puis poli main. Chaque boucle est légèrement unique — c'est voulu.",
      },
      {
        id: "bride",
        position: [0.7, 0, 0.2],
        title: "Cuir de bride 3,4 mm",
        text: "Le cuir des selliers : dense, nourri à cœur, il ne se détend pas.",
      },
      {
        id: "crans",
        position: [-0.55, -0.25, 0.3],
        title: "Coupée à votre taille",
        text: "En boutique, nous la coupons et posons le cran à votre mesure exacte, devant vous.",
      },
    ],
    journey: [
      {
        hero: true,
        align: "center",
        eyebrow: "Une fois pour toutes",
        title: "Saône",
        text: "La dernière ceinture que vous achèterez.",
        keyframe: { rotY: 0.2, rotX: 0.4, camZ: 5.0, posY: 0 },
      },
      {
        align: "left",
        eyebrow: "La matière",
        title: "Du cuir de bride, comme les selliers",
        text: "3,4 millimètres de pleine fleur nourrie à cœur. Elle ne se détend pas, elle ne craquelle pas : elle fonce et se lustre.",
        keyframe: { rotY: 1.6, rotX: 0.55, camZ: 3.4, posX: 0.45 },
      },
      {
        align: "right",
        eyebrow: "La boucle",
        title: "Coulée au sable, polie à la main",
        text: "Notre fondeur coule chaque boucle à l'unité. Les micro-irrégularités du sable font qu'aucune n'est identique.",
        keyframe: { rotY: 3.0, rotX: -0.15, camZ: 2.7, posX: -0.45 },
      },
      {
        align: "center",
        eyebrow: "En boutique",
        title: "Coupée à votre taille, devant vous",
        text: "Pas de tailles standard : nous coupons la lanière et posons le cran à votre mesure, pendant que vous regardez.",
        keyframe: { rotY: 4.6, rotX: 0.35, camZ: 4.0, posY: -0.1 },
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page d'accueil : parcours de scroll du produit phare               */
/* ------------------------------------------------------------------ */

export const HOME = {
  /** Slug du produit mis en scène dans le hero de l'accueil. */
  featuredSlug: "sac-confluence",
  journey: [
    {
      hero: true,
      align: "center",
      eyebrow: "Maroquinerie d'art — Lyon",
      title: "Atelier Rive",
      text: "Des pièces en cuir façonnées main, douze par mois, dans notre atelier du Vieux Lyon.",
      keyframe: { rotY: -0.5, rotX: 0.06, camZ: 5.4, posY: -0.15 },
    },
    {
      align: "left",
      eyebrow: "Le principe",
      title: "Peu de pièces. Aucun compromis.",
      text: "Quatre modèles, dessinés une fois, perfectionnés depuis 2011. Chaque pièce est coupée, cousue et signée par un seul artisan.",
      keyframe: { rotY: 1.3, rotX: 0.15, camZ: 3.6, posX: 0.5 },
    },
    {
      align: "right",
      eyebrow: "La matière",
      title: "Des cuirs tannés lentement, choisis peau par peau",
      text: "Tannage végétal de neuf mois, tanneries françaises et toscanes. Un cuir qui se patine au lieu de s'user.",
      keyframe: { rotY: 2.7, rotX: -0.08, camZ: 3.1, posX: -0.5 },
    },
    {
      align: "left",
      eyebrow: "Le geste",
      title: "Le point sellier, deux aiguilles, aucun raccourci",
      text: "La couture des selliers d'autrefois : plus lente, indémaillable. C'est elle qui fait qu'un sac se transmet.",
      keyframe: { rotY: 3.9, rotX: 0.5, camZ: 2.7, posY: -0.35 },
    },
    {
      align: "center",
      eyebrow: "La collection",
      title: "Quatre pièces, à voir et à toucher en boutique",
      text: "Faites-les tourner en 3D ici — puis venez sentir le cuir rue des Tanneurs.",
      keyframe: { rotY: 5.5, rotX: 0.1, camZ: 4.4, posY: 0 },
    },
  ] as JourneyStep[],
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAdjacentProducts(slug: string): {
  prev: Product;
  next: Product;
} {
  const i = PRODUCTS.findIndex((p) => p.slug === slug);
  const prev = PRODUCTS[(i - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(i + 1) % PRODUCTS.length];
  return { prev, next };
}
