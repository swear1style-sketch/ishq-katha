export type CategoryId = 'sanganeri' | 'bagru' | 'gulabi';

export type KurtiSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  hindiTag: string;
  subtitle: string;
  description: string;
  accentColor: string;
  badgeText: string;
}

export interface KurtiProduct {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  priceInr: number;
  artisanHours: number;
  editionLabel: string;
  fabric: string;
  washTag: 'Easy Home Wash' | 'Dry Clean Only';
  hasPockets: boolean;
  kurtiLengthInches: number;
  craftTechnique: string;
  artisanVillage: string;
  paletteName: string;
  swatchHex: string;
  secondarySwatchHex: string;
  image: string;
  badge?: string;
  shortNote: string;
  story: string;
  careNote: string;
  sizes: KurtiSize[];
}

export const SIZE_CHART_INCHES: {
  size: KurtiSize;
  bust: string;
  waist: string;
  hip: string;
  length: string;
}[] = [
  { size: 'XS', bust: '34"', waist: '28"', hip: '37"', length: '44"' },
  { size: 'S', bust: '36"', waist: '30"', hip: '39"', length: '44.5"' },
  { size: 'M', bust: '38"', waist: '32"', hip: '41"', length: '45"' },
  { size: 'L', bust: '40"', waist: '34"', hip: '43"', length: '45.5"' },
  { size: 'XL', bust: '42"', waist: '36"', hip: '45"', length: '46"' },
  { size: 'XXL', bust: '44"', waist: '38"', hip: '47"', length: '46"' },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'sanganeri',
    name: 'Sanganeri Royals',
    hindiTag: 'सांगानेरी',
    subtitle: 'Ivory Mulmul & Mughal Booti',
    description:
      'Airy pre-washed ivory cotton & silk-cotton stamped with hand-carved Sanganer floral blocks.',
    accentColor: '#C69C4D',
    badgeText: 'Daily Office & Campus',
  },
  {
    id: 'bagru',
    name: 'Bagru Indigo & Teal',
    hindiTag: 'बगरू दाबू',
    subtitle: 'Peacock Dabu & Mineral Dye',
    description:
      'Colour-fast peacock-teal and indigo kurtis crafted with Bagru black-clay dabu resist.',
    accentColor: '#0E4B53',
    badgeText: 'Heritage Reserve',
  },
  {
    id: 'gulabi',
    name: 'Mehfil Gulabi',
    hindiTag: 'महफ़िल गुलाबी',
    subtitle: 'Dusty Rose Chanderi & Gota',
    description:
      'Luminous dusty-rose Chanderi lined in soft mulmul and finished with hand-tacked gota.',
    accentColor: '#E6B0B6',
    badgeText: 'Festive & Farewell',
  },
];

export const KURTI_CATALOG: KurtiProduct[] = [
  // Category 1: Sanganeri Royals (3 Kurtis)
  {
    id: 'ik-sang-01',
    slug: 'maharani-ivory-booti-kurti',
    name: 'Maharani Ivory Booti Kurti',
    categoryId: 'sanganeri',
    categoryLabel: 'Sanganeri Royals',
    priceInr: 3490,
    artisanHours: 24,
    editionLabel: 'Edition of 45',
    fabric: '60s Pure Mulmul (Voile Lined)',
    washTag: 'Easy Home Wash',
    hasPockets: true,
    kurtiLengthInches: 45,
    craftTechnique: '4-Block Teakwood Hand Print',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Warm Ivory & Peacock Teal',
    swatchHex: '#FAF6EE',
    secondarySwatchHex: '#0E4B53',
    image: '/images/kurti-sanganeri-1.jpg',
    badge: 'House Icon',
    shortNote: 'Breathable cotton-lined mulmul with 2 deep side pockets.',
    story:
      'Stamped across 24 artisan hours by fifth-generation Sanganer printers and pre-washed for zero shrinkage. Fully lined in breathable cotton voile with two deep phone-friendly pockets.',
    careNote: 'Easy cold home hand-wash separately in mild soap. Dry in shade.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'ik-sang-02',
    slug: 'hawa-mahal-chintz-kurti',
    name: 'Hawa Mahal Chintz Straight Kurti',
    categoryId: 'sanganeri',
    categoryLabel: 'Sanganeri Royals',
    priceInr: 3890,
    artisanHours: 28,
    editionLabel: 'Edition of 35',
    fabric: 'Handspun Khadi Silk-Cotton (Opaque)',
    washTag: 'Easy Home Wash',
    hasPockets: true,
    kurtiLengthInches: 45,
    craftTechnique: 'Fine Rekha Block Printing',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Sand Ivory & Sage Teal',
    swatchHex: '#F3EBDC',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-sanganeri-2.jpg',
    badge: 'Office Favorite',
    shortNote: 'Crisp khadi silk-cotton with Mughal borders & side pockets.',
    story:
      'Tailored with clean French seams, two concealed side pockets for phone/metro cards, and a 1.5-inch inner seam allowance.',
    careNote: 'Gentle cold home wash or mild cycle. Steam lightly while damp.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'ik-sang-03',
    slug: 'amer-courtyard-mulmul-angrakha',
    name: 'Amer Courtyard Mulmul Angrakha',
    categoryId: 'sanganeri',
    categoryLabel: 'Sanganeri Royals',
    priceInr: 4290,
    artisanHours: 32,
    editionLabel: 'Edition of 30',
    fabric: 'Pure Whisper Mulmul (Voile Lined)',
    washTag: 'Easy Home Wash',
    hasPockets: true,
    kurtiLengthInches: 46,
    craftTechnique: 'Hand-Block & Braided Jari Dori',
    artisanVillage: 'Amer Road Atelier, Jaipur',
    paletteName: 'Cream Ivory & Antique Jari',
    swatchHex: '#F8F2E4',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-sanganeri-3.jpg',
    badge: 'Limited Loom',
    shortNote: 'Wrapped angrakha with adjustable waist tie & cotton lining.',
    story:
      'Cut in a fluid Rajputana court silhouette with adjustable wrap tie, side pocket, and full cotton-voile lining.',
    careNote: 'Cold home hand-wash inside out; dry in shade.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },

  // Category 2: Bagru Indigo & Teal (3 Kurtis)
  {
    id: 'ik-bagru-01',
    slug: 'neelam-peacock-dabu-kurti',
    name: 'Neelam Peacock Dabu Kurti',
    categoryId: 'bagru',
    categoryLabel: 'Bagru Indigo & Teal',
    priceInr: 3690,
    artisanHours: 30,
    editionLabel: 'Edition of 40',
    fabric: 'Bagru Cotton Cambric (Opaque, No Slip Needed)',
    washTag: 'Easy Home Wash',
    hasPockets: true,
    kurtiLengthInches: 45,
    craftTechnique: 'Black-Clay Dabu & Vat Dye',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Jaipur Peacock Teal & Ivory',
    swatchHex: '#0E4B53',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-bagru-1.jpg',
    badge: 'Daily Icon',
    shortNote: 'Opaque Bagru cambric in peacock teal with 2 deep pockets.',
    story:
      'Hand-resist printed using Bagru river clay and colour-fixed across three natural dye washes—zero slip required and effortless for daily commute.',
    careNote: 'Easy cold home wash separately; dry inside-out in shade.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'ik-bagru-02',
    slug: 'jharokha-teal-bagh-anarkali',
    name: 'Jharokha Teal Bagh Anarkali',
    categoryId: 'bagru',
    categoryLabel: 'Bagru Indigo & Teal',
    priceInr: 4890,
    artisanHours: 40,
    editionLabel: 'Edition of 25',
    fabric: 'Jaipuri Cotton-Silk (Voile Lined)',
    washTag: 'Dry Clean Only',
    hasPockets: true,
    kurtiLengthInches: 47,
    craftTechnique: '16-Kali Block & Zari Hem',
    artisanVillage: 'Bagru & Kaladera, Jaipur',
    paletteName: 'Deep Haveli Teal & Jari Gold',
    swatchHex: '#08232A',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-bagru-2.jpg',
    badge: 'Atelier Reserve',
    shortNote: '16-panel flowing flare with cotton lining & hidden pockets.',
    story:
      'Individually aligned kalidar panels create a weightless flare, complete with full cotton lining and deep side pockets.',
    careNote: 'Dry clean recommended to preserve burnished zari border.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'ik-bagru-03',
    slug: 'sagar-indigo-ajrakh-yoke-kurti',
    name: 'Sagar Indigo Ajrakh Yoke Kurti',
    categoryId: 'bagru',
    categoryLabel: 'Bagru Indigo & Teal',
    priceInr: 3990,
    artisanHours: 26,
    editionLabel: 'Edition of 35',
    fabric: 'Modal-Cotton Slub (Opaque)',
    washTag: 'Easy Home Wash',
    hasPockets: true,
    kurtiLengthInches: 44,
    craftTechnique: 'Resist Print & Kantha Yoke',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Midnight Indigo & Slate Teal',
    swatchHex: '#12263A',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-bagru-3.jpg',
    shortNote: 'Wrinkle-easy modal-cotton with kantha yoke & pockets.',
    story:
      'Supple, travel-friendly modal-cotton drape engineered for long campus and office hours.',
    careNote: 'Gentle cold home wash with liquid detergent; dry flat.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },

  // Category 3: Mehfil Gulabi (3 Kurtis)
  {
    id: 'ik-gulabi-01',
    slug: 'gulabi-noor-gota-patti-kurti',
    name: 'Gulabi Noor Gota-Patti Kurti',
    categoryId: 'gulabi',
    categoryLabel: 'Mehfil Gulabi',
    priceInr: 4490,
    artisanHours: 36,
    editionLabel: 'Edition of 30',
    fabric: 'Chanderi Silk (Mulmul Lined)',
    washTag: 'Dry Clean Only',
    hasPockets: false,
    kurtiLengthInches: 45,
    craftTechnique: 'Hand-Tacked Gota & Block Print',
    artisanVillage: 'Johari Bazaar, Jaipur',
    paletteName: 'Dusty Gulabi & Antique Gold',
    swatchHex: '#E6B0B6',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-1.jpg',
    badge: 'Festive Favorite',
    shortNote: 'Rosewater Chanderi fully lined in soft mulmul with gota.',
    story:
      'Luminous Chanderi lined completely in unbleached organic mulmul so there is zero itch—perfect for campus fests, pujas, and celebrations.',
    careNote: 'Dry clean only; store folded in included muslin potli.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'ik-gulabi-02',
    slug: 'rani-mahal-rose-chanderi-tunic',
    name: 'Rani Mahal Rose Chanderi Tunic',
    categoryId: 'gulabi',
    categoryLabel: 'Mehfil Gulabi',
    priceInr: 4690,
    artisanHours: 34,
    editionLabel: 'Edition of 30',
    fabric: 'Tissue Chanderi (Mulmul Lined)',
    washTag: 'Dry Clean Only',
    hasPockets: true,
    kurtiLengthInches: 44,
    craftTechnique: 'Rosewood Block & Zari Piping',
    artisanVillage: 'Jaipur Old City',
    paletteName: 'Blush Rose & Warm Ivory',
    swatchHex: '#F0C7CC',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-gulabi-2.jpg',
    badge: 'Palace Edit',
    shortNote: 'Blush Chanderi tunic with scalloped cuffs & side pockets.',
    story:
      'Subtle glow transitions cleanly from presentation mornings to evening dinners, lined in soft organic mulmul.',
    careNote: 'Dry clean recommended; steam gently from reverse.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'ik-gulabi-03',
    slug: 'padmini-blush-zari-kalidar',
    name: 'Padmini Blush Zari Kalidar',
    categoryId: 'gulabi',
    categoryLabel: 'Mehfil Gulabi',
    priceInr: 5190,
    artisanHours: 42,
    editionLabel: 'Edition of 20',
    fabric: 'Silk-Chanderi (Voile Lined)',
    washTag: 'Dry Clean Only',
    hasPockets: false,
    kurtiLengthInches: 47,
    craftTechnique: 'Hand-Zari Marori Embroidery',
    artisanVillage: 'Jaipur Royal Craft Guild',
    paletteName: 'Heritage Rose & Burnished Gold',
    swatchHex: '#D89BA3',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-3.jpg',
    badge: 'Crown Archive',
    shortNote: 'Heirloom blush kalidar with 42 hrs of hand marori zari.',
    story:
      'Our crown silhouette of Mehfil Gulabi—hand-embroidered zari motifs finished with French seams and soft voile lining.',
    careNote: 'Dry clean only; preserve inside complimentary muslin potli.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

export const HERO_MEDIA = {
  portrait: '/images/hero-maharani.jpg',
  title: 'Ishq Katha',
  hindiTitle: 'इश्क़ कथा',
  tagline: 'Royal Jaipuri Kurtis • Woven for Everyday Grace',
};
