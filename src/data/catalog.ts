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
      'Feather-light ivory cotton and silk-cotton silhouettes stamped with carved teakwood floral blocks on sunlit Sanganer riverbanks.',
    accentColor: '#C69C4D',
    badgeText: 'Daily Royal Wear',
  },
  {
    id: 'bagru',
    name: 'Bagru Indigo & Teal',
    hindiTag: 'बगरू दाबू',
    subtitle: 'Peacock Dabu & Mineral Dye',
    description:
      'Deep peacock-teal and midnight indigo kurtis crafted with Rajasthan’s heirloom black-clay dabu resist and natural pomegranate-rind washes.',
    accentColor: '#0E4B53',
    badgeText: 'Heirloom Craft',
  },
  {
    id: 'gulabi',
    name: 'Mehfil Gulabi',
    hindiTag: 'महफ़िल गुलाबी',
    subtitle: 'Dusty Rose Chanderi & Gota',
    description:
      'Inspired by Jaipur’s sandstone dusk — luminous dusty-rose Chanderi weaves finished with hand-beaten antique gold gota patti.',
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
    fabric: '60-Count Chanderi Mulmul Cotton',
    craftTechnique: '4-Color Teakwood Hand-Block Print',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Warm Ivory & Peacock Teal',
    swatchHex: '#FAF6EE',
    secondarySwatchHex: '#0E4B53',
    image: '/images/kurti-sanganeri-1.jpg',
    badge: 'Bestseller',
    shortNote: 'Breathable palace ivory with delicate teal floral booti & antique gota edging.',
    story:
      'Hand-printed by fifth-generation Chhipa artisans in Sanganer using natural kashish and indigo tints. Designed for effortless royal poise from morning tea to evening darbar.',
    careNote: 'Gentle cold hand wash separately in mild soap. Dry in palace shade.',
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
    fabric: 'Handspun Khadi Silk-Cotton',
    craftTechnique: 'Fine Rekha & Datta Block Printing',
    artisanVillage: 'Sanganer, Jaipur',
    paletteName: 'Sand Ivory & Sage Teal',
    swatchHex: '#F3EBDC',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-sanganeri-2.jpg',
    badge: 'Signature Edit',
    shortNote: 'Architectural Mughal jaali borders framed along crisp straight tailoring.',
    story:
      'Echoing the wind-carved latticework of Hawa Mahal, each motif is aligned by eye using blocks seasoned in mustard oil for seven days.',
    careNote: 'Dry clean first wash, followed by gentle cold hand wash.',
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
    fabric: 'Pure Whisper-Soft Mulmul',
    craftTechnique: 'Hand-Block Floral & Gota Tassel Dori',
    artisanVillage: 'Amer Road Atelier, Jaipur',
    paletteName: 'Cream Ivory & Antique Jari',
    swatchHex: '#F8F2E4',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-sanganeri-3.jpg',
    badge: 'Limited Loom',
    shortNote: 'Wrapped royal angrakha cut with hand-braided gold dori and soft flare.',
    story:
      'Cut in an asymmetric Rajputana court silhouette that flatters every movement, finished with pure cotton-voile lining for all-day grace.',
    careNote: 'Cold hand wash inside out; steam iron on low silk setting.',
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
    craftTechnique: 'Black-Clay Dabu Resist & Vat Dye',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Jaipur Peacock Teal & Ivory',
    swatchHex: '#0E4B53',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-bagru-1.jpg',
    badge: 'Royal Icon',
    shortNote: 'Rich mineral peacock-teal ground illuminated with crisp ivory resist motifs.',
    story:
      'Crafted using Bagru’s centuries-old mud-resist paste of black river clay, gum, and lime. Sun-baked in desert air before multiple natural dye dips.',
    careNote: 'Wash separately in cold water; natural indigo develops softer depth over time.',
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
    fabric: 'Jaipuri Cotton-Silk Blend',
    craftTechnique: '16-Kali Hand-Block & Zari Hem',
    artisanVillage: 'Bagru & Kaladera, Jaipur',
    paletteName: 'Deep Haveli Teal & Jari Gold',
    swatchHex: '#08232A',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-bagru-2.jpg',
    badge: 'Atelier Reserve',
    shortNote: '16-panel flowing royal flare catching palace breezes with antique zari.',
    story:
      'Each kalidar panel is individually stamped so floral vines flow seamlessly from collarbone to ankle without breaking rhythm.',
    careNote: 'Recommended dry clean to preserve metallic zari border sheen.',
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
    craftTechnique: 'Double-Sided Resist & Kantha Yoke',
    artisanVillage: 'Bagru, Rajasthan',
    paletteName: 'Midnight Indigo & Slate Teal',
    swatchHex: '#12263A',
    secondarySwatchHex: '#166872',
    image: '/images/kurti-bagru-3.jpg',
    shortNote: 'Deep midnight-indigo canvas accented with fine hand-running kantha stitches.',
    story:
      'Marries geometric desert symmetry with subtle hand-embroidered yoke detailing for elevated everyday elegance.',
    careNote: 'Gentle cold wash with liquid detergent; dry flat in shade.',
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
    fabric: 'Pure Maheshwari-Chanderi Silk',
    craftTechnique: 'Jaipur Gota Patti & Subtle Block Print',
    artisanVillage: 'Johari Bazaar Atelier, Jaipur',
    paletteName: 'Dusty Gulabi & Antique Gold',
    swatchHex: '#E6B0B6',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-1.jpg',
    badge: 'Feminine Favorite',
    shortNote: 'Luminous rosewater-pink Chanderi kissed with delicate hand-tacked gota leaves.',
    story:
      'Inspired by the sunset blush over Jaipur’s Pink City walls. Light enough for afternoon luncheons, regal enough for intimate mehfils.',
    careNote: 'Dry clean only; store folded in unbleached muslin wrap.',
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
    fabric: 'Tissue-Weave Chanderi & Mulmul Lining',
    craftTechnique: 'Rosewood Block Print & Zari Piping',
    artisanVillage: 'Jaipur Old City',
    paletteName: 'Blush Rose & Warm Ivory',
    swatchHex: '#F0C7CC',
    secondarySwatchHex: '#FAF6EE',
    image: '/images/kurti-gulabi-2.jpg',
    badge: 'New Arrival',
    shortNote: 'Soft-draping blush tunic with keyhole neckline and scalloped ivory cuff.',
    story:
      'Woven with a whisper-fine sheen that catches candlelight gently without feeling heavy, lined in breathable organic mulmul.',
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
    fabric: 'Silk-Chanderi with Cotton Voile Lining',
    craftTechnique: 'Hand-Zari Resham & Heritage Motifs',
    artisanVillage: 'Jaipur Royal Craft Guild',
    paletteName: 'Heritage Rose & Burnished Gold',
    swatchHex: '#D89BA3',
    secondarySwatchHex: '#C69C4D',
    image: '/images/kurti-gulabi-3.jpg',
    badge: 'Royal Crown',
    shortNote: 'Regal floor-grazing blush kalidar adorned with heirloom marori zari.',
    story:
      'Our crown jewel of the Mehfil Gulabi edit — forty-two hours of handwork translate Rajputana fresco motifs onto fluid rose Chanderi.',
    careNote: 'Dry clean only; preserve inside complimentary Ishq Katha potli.',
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
