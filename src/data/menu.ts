export type MenuCategory = 'shawarma' | 'family' | 'sides' | 'juices' | 'drinks' | 'kids' | 'extras';

export interface MenuItem {
  id: string;
  name: string;
  nameEn?: string;
  description?: string;
  category: MenuCategory;
  price: number;
  priceSmoked?: number;
  variants?: { label: string; price: number }[];
  emoji: string;
  featured?: boolean;
}

export const CATEGORIES: { id: MenuCategory; name: string; nameEn: string; emoji: string }[] = [
  { id: 'shawarma', name: 'الشاورما', nameEn: 'Shawarma', emoji: '🌯' },
  { id: 'family', name: 'بكس الجمعات', nameEn: 'Family Box', emoji: '🍱' },
  { id: 'juices', name: 'العصائر', nameEn: 'Juices', emoji: '🥤' },
  { id: 'drinks', name: 'مشروبات', nameEn: 'Drinks', emoji: '🥤' },
  { id: 'sides', name: 'الطلبات الجانبية', nameEn: 'Sides', emoji: '🍟' },
  { id: 'kids', name: 'وجبة الأطفال', nameEn: 'Kids Meal', emoji: '🧒' },
  { id: 'extras', name: 'إضافات', nameEn: 'Extras', emoji: '➕' },
];

export const MENU: MenuItem[] = [
  {
    id: 'shawarma-small',
    name: 'شاورما صغير',
    nameEn: 'Small (Saj/Lebanese)',
    description: 'صاج / لبناني',
    category: 'shawarma',
    price: 7,
    priceSmoked: 8,
    emoji: '🌯',
  },
  {
    id: 'shawarma-large',
    name: 'شاورما كبير',
    nameEn: 'Large (Saj)',
    description: 'صاج',
    category: 'shawarma',
    price: 12,
    priceSmoked: 13,
    emoji: '🌯',
    featured: true,
  },
  {
    id: 'arabic-single',
    name: 'عربي سنجل',
    nameEn: 'Arabic Single',
    category: 'shawarma',
    price: 19,
    priceSmoked: 20,
    emoji: '🥙',
  },
  {
    id: 'arabic-double',
    name: 'عربي دبل',
    nameEn: 'Arabic Double',
    category: 'shawarma',
    price: 29,
    priceSmoked: 31,
    emoji: '🥙',
  },
  {
    id: 'arabic-triple',
    name: 'عربي تريبل',
    nameEn: 'Arabic Triple',
    category: 'shawarma',
    price: 37,
    priceSmoked: 40,
    emoji: '🥙',
    featured: true,
  },

  {
    id: 'friday-box',
    name: 'بكس الجمعات',
    nameEn: 'Friday Family Box',
    description: '42 قطعة + بطاطس + صوصات',
    category: 'family',
    price: 59,
    priceSmoked: 65,
    emoji: '🍱',
    featured: true,
  },

  {
    id: 'lemon-mint',
    name: 'ليمون نعناع',
    nameEn: 'Lemon Mint',
    category: 'juices',
    emoji: '🍋',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'banana-milk',
    name: 'موز بالحليب',
    nameEn: 'Banana Milk',
    category: 'juices',
    emoji: '🍌',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'pomegranate',
    name: 'رمان',
    nameEn: 'Pomegranate',
    category: 'juices',
    emoji: '🍎',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'avocado',
    name: 'افوكادو',
    nameEn: 'Avocado',
    category: 'juices',
    emoji: '🥑',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'mango',
    name: 'مانجو',
    nameEn: 'Mango',
    category: 'juices',
    emoji: '🥭',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'strawberry',
    name: 'فراولة',
    nameEn: 'Strawberry',
    category: 'juices',
    emoji: '🍓',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'hibiscus',
    name: 'كركديه',
    nameEn: 'Hibiscus',
    category: 'juices',
    emoji: '🌺',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'mojito-watermelon',
    name: 'موهيتو بطيخ',
    nameEn: 'Watermelon Mojito',
    category: 'juices',
    emoji: '🍉',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'mojito-berry',
    name: 'موهيتو توت',
    nameEn: 'Berry Mojito',
    category: 'juices',
    emoji: '🫐',
    price: 10,
    variants: [
      { label: 'كوب', price: 10 },
      { label: 'لتر', price: 18 },
      { label: '½ لتر', price: 25 },
    ],
  },
  {
    id: 'orange-juice',
    name: 'عصير برتقال',
    nameEn: 'Orange Juice',
    category: 'juices',
    emoji: '🍊',
    price: 12,
    variants: [
      { label: 'كوب', price: 12 },
      { label: 'لتر', price: 20 },
      { label: '½ لتر', price: 28 },
    ],
  },
  {
    id: 'ecoside-cocktail',
    name: 'كوكتيل إيكوسايد',
    nameEn: 'Ecoside Cocktail',
    description: 'الكوكتيل الخاص بالمطعم',
    category: 'juices',
    emoji: '🍹',
    price: 10,
    featured: true,
  },

  {
    id: 'juice-box',
    name: 'عصير علبة',
    nameEn: 'Juice Box',
    description: 'برتقال / تفاح / فواكه مشكلة',
    category: 'drinks',
    price: 2,
    emoji: '🧃',
  },
  {
    id: 'pepsi',
    name: 'بيبسي',
    nameEn: 'Pepsi',
    category: 'drinks',
    price: 3,
    emoji: '🥤',
  },
  {
    id: 'diet-pepsi',
    name: 'دايت بيبسي',
    nameEn: 'Diet Pepsi',
    category: 'drinks',
    price: 3,
    emoji: '🥤',
  },
  {
    id: '7up',
    name: 'سفن آب',
    nameEn: '7UP',
    category: 'drinks',
    price: 3,
    emoji: '🥤',
  },
  {
    id: 'diet-7up',
    name: 'دايت سفن آب',
    nameEn: 'Diet 7UP',
    category: 'drinks',
    price: 3,
    emoji: '🥤',
  },
  {
    id: 'water',
    name: 'ماء',
    nameEn: 'Water',
    category: 'drinks',
    price: 1,
    emoji: '💧',
  },

  {
    id: 'sauce',
    name: 'صوصات',
    nameEn: 'Sauces',
    category: 'sides',
    price: 3,
    emoji: '🥫',
  },
  {
    id: 'fries',
    name: 'بطاطس',
    nameEn: 'French Fries',
    category: 'sides',
    price: 6,
    emoji: '🍟',
  },

  {
    id: 'kids-meal',
    name: 'وجبة طفل',
    nameEn: 'Kids Meal',
    description: '6 قطع + بطاطس + صوص + عصير أطفال',
    category: 'kids',
    price: 15,
    emoji: '🧒',
    featured: true,
  },
];
