export type ProductCategory = 'bars' | 'supplements';

export interface MacroStat {
  label: string;
  value: string;
  tone?: 'default' | 'primary' | 'secondary';
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  badgeText: string;
  badgeVariant: 'primary' | 'secondary';
  price: number;
  imageUrl: string;
  imageAlt: string;
  description: string;
  servingSize: string;
  macros: MacroStat[];
  ingredientsSummary: string;
  packSummary: string;
  accentColor: string;
}

export interface MissionMetric {
  value: string;
  label: string;
  tone: 'primary' | 'secondary' | 'default';
}

export interface MissionPillar {
  number: string;
  title: string;
  description: string;
  kicker: string;
  numberTone: 'secondary' | 'primary';
}

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrDXftRIGbptHfOsvN-B2cfH0rCIj0BSQ4l416cwD1r3Qp2_N1FvUAPB8JpYT-auvLV2U5u9io7oj_ANfyYIFSurvL0FmxP9N410JwKx4bCoYLf_i0VHpwlVVGKaFLcuHSqqiDWpZnfVZXXTnOnmVtsXr-Mgo7pkWe0Q0pRGHZnbTTdaj6FowlYuW0RS4H-_GbtdJfGvWiqFndsbwJ6IFacmS7SDUOhDx3PDsBMy-B4gh4z8AjwPEBU1CfecpauO',
  alt: 'ProteinX crimson cherry and mint protein bars stacked beside a matte-white supplement tub',
};

export const MISSION_METRICS: MissionMetric[] = [
  { value: '0g', label: 'Added sugar', tone: 'primary' },
  { value: '100%', label: 'Real inclusions', tone: 'secondary' },
  { value: '42%', label: 'Lower carbon', tone: 'default' },
];

export const MISSION_PILLARS: MissionPillar[] = [
  {
    number: '01',
    title: 'Bakery First',
    description:
      'Every bar is cold-whipped with freeze-dried Morello cherries, ceremonial Uji matcha, and real dark cacao nibs.',
    kicker: 'NO ARTIFICIAL AFTERTASTE',
    numberTone: 'secondary',
  },
  {
    number: '02',
    title: 'Open Lab',
    description:
      'We publish third-party heavy metal & amino-acid lab tests on every batch—fuel for late-night study sprints and morning runs alike.',
    kicker: 'BATCH-VERIFIED CLEAN',
    numberTone: 'primary',
  },
  {
    number: '03',
    title: 'Refill Culture',
    description:
      'Compostable bar wrappers and infinitely recyclable aluminum supplement tubs keep single-use plastic out of your gym bag.',
    kicker: 'PLANET-POSITIVE',
    numberTone: 'secondary',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'cherry-bomb-crunch',
    name: 'Cherry Bomb Crunch',
    category: 'bars',
    badgeText: '22G PROTEIN',
    badgeVariant: 'primary',
    price: 36,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBj4CaFO2h1daXYIdEcoAOg6nAD4o1Fk4_fXYpYIJWZJ0uSNTI4WJojtNj5iSH5ZpiSJM5wKk1bH4Zz2VZWXTzeA-yOCsDh7ucRiOGz5eulu7zu6OXyZKCCpMsomPburi8xMty5M5MUclFFqzdsp6n0n7ALydiemWIZKKsrAvVjs_qguqdSHtSp8bIehw823U1xNtSnkIK1pEVCdVzWYyCReGYAG67awxofeS9yGB6ao4ODINjyxYca',
    imageAlt:
      'Cherry Bomb Crunch protein bar broken in half with dark chocolate and freeze-dried cherries',
    description: 'Tart Morello cherry + dark cacao nibs in a whipped fudge core.',
    servingSize: '1 BAR (55G)',
    macros: [
      { label: 'Calories', value: '190', tone: 'default' },
      { label: 'Protein', value: '22g', tone: 'primary' },
      { label: 'Net Carbs', value: '6g', tone: 'default' },
      { label: 'Sugar', value: '1g', tone: 'secondary' },
    ],
    ingredientsSummary: 'Grass-fed whey + pea isolate, Morello cherries, 72% cacao.',
    packSummary: '12 bars per box',
    accentColor: '#95002A',
  },
  {
    id: 'matcha-yuzu-crisp',
    name: 'Matcha Yuzu Crisp',
    category: 'bars',
    badgeText: '20G PLANT',
    badgeVariant: 'secondary',
    price: 38,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC5aJD6MActNnuCd2NmMBtB34FHAFll8TjMFJajF5q08DqyMDaVbxJI35uCjGbZrQY-gzbLs0E7al5_lx29Uo7DLOdri8nb4MsqntrkBQlseXkaRoeSQS-acnqpxkFgHhZ_onT3TisglGsPKy4rVHlyl9EI88Xk4khQuPBQlLoDPY0JgT05y2cHzhCetXSOjJKH7THgHqw2Mv5wgLRagHLpPC9v7-MTWAM2EVy68MbfB27DMYFAFKK66w',
    imageAlt: 'Matcha Yuzu Crisp protein bar with white chocolate drizzle and rice puffs',
    description: 'Ceremonial Uji matcha, yuzu zest, and toasted quinoa crisps.',
    servingSize: '1 BAR (54G)',
    macros: [
      { label: 'Calories', value: '185', tone: 'default' },
      { label: 'Protein', value: '20g', tone: 'secondary' },
      { label: 'Net Carbs', value: '7g', tone: 'default' },
      { label: 'Sugar', value: '1g', tone: 'secondary' },
    ],
    ingredientsSummary: '100% vegan fava + pumpkin seed protein, Uji matcha, yuzu oil.',
    packSummary: '12 bars per box',
    accentColor: '#006C49',
  },
  {
    id: 'salted-pretzel-fudge',
    name: 'Salted Pretzel Fudge',
    category: 'bars',
    badgeText: '24G PROTEIN',
    badgeVariant: 'primary',
    price: 36,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAcEBQV8CHL1Em0Z_4--3pKLkuPnOGJIrwmn6QFJt3kwyGGOkLZsyOgqRL6PinA4lv3NJRrh4oGoY93P3uSHl2mUxVGwgb-R9wSq2itjfwW199XBHBzO5VW4yl2XHy76nc4w6k-wTQTCDmLHCgLFlQysaLutCjZARUAgg8_R7XwQ58wD5O7rSwQZLeHPuiAB8gs26wXuipfjQhBeUflANsnGSQ3_A7mvcL6lRBaT-AqWhx2oDC_9v1qF46uqQ',
    imageAlt:
      'Salted Pretzel Fudge protein bar topped with crushed pretzel pieces and sea salt',
    description: 'Gooey caramel-fudge layer crowned with Maldon sea salt & pretzel crunch.',
    servingSize: '1 BAR (58G)',
    macros: [
      { label: 'Calories', value: '210', tone: 'default' },
      { label: 'Protein', value: '24g', tone: 'primary' },
      { label: 'Net Carbs', value: '5g', tone: 'default' },
      { label: 'Sugar', value: '0g', tone: 'secondary' },
    ],
    ingredientsSummary: 'Milk protein isolate, chicory root fiber, roasted pretzel bits.',
    packSummary: '12 bars per box',
    accentColor: '#95002A',
  },
  {
    id: 'velvet-vanilla-bean',
    name: 'Velvet Vanilla Bean',
    category: 'supplements',
    badgeText: '25G WHEY+',
    badgeVariant: 'primary',
    price: 54,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMLBNVYF2gzosmvWNDQruOwkdUr3FTXE_ipVq73tEtA_JXypCiTZVmcVQw4LnQLSYeaKXX0affSq-qB0dAhnyMUBUXhnVKFqeUCDQnfgozh3Ax0Gd8eM5YmcVjt04Bxv-l6TbrwCTOCTdrEXJBkV5TT6G2B-xGlD1LnhvC_gLpTf2pCvk1IdQQH-E79E4QRhozPGfNHw7niKqSed2mu6bbYdQxdfjwkYNjknV3hjH5t_wNzZnPcDRcVIw',
    imageAlt: 'Velvet Vanilla Bean Whey+ matte-white protein tub with vanilla bean pods',
    description: 'Cold-filtered grass-fed whey isolate infused with Madagascar vanilla.',
    servingSize: '1 SCOOP (31G)',
    macros: [
      { label: 'Calories', value: '115', tone: 'default' },
      { label: 'Protein', value: '25g', tone: 'primary' },
      { label: 'BCAAs', value: '5.8g', tone: 'default' },
      { label: 'Sugar', value: '0g', tone: 'secondary' },
    ],
    ingredientsSummary: 'Instant-mix whey isolate + digestive enzymes for zero bloat.',
    packSummary: '30 servings per tub',
    accentColor: '#95002A',
  },
  {
    id: 'iced-matcha-oat',
    name: 'Iced Matcha Oat',
    category: 'supplements',
    badgeText: '24G PLANT',
    badgeVariant: 'secondary',
    price: 52,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCwHmh6j2DSf_ScM0v1xemlhFdXEmsEaNo1f2-dgCxdE0zH1WD-w-fQMphEo-d3szU-o461qeum7s-pJq5MRbILcQyjRfwRWRjPJ3eknk6PMYzzSTD8hibr6MLJ_9VgXpe96BrbXLpiUZ9jD5NXeRpp9O6UmjEzqnA_apzyZQCZpHSCjbOmesLjoMGO1AbEebb_SopJUdp8z4zAnn_FNNx4rG8iwnYlkh18j-DWC2O5vSlSBjoC46BkGUnmHw',
    imageAlt:
      'Iced Matcha Oat Isolate mint-green protein tub with a scoop of vibrant matcha powder',
    description: 'Creamy oat-milk plant protein with L-theanine for calm focus.',
    servingSize: '1 SCOOP (33G)',
    macros: [
      { label: 'Calories', value: '125', tone: 'default' },
      { label: 'Protein', value: '24g', tone: 'secondary' },
      { label: 'Caffeine', value: '45mg', tone: 'default' },
      { label: 'Sugar', value: '0g', tone: 'secondary' },
    ],
    ingredientsSummary: 'Organic pea + sprouted oat protein, shade-grown Uji matcha.',
    packSummary: '30 servings per tub',
    accentColor: '#006C49',
  },
  {
    id: 'midnight-cherry-clear',
    name: 'Midnight Cherry Clear',
    category: 'supplements',
    badgeText: '22G CLEAR',
    badgeVariant: 'primary',
    price: 49,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBiVktzt5UyQdft3B9y65NHmigkB2-5ENUq9obJR1lN6sdgCrGXsLJc7MnLsWPbZ_gZqHHcSqY2PxlQa9GVQr1PYB1P3cm-sBHoybzSvTXMlrGYa155W3SzHbutN7iSNMHyED5DftpZNzpRz77tOhru2j9_MKVU4bXJ5idM9C4jw47wZDQI62u1tA6SV8D6EYW-0nELXDsVeKKqZ6iaVmO1W1cLDiI4TN5CHMz4K-gByOWcMZ_Dvy_FEsI',
    imageAlt: 'Midnight Cherry Clear Protein tub beside a chilled ruby-red protein drink',
    description: 'Juicy, sparkling-ready clear protein that drinks like tart cherry soda.',
    servingSize: '1 SCOOP (27G)',
    macros: [
      { label: 'Calories', value: '90', tone: 'default' },
      { label: 'Protein', value: '22g', tone: 'primary' },
      { label: 'Electrolytes', value: '320mg', tone: 'default' },
      { label: 'Sugar', value: '0g', tone: 'secondary' },
    ],
    ingredientsSummary: 'Hydrolyzed clear whey isolate, tart cherry extract, pink sea salt.',
    packSummary: '30 servings per tub',
    accentColor: '#95002A',
  },
];
