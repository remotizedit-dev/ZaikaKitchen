export type DietaryCode = 'v' | 've' | 'gf';

export interface MenuItem {
  id: string;
  name: string;
  price?: string;
  description?: string;
  dietary?: DietaryCode[];
  spiceLevel?: 1 | 2 | 3 | 4;
  note?: string;
  subgroup?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  items: MenuItem[];
}

export interface ProteinPricingTier {
  label: string;
  dietary?: DietaryCode[];
  price: string;
}

export const RESTAURANT_INFO = {
  name: 'Zaika Indian Kitchen',
  shortName: 'Zaika',
  phone: '020 8014 3674',
  phoneHref: 'tel:02080143674',
  address: '4 Bush Hill Parade, Church Street, London, N9 9JS',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=4+Bush+Hill+Parade+Church+Street+London+N9+9JS',
  hours: [
    { days: 'Sunday to Thursday', time: '5.00pm – 10.00pm' },
    { days: 'Friday to Saturday', time: '5.00pm – 10.30pm' },
  ],
  delivery: 'Free delivery within a 3 mile radius with a minimum order of £20',
  serviceMode: 'Collection & Home Delivery',
  onlineOffer: '30% Off on Online Orders Over £25',
  allergyNotice:
    'Some of our dishes contain nuts or dairy products. Please inform us of any allergies when ordering.',
  assets: {
    logo: '/assets/aistudio/removed_logo_background__64d9db2c.png',
    menuPdf: '/assets/aistudio/JID2159_-_Zaika_-_A4_Folded_to_DL_V5_Final_afc52cc6.pdf',
    oldFavouritesImage: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_3.51.17_PM_0b2671ac.jpeg',
  },
} as const;

export const ZAIKA_SPECIALITY_PRICING: ProteinPricingTier[] = [
  { label: 'Vegetarian', price: '£8.95' },
  { label: 'Paneer (v) / Tofu (ve)', price: '£9.95' },
  { label: 'Chicken / Lamb', price: '£11.25' },
  { label: 'Jumbo King Prawns', price: '£15.95' },
];

export const OLD_FAVOURITES_PRICING: ProteinPricingTier[] = [
  { label: 'Chicken or Lamb', price: '£11.25' },
  { label: 'Tofu or Paneer', price: '£9.95' },
  { label: 'Vegetarian', price: '£8.95' },
  { label: 'Jumbo King Prawn', price: '£15.95' },
];

export const TIFFIN_DETAILS = {
  title: 'Tiffin with Rice & Naan',
  availability: 'Tiffin only available Monday – Thursday, 5pm – 8pm',
  sauces: ['Butter', 'Masala', 'Bhuna'],
  options: [
    { label: 'Paneer / Tofu', price: '£8.00' },
    { label: 'Chicken', price: '£8.50' },
    { label: 'Lamb', price: '£9.00' },
  ],
  note: 'No discounts available on the Tiffin',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    title: 'Starters',
    items: [
      // 1. Vegetable Starters
      {
        id: 'st-1',
        subgroup: 'Vegetable Starters',
        name: 'Onion Bhaji (4 Pieces)',
        dietary: ['v', 'gf'],
        price: '£3.75',
      },
      {
        id: 'st-2',
        subgroup: 'Vegetable Starters',
        name: 'Garlic Chilli Paneer',
        dietary: ['v', 'gf'],
        price: '£5.95',
      },
      {
        id: 'st-3',
        subgroup: 'Vegetable Starters',
        name: 'Chatpata Tikki (3 Pieces)',
        dietary: ['ve'],
        price: '£4.50',
        description:
          'Crispy potato and green pea patties blended with aromatic spices, delivering a delicious Desi flavour.',
      },
      {
        id: 'st-4',
        subgroup: 'Vegetable Starters',
        name: 'Homemade Veg Samosa (3 Pieces)',
        dietary: ['ve'],
        price: '£4.50',
      },

      // 2. Chicken & Meat Starters
      {
        id: 'st-5',
        subgroup: 'Chicken & Meat Starters',
        name: 'Homemade Meat Samosa (3 Pieces)',
        price: '£4.50',
      },
      {
        id: 'st-6',
        subgroup: 'Chicken & Meat Starters',
        name: 'Chicken or Lamb Tikka',
        dietary: ['gf'],
        price: '£4.95',
      },
      {
        id: 'st-7',
        subgroup: 'Chicken & Meat Starters',
        name: 'Tandoori Chicken',
        dietary: ['gf'],
        price: '£4.95',
      },
      {
        id: 'st-8',
        subgroup: 'Chicken & Meat Starters',
        name: 'Sheek Kebab',
        dietary: ['gf'],
        price: '£4.95',
      },
      {
        id: 'st-9',
        subgroup: 'Chicken & Meat Starters',
        name: 'Roasted Chilli Sheek Kebab',
        dietary: ['gf'],
        price: '£4.95',
        description: 'Marinated with garlic, ginger and chilli, very hot.',
      },
      {
        id: 'st-10',
        subgroup: 'Chicken & Meat Starters',
        name: 'Mixed Platter',
        dietary: ['gf'],
        price: '£6.95',
        description: 'Sheek kebab, chicken tikka, lamb tikka.',
      },
      {
        id: 'st-12',
        subgroup: 'Chicken & Meat Starters',
        name: 'Naga Wings (5 Pieces)',
        price: '£4.95',
        description: 'Marinated with our traditional Bengal spices, tossed in a naga chilli sauce. (Hot)',
      },

      // 3. King Prawn Starters
      {
        id: 'st-11',
        subgroup: 'King Prawn Starters',
        name: 'Tiger Prawn Puri',
        price: '£6.50',
        description: 'Cooked in a light curry sauce and wrapped in a puri.',
      },
      {
        id: 'st-13',
        subgroup: 'King Prawn Starters',
        name: 'Tandoori Garlic King Prawn',
        dietary: ['gf'],
        price: '£7.25',
      },
      {
        id: 'st-14',
        subgroup: 'King Prawn Starters',
        name: 'Mango Chilli King Prawn',
        price: '£6.95',
        description:
          'Two tandoor-grilled king prawns, coated in a tangy mango sauce with hot chilli, tamarind and a touch of honey.',
      },
    ],
  },
  {
    id: 'tandoori',
    title: 'Tandoori Specialities',
    items: [
      {
        id: 'tan-1',
        name: 'Garlic Chilli Paneer or Tofu',
        dietary: ['v', 've'],
        price: '£9.95',
        description:
          'Chilli Paneer is a popular Indo-Chinese dish with paneer tossed in peppers, onions, green chilli, soy sauce & sweet chilli sauce.',
      },
      {
        id: 'tan-2',
        name: 'Josh Paneer Sizzler',
        price: '£9.95',
        description: 'Tandoori-grilled paneer, peppers, onions and tomatoes drizzled with sweet chilli sauce.',
      },
      { id: 'tan-3', name: 'Tandoori Chicken (2 Pieces)', dietary: ['gf'], price: '£10.95' },
      { id: 'tan-4', name: 'Chicken or Lamb Tikka', dietary: ['gf'], price: '£10.95' },
      { id: 'tan-5', name: 'Chicken or Lamb Shashlik', dietary: ['gf'], price: '£10.95' },
      { id: 'tan-6', name: 'Jumbo Tandoori King Prawns', dietary: ['gf'], price: '£15.95' },
      {
        id: 'tan-7',
        name: 'Tandoori Mixed Grill',
        dietary: ['gf'],
        price: '£14.95',
        description: 'Treat yourself with the entire platter of tandoori selection.',
      },
      {
        id: 'tan-8',
        name: 'Premium Tandoori Lamb Chops – 4 Pieces',
        price: '£14.95',
        description:
          'Tender lamb chops, marinated in aromatic tandoori spices and grilled to perfection. Rich, authentic flavour in every bite.',
      },
    ],
  },
  {
    id: 'zaika-specialities',
    title: 'Zaika Specialities',
    subtitle: 'All dishes are gluten free · Choose your preferred protein option below',
    items: [
      {
        id: 'zs-1',
        name: 'Butter',
        dietary: ['gf'],
        spiceLevel: 1,
        description: 'A creamy and mild curry in a buttery sauce.',
      },
      {
        id: 'zs-2',
        name: 'Tikka Masala',
        dietary: ['gf'],
        spiceLevel: 1,
        description: 'A rich and creamy mild sauce, delicately flavoured with aromatic spices.',
      },
      {
        id: 'zs-3',
        name: 'Razala',
        dietary: ['gf'],
        spiceLevel: 2,
        description: 'A dish from the Mughlai era from East Indian flavours.',
      },
      {
        id: 'zs-4',
        name: 'Jalfrezi',
        dietary: ['gf'],
        spiceLevel: 3,
        description:
          "Chef's own blend of spices, 'stir-fry' style with fresh green chillies, ginger, onions, peppers and coriander.",
      },
      {
        id: 'zs-5',
        name: 'Dhabha',
        dietary: ['gf'],
        spiceLevel: 2,
        description: 'Rustic Punjabi curry, full of mouthwatering flavours of North India.',
      },
      {
        id: 'zs-6',
        name: 'Mangalorian Gassi',
        dietary: ['gf'],
        spiceLevel: 2,
        description: 'South Indian flavoured curry with coconut milk, tamarind and curry leaves.',
      },
      {
        id: 'zs-7',
        name: 'Tikka Naga',
        dietary: ['gf'],
        spiceLevel: 4,
        description: 'Spicy sauce blended with naga, very hot and aromatic.',
      },
      {
        id: 'zs-8',
        name: 'Hari Mirchi Bhuna',
        dietary: ['gf'],
        spiceLevel: 3,
        description: 'Delicious curry with green chilli, coriander, tomato, onion and Bengal lime.',
      },
      {
        id: 'zs-9',
        name: 'Korai',
        dietary: ['gf'],
        spiceLevel: 2,
        description: "Ray's very popular signature dish, comes in a thick sauce, an alternative to madras.",
      },
      {
        id: 'zs-10',
        name: 'Kalia, From Goa',
        dietary: ['gf'],
        spiceLevel: 1,
        description: 'With fried onions, mint, coriander, parsley, coconut milk, ginger and garlic in a creamy sauce.',
      },
      {
        id: 'zs-11',
        name: 'Bengun Gulistan',
        dietary: ['gf'],
        spiceLevel: 2,
        description: 'Slow cooked baby aubergine in an onion, tomato, garlic and ginger gravy.',
      },
      {
        id: 'zs-12',
        name: 'Garlic Chilli Bhuna',
        dietary: ['gf'],
        spiceLevel: 2,
        description: 'Cooked with finely chopped garlic in a medium onion sauce with fresh chillies and coriander.',
      },
      {
        id: 'zs-13',
        name: 'Achari',
        dietary: ['gf'],
        spiceLevel: 2,
        description:
          'Cooked in a blend of spices, seasoned with lime and dry red chillies in a dry thick sauce blended with pickle.',
      },
      {
        id: 'zs-14',
        name: 'Aam Diya',
        dietary: ['gf'],
        spiceLevel: 1,
        description: 'Cooked with mango sauce and coconut milk, mild.',
      },
    ],
  },
  {
    id: 'old-favourites',
    title: 'Old Favourites',
    subtitle: 'Traditional Indian dishes · Choose your favourite dish and your preferred option',
    items: [
      { id: 'of-1', name: 'Madras' },
      { id: 'of-2', name: 'Curry' },
      { id: 'of-3', name: 'Korma' },
      { id: 'of-4', name: 'Vindaloo' },
      { id: 'of-5', name: 'Rogan Josh' },
      { id: 'of-6', name: 'Dopiaza' },
      { id: 'of-7', name: 'Dhansak' },
      { id: 'of-8', name: 'Balti' },
      { id: 'of-9', name: 'Saag' },
    ],
  },
  {
    id: 'treasures-of-the-sea',
    title: 'Treasures of the Sea',
    items: [
      {
        id: 'sea-1',
        name: 'Royal Sea Bass Makhani',
        price: '£16.50',
        description:
          'Pan-fried sea bass in a luxurious creamy garlic butter sauce, delicately infused with aromatic Indian spices, fresh herbs and a hint of lemon.',
      },
      {
        id: 'sea-2',
        name: 'Spicy Salmon Kofta Masala',
        price: '£16.50',
        description:
          'Crispy Parmesan-infused salmon koftas tossed in a fiery garlic, chilli and tomato masala sauce with peppers and fresh coriander. (Hot)',
      },
      {
        id: 'sea-3',
        name: 'Tandoori Royale King Prawns',
        price: '£16.50',
        description:
          'Succulent tandoori-grilled king prawns, finished in a rich velvety Monterey Jack cheese and butter cream sauce.',
      },
    ],
  },
  {
    id: 'biryani',
    title: 'Biryani',
    subtitle: 'Served with Vegetable Curry',
    items: [
      {
        id: 'bir-1',
        name: 'Chicken or Lamb Biryani',
        price: '£12.95',
        note: 'Served with vegetable curry',
      },
      {
        id: 'bir-2',
        name: 'Veggie Paneer Delight Biryani',
        dietary: ['v'],
        price: '£10.95',
        note: 'Served with vegetable curry',
      },
      {
        id: 'bir-3',
        name: 'Jumbo King Prawns Biryani',
        price: '£16.50',
        note: 'Served with vegetable curry',
      },
      {
        id: 'bir-4',
        name: 'Mixed Sea Food Biryani',
        price: '£13.95',
        description: 'Mussels, king prawns, squid and tilapia fillet. Served with vegetable curry.',
      },
    ],
  },
  {
    id: 'sides-rice',
    title: 'Vegetable Sides & Rice',
    subtitle: 'All rice dishes are gluten free',
    items: [
      { id: 'sr-1', subgroup: 'Vegetable Sides', name: 'Bombay Aloo', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-2', subgroup: 'Vegetable Sides', name: 'Aloo Gobi', dietary: ['v'], price: '£4.75' },
      { id: 'sr-3', subgroup: 'Vegetable Sides', name: 'Saag Aloo', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-4', subgroup: 'Vegetable Sides', name: 'Tarka Dhal', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-5', subgroup: 'Vegetable Sides', name: 'Brinjal Bhaji', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-6', subgroup: 'Vegetable Sides', name: 'Bhindi Bhaji', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-7', subgroup: 'Vegetable Sides', name: 'Saag Bhaji', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-8', subgroup: 'Vegetable Sides', name: 'Mixed Vegetable Curry', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-9', subgroup: 'Vegetable Sides', name: 'Cauliflower Bhaji', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-10', subgroup: 'Vegetable Sides', name: 'Broccoli Bhaji', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-11', subgroup: 'Vegetable Sides', name: 'Mushroom Bhaji', dietary: ['ve'], price: '£4.75' },
      { id: 'sr-12', subgroup: 'Vegetable Sides', name: 'Mutter Paneer', dietary: ['v'], price: '£4.75' },
      { id: 'sr-13', subgroup: 'Vegetable Sides', name: 'Saag Paneer', dietary: ['v'], price: '£4.75' },
      { id: 'sr-14', subgroup: 'Vegetable Sides', name: 'Chana Masala', dietary: ['v'], price: '£4.75' },
      {
        id: 'sr-15',
        subgroup: 'Vegetable Sides',
        name: 'Khumb Palak',
        dietary: ['ve'],
        price: '£4.75',
        description: 'Spinach, mushroom, green chilli pan fried with garlic.',
      },
      { id: 'rc-1', subgroup: 'Rice', name: 'Boiled Rice', dietary: ['ve', 'gf'], price: '£3.50' },
      { id: 'rc-2', subgroup: 'Rice', name: 'Pilau Rice', dietary: ['v', 'gf'], price: '£3.95' },
      { id: 'rc-3', subgroup: 'Rice', name: 'Coconut Rice', dietary: ['v', 'gf'], price: '£4.10' },
      { id: 'rc-4', subgroup: 'Rice', name: 'Garlic Rice', dietary: ['ve', 'gf'], price: '£4.10' },
      { id: 'rc-5', subgroup: 'Rice', name: 'Mushroom Rice', dietary: ['ve', 'gf'], price: '£4.10' },
      { id: 'rc-6', subgroup: 'Rice', name: 'Egg Rice', dietary: ['v', 'gf'], price: '£4.10' },
      { id: 'rc-7', subgroup: 'Rice', name: 'Keema Rice', dietary: ['gf'], price: '£4.75' },
    ],
  },
  {
    id: 'breads-drinks',
    title: 'Breads, Dips & Drinks',
    items: [
      { id: 'bd-1', subgroup: 'Breads & Dips', name: 'Plain Naan', dietary: ['v'], price: '£3.10' },
      { id: 'bd-2', subgroup: 'Breads & Dips', name: 'Cheese / Garlic Naan', dietary: ['v'], price: '£4.10' },
      { id: 'bd-3', subgroup: 'Breads & Dips', name: 'Peshwari Naan', dietary: ['v'], price: '£4.10' },
      { id: 'bd-4', subgroup: 'Breads & Dips', name: 'Keema Naan', price: '£4.00' },
      { id: 'bd-5', subgroup: 'Breads & Dips', name: 'Paratha', dietary: ['ve'], price: '£3.95' },
      { id: 'bd-6', subgroup: 'Breads & Dips', name: 'Vegetable Stuffed Paratha', dietary: ['ve'], price: '£3.95' },
      { id: 'bd-7', subgroup: 'Breads & Dips', name: 'Garlic Paratha', price: '£3.95' },
      { id: 'bd-8', subgroup: 'Breads & Dips', name: 'Chapati / Puri', dietary: ['ve'], price: '£2.95' },
      { id: 'bd-9', subgroup: 'Breads & Dips', name: 'Tandoori Roti', dietary: ['ve'], price: '£2.95' },
      { id: 'bd-10', subgroup: 'Breads & Dips', name: 'Gluten Free Roti', dietary: ['ve', 'gf'], price: '£2.75' },
      {
        id: 'bd-11',
        subgroup: 'Breads & Dips',
        name: 'Mint Sauce / Mango Chutney / Lime Pickle / Onion Salad',
        price: '£0.90',
      },
      { id: 'bd-12', subgroup: 'Breads & Dips', name: 'Raita', price: '£2.75' },
      { id: 'bd-13', subgroup: 'Breads & Dips', name: 'Plain / Spicy Poppadom', dietary: ['gf'], price: '£0.80' },
      { id: 'dr-1', subgroup: 'Drinks', name: 'Coke', price: '£1.50' },
      { id: 'dr-2', subgroup: 'Drinks', name: 'Coke Zero', price: '£1.50' },
      { id: 'dr-3', subgroup: 'Drinks', name: 'Fanta', price: '£1.50' },
      { id: 'dr-4', subgroup: 'Drinks', name: 'Sprite', price: '£1.50' },
      { id: 'dr-5', subgroup: 'Drinks', name: 'Mojito', price: '£2.75' },
      { id: 'dr-6', subgroup: 'Drinks', name: 'Mango (Sparkling)', price: '£1.75' },
    ],
  },
];

export const DIETARY_LABELS: Record<DietaryCode, string> = {
  v: 'Vegetarian',
  ve: 'Vegan',
  gf: 'Gluten Free',
};
