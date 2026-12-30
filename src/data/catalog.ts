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

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'sanganeri',
    name: 'Sanganeri Royals',
    hindiTag: 'सांगानेरी',
    subtitle: 'Ivory Mulmul & Mughal Booti',
    description:
      'Airy pre-washed ivory cotton & silk-cotton stamped with hand-carved Sanganer floral blocks.',
    accentColor: '#C69C4D',
    badgeText: 'Signature House Edit',
  },
  {
    id: 'bagru',
    name: 'Bagru Indigo & Teal',
    hindiTag: 'बगरू दाबू',
    subtitle: 'Peacock Dabu & Mineral Dye',
    description:
      'Heirloom peacock-teal and indigo kurtis crafted with Bagru black-clay dabu resist.',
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
    badgeText: 'Palace Atelier',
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
    craftTechnique: '4-Block Teakwood Hand Print',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Warm Ivory & Peacock Teal',
    swatchHex: '#FAF6EE',
    secondarySwatchHex: '#0E4B53',
    image: '/images/kurti-sanganeri-1.jpg',
    badge: 'House Icon',
    shortNote: '60s pure mulmul stamped with 4-block teal booti & antique gota.',
    story:
      'Stamped across 24 artisan hours by fifth-generation Sanganer printers and pre-washed for zero shrinkage. Fully lined in breathable cotton voile.',
    careNote: 'Gentle cold hand wash separately. Dry in shade.',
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
    fabric: 'Handspun Khadi Silk-Cotton',
    craftTechnique: 'Fine Rekha Block Printing',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Sand Ivory & Sage Teal',
    swatchHex: '#F3EBDC',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-sanganeri-2.jpg',
    badge: 'Atelier Archive',
    shortNote: 'Handspun khadi silk-cotton with architectural Mughal jaali borders.',
    story:
      'Tailored with clean French seams, concealed pockets, and a 1.5-inch inner seam allowance for effortless longevity.',
    careNote: 'Dry clean first wash, then gentle cold hand wash.',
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
    fabric: 'Pure Whisper Mulmul (Lined)',
    craftTechnique: 'Hand-Block & Braided Jari Dori',
    artisanVillage: 'Amer Road Atelier, Jaipur',
    paletteName: 'Cream Ivory & Antique Jari',
    swatchHex: '#F8F2E4',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-sanganeri-3.jpg',
    badge: 'Limited Loom',
    shortNote: 'Wrapped court angrakha finished with hand-braided antique gold dori.',
    story:
      'Cut in a fluid Rajputana court silhouette with adjustable wrap tie and full cotton-voile lining.',
    careNote: 'Cold hand wash inside out; steam on low setting.',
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
    fabric: 'Combed Bagru Cotton Cambric',
    craftTechnique: 'Black-Clay Dabu & Vat Dye',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Jaipur Peacock Teal & Ivory',
    swatchHex: '#0E4B53',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-bagru-1.jpg',
    badge: 'Royal Icon',
    shortNote: 'Mineral peacock-teal vat dye with crisp ivory clay-resist motifs.',
    story:
      'Hand-resist printed using Bagru river clay and sun-cured across three natural dye immersions for enduring richness.',
    careNote: 'Wash separately in cold water; dry inside-out in shade.',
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
    fabric: 'Jaipuri Cotton-Silk (Lined)',
    craftTechnique: '16-Kali Block & Zari Hem',
    artisanVillage: 'Bagru & Kaladera, Jaipur',
    paletteName: 'Deep Haveli Teal & Jari Gold',
    swatchHex: '#08232A',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-bagru-2.jpg',
    badge: 'Atelier Reserve',
    shortNote: '16-panel hand-blocked kalidar flare edged in burnished zari.',
    story:
      'Each of the sixteen panels is individually aligned by hand so floral vines flow unbroken from shoulder to hem.',
    careNote: 'Dry clean recommended to preserve metallic zari border.',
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
    fabric: 'Breathable Modal-Cotton Slub',
    craftTechnique: 'Resist Print & Kantha Yoke',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Midnight Indigo & Slate Teal',
    swatchHex: '#12263A',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-bagru-3.jpg',
    shortNote: 'Midnight-indigo resist weave accented with hand-stitched kantha.',
    story:
      'Supple modal-cotton drape engineered for effortless elegance through travel and studio days.',
    careNote: 'Gentle cold wash with liquid detergent; dry flat.',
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
    craftTechnique: 'Hand-Tacked Gota & Block Print',
    artisanVillage: 'Johari Bazaar, Jaipur',
    paletteName: 'Dusty Gulabi & Antique Gold',
    swatchHex: '#E6B0B6',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-1.jpg',
    badge: 'House Favorite',
    shortNote: 'Rosewater Chanderi adorned with delicate hand-tacked gota patti.',
    story:
      'Luminous Chanderi lined completely in unbleached organic mulmul for feather-light comfort without skin irritation.',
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
    fabric: 'Tissue Chanderi & Mulmul Lining',
    craftTechnique: 'Rosewood Block & Zari Piping',
    artisanVillage: 'Jaipur Old City',
    paletteName: 'Blush Rose & Warm Ivory',
    swatchHex: '#F0C7CC',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-gulabi-2.jpg',
    badge: 'Palace Edit',
    shortNote: 'Blush Chanderi tunic with keyhole collar & scalloped ivory cuffs.',
    story:
      'Woven with a quiet candlelight sheen that elevates effortless daytime attire into evening grace.',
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
    craftTechnique: 'Hand-Zari Marori Embroidery',
    artisanVillage: 'Jaipur Royal Craft Guild',
    paletteName: 'Heritage Rose & Burnished Gold',
    swatchHex: '#D89BA3',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-3.jpg',
    badge: 'Crown Archive',
    shortNote: 'Heirloom blush kalidar featuring 42 hours of marori zari work.',
    story:
      'Our crown silhouette of the Mehfil Gulabi collection—hand-embroidered zari motifs finished with French seams.',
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
