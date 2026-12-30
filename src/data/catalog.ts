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
  originalPriceInr?: number;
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
  rating: number;
  reviewsCount: number;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'sanganeri',
    name: 'Sanganeri Royals',
    hindiTag: 'सांगानेरी',
    subtitle: 'Ivory Mulmul & Mughal Booti',
    description:
      'Airy pre-washed ivory cotton & silk-cotton stamped with carved Sanganer floral blocks.',
    accentColor: '#C69C4D',
    badgeText: 'Daily Royal Wear',
  },
  {
    id: 'bagru',
    name: 'Bagru Indigo & Teal',
    hindiTag: 'बगरू दाबू',
    subtitle: 'Peacock Dabu & Mineral Dye',
    description:
      'Colour-fast peacock-teal and indigo kurtis crafted with Bagru black-clay dabu resist.',
    accentColor: '#0E4B53',
    badgeText: 'Heirloom Craft',
  },
  {
    id: 'gulabi',
    name: 'Mehfil Gulabi',
    hindiTag: 'महफ़िल गुलाबी',
    subtitle: 'Dusty Rose Chanderi & Gota',
    description:
      'Luminous dusty-rose Chanderi lined in soft mulmul and finished with hand-tacked gota.',
    accentColor: '#E6B0B6',
    badgeText: 'Palace Edit',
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
    originalPriceInr: 4200,
    fabric: '60s Pure Mulmul Cotton (Lined)',
    craftTechnique: 'Teakwood Hand-Block Print',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Warm Ivory & Peacock Teal',
    swatchHex: '#FAF6EE',
    secondarySwatchHex: '#0E4B53',
    image: '/images/kurti-sanganeri-1.jpg',
    badge: 'Bestseller',
    shortNote: 'Breathable ivory mulmul with teal floral booti & antique gota.',
    story:
      'Hand-printed by fifth-generation Sanganer artisans and pre-washed for zero shrinkage. Finished with a soft cotton lining for complete opacity.',
    careNote: 'Gentle cold hand wash separately. Dry in shade.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviewsCount: 64,
  },
  {
    id: 'ik-sang-02',
    slug: 'hawa-mahal-chintz-kurti',
    name: 'Hawa Mahal Chintz Straight Kurti',
    categoryId: 'sanganeri',
    categoryLabel: 'Sanganeri Royals',
    priceInr: 3890,
    fabric: 'Khadi Silk-Cotton Blend',
    craftTechnique: 'Fine Rekha Block Printing',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Sand Ivory & Sage Teal',
    swatchHex: '#F3EBDC',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-sanganeri-2.png'.replace('.png', '.jpg'),
    badge: 'Signature Edit',
    shortNote: 'Crisp straight cut framed with Mughal jaali block borders.',
    story:
      'Tailored for effortless workday and daytime poise with deep side pockets and a 1.5-inch inner seam allowance.',
    careNote: 'Dry clean first wash, then gentle cold hand wash.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviewsCount: 41,
  },
  {
    id: 'ik-sang-03',
    slug: 'amer-courtyard-mulmul-angrakha',
    name: 'Amer Courtyard Mulmul Angrakha',
    categoryId: 'sanganeri',
    categoryLabel: 'Sanganeri Royals',
    priceInr: 4290,
    originalPriceInr: 4990,
    fabric: 'Pure Whisper Mulmul (Voile Lined)',
    craftTechnique: 'Hand-Block & Gota Tassel Dori',
    artisanVillage: 'Amer Road, Jaipur',
    paletteName: 'Cream Ivory & Antique Jari',
    swatchHex: '#F8F2E4',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-sanganeri-3.jpg',
    badge: 'Limited Loom',
    shortNote: 'Wrapped angrakha silhouette with hand-braided gold dori tie.',
    story:
      'Adjustable wrap tie ensures a flattering custom waist fit, lined in breathable cotton voile for all-day comfort.',
    careNote: 'Cold hand wash inside out; steam on low setting.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 5.0,
    reviewsCount: 29,
  },

  // Category 2: Bagru Indigo & Teal (3 Kurtis)
  {
    id: 'ik-bagru-01',
    slug: 'neelam-peacock-dabu-kurti',
    name: 'Neelam Peacock Dabu Kurti',
    categoryId: 'bagru',
    categoryLabel: 'Bagru Indigo & Teal',
    priceInr: 3690,
    originalPriceInr: 4400,
    fabric: 'Combed Bagru Cotton Cambric',
    craftTechnique: 'Black-Clay Dabu & Vat Dye',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Jaipur Peacock Teal & Ivory',
    swatchHex: '#0E4B53',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-bagru-1.jpg',
    badge: 'Royal Icon',
    shortNote: 'Rich peacock-teal mineral dye with crisp ivory resist motifs.',
    story:
      'Sun-cured in Bagru using natural river-clay resist and triple-washed in mineral fixatives so the deep teal stays true.',
    careNote: 'Wash separately in cold water; dry inside-out in shade.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviewsCount: 82,
  },
  {
    id: 'ik-bagru-02',
    slug: 'jharokha-teal-bagh-anarkali',
    name: 'Jharokha Teal Bagh Anarkali',
    categoryId: 'bagru',
    categoryLabel: 'Bagru Indigo & Teal',
    priceInr: 4890,
    fabric: 'Jaipuri Cotton-Silk (Lined)',
    craftTechnique: '16-Kali Block & Zari Hem',
    artisanVillage: 'Bagru & Kaladera, Jaipur',
    paletteName: 'Deep Haveli Teal & Jari Gold',
    swatchHex: '#08232A',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-bagru-2.jpg',
    badge: 'Atelier Reserve',
    shortNote: '16-panel flowing flare finished with antique gold zari border.',
    story:
      'Individually stamped kalidar panels create a continuous drape without bulk, complete with full cotton lining.',
    careNote: 'Recommended dry clean to preserve metallic zari sheen.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviewsCount: 53,
  },
  {
    id: 'ik-bagru-03',
    slug: 'sagar-indigo-ajrakh-yoke-kurti',
    name: 'Sagar Indigo Ajrakh Yoke Kurti',
    categoryId: 'bagru',
    categoryLabel: 'Bagru Indigo & Teal',
    priceInr: 3990,
    fabric: 'Breathable Modal-Cotton Slub',
    craftTechnique: 'Resist Print & Kantha Yoke',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Midnight Indigo & Slate Teal',
    swatchHex: '#12263A',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-bagru-3.jpg',
    shortNote: 'Midnight-indigo canvas with fine hand-running kantha yoke.',
    story:
      'Soft modal-cotton weave drapes cleanly for long workdays and travel, accented with hand-stitched kantha detailing.',
    careNote: 'Gentle cold wash with liquid detergent; dry flat.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.8,
    reviewsCount: 37,
  },

  // Category 3: Mehfil Gulabi (3 Kurtis)
  {
    id: 'ik-gulabi-01',
    slug: 'gulabi-noor-gota-patti-kurti',
    name: 'Gulabi Noor Gota-Patti Kurti',
    categoryId: 'gulabi',
    categoryLabel: 'Mehfil Gulabi',
    priceInr: 4490,
    originalPriceInr: 5200,
    fabric: 'Chanderi Silk (Mulmul Lined)',
    craftTechnique: 'Jaipur Gota Patti & Block Print',
    artisanVillage: 'Johari Bazaar, Jaipur',
    paletteName: 'Dusty Gulabi & Antique Gold',
    swatchHex: '#E6B0B6',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-1.jpg',
    badge: 'Feminine Favorite',
    shortNote: 'Soft rosewater Chanderi kissed with hand-tacked gota leaves.',
    story:
      'Feather-light Chanderi lined completely in soft mulmul so there is zero itch against skin—ideal for lunches and pujas.',
    careNote: 'Dry clean only; store folded in included muslin potli.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 5.0,
    reviewsCount: 71,
  },
  {
    id: 'ik-gulabi-02',
    slug: 'rani-mahal-rose-chanderi-tunic',
    name: 'Rani Mahal Rose Chanderi Tunic',
    categoryId: 'gulabi',
    categoryLabel: 'Mehfil Gulabi',
    priceInr: 4690,
    fabric: 'Tissue Chanderi & Mulmul Lining',
    craftTechnique: 'Rosewood Block & Zari Piping',
    artisanVillage: 'Jaipur Old City',
    paletteName: 'Blush Rose & Warm Ivory',
    swatchHex: '#F0C7CC',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-gulabi-2.jpg',
    badge: 'New Arrival',
    shortNote: 'Blush rose tunic with keyhole neckline & scalloped ivory cuffs.',
    story:
      'Woven with a subtle natural glow that transitions effortlessly from daytime meetings to festive dinners.',
    careNote: 'Dry clean recommended; steam gently from reverse.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.9,
    reviewsCount: 33,
  },
  {
    id: 'ik-gulabi-03',
    slug: 'padmini-blush-zari-kalidar',
    name: 'Padmini Blush Zari Kalidar',
    categoryId: 'gulabi',
    categoryLabel: 'Mehfil Gulabi',
    priceInr: 5190,
    originalPriceInr: 5900,
    fabric: 'Silk-Chanderi (Voile Lined)',
    craftTechnique: 'Hand-Zari Resham Embroidery',
    artisanVillage: 'Jaipur Craft Guild',
    paletteName: 'Heritage Rose & Burnished Gold',
    swatchHex: '#D89BA3',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-3.jpg',
    badge: 'Royal Crown',
    shortNote: 'Regal blush kalidar with fine antique zari yoke embroidery.',
    story:
      'Our heirloom festive edit—hand-embroidered marori zari on breathable rose Chanderi with full cotton-voile lining.',
    careNote: 'Dry clean only; preserve inside complimentary muslin potli.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 5.0,
    reviewsCount: 48,
  },
];

export const HERO_MEDIA = {
  portrait: '/images/hero-maharani.jpg',
  title: 'Ishq Katha',
  hindiTitle: 'इश्क़ कथा',
  tagline: 'Royal Jaipuri Kurtis • Woven for Everyday Grace',
};
