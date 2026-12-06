import type { GalleryPhoto, SiteConfig } from '../types';
import { BRAND_ASSETS, OFFICIAL_PRODUCT_IMAGES, UPLOADED_PHOTOS } from '../utils/assets';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  deliveryFee: 40,
  taxRate: 0,
  address:
    'GF 22, Arcade, Shivay palace hostel PG Aava county, opp. Sumandeep Vidhyapeeth, Waghodia, Gujarat 391760',
  phone: '7096961434',
  email: 'hello@neopolitanpizza.in',
  openingHours: '11:00 AM – 11:00 PM (Open Daily)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Neopolitan+Pizza+Waghodia+Road+GF+22+Arcade+Sumandeep+Vidhyapeeth+Gujarat+391760',
  weekendCampaignNote:
    'Visit every Friday through Sunday for group table reservations, Vegetarian & Non-Vegetarian signature pizzas, and fresh desserts.',
  festivalCampaignNote:
    'College students enjoy an Extra 5% Off (Code: STUDENT5) on Student & Café Combos and all online or dine-in orders.',
};

export const RESTAURANT_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Neon Brick & Botanical Dining Wall',
    category: 'Café Interior',
    src: UPLOADED_PHOTOS.interiorNeonBrick,
    caption:
      'Signature white brick feature wall with glowing neon pizza artwork, arched illuminated alcoves, and deep forest-green banquette seating.',
  },
  {
    id: 'gal-2',
    title: 'Warm Illuminated Arches & Greenery',
    category: 'Café Interior',
    src: UPLOADED_PHOTOS.interiorArchedLights,
    caption:
      'Ambient woven bamboo pendant lanterns paired with hanging botanical ceiling foliage and upholstered green dining chairs.',
  },
  {
    id: 'gal-3',
    title: 'Main Dining Hall & Booth Seating',
    category: 'Café Interior',
    src: UPLOADED_PHOTOS.interiorDiningRoom,
    caption:
      'Spacious group-friendly oak tables, warm wood paneling, and self-service hospitality counter inside our Waghodia Road café.',
  },
  {
    id: 'gal-4',
    title: 'Evening Glass Storefront Ambience',
    category: 'Café Interior',
    src: UPLOADED_PHOTOS.interiorEveningGlass,
    caption:
      'Floor-to-ceiling glass facade glowing softly at dusk opposite Sumandeep Vidhyapeeth.',
  },
  {
    id: 'gal-5',
    title: 'Classic Margherita & Fresh Basil',
    category: 'Signature Dishes',
    src: OFFICIAL_PRODUCT_IMAGES.P001,
    caption:
      'Italian-style pizza prepared with rich tomato sauce, fresh mozzarella cheese, and aromatic basil leaves.',
  },
  {
    id: 'gal-6',
    title: 'Chicken Pepperoni & Signature Slices',
    category: 'Signature Dishes',
    src: OFFICIAL_PRODUCT_IMAGES.P013,
    caption:
      'Topped with savoury chicken pepperoni slices, melted mozzarella, and classic Italian tomato sauce.',
  },
  {
    id: 'gal-7',
    title: 'Cheese Burst Garlic Bread',
    category: 'Signature Dishes',
    src: OFFICIAL_PRODUCT_IMAGES.P017,
    caption:
      'Golden garlic bread generously stuffed with pull-apart melted mozzarella, garlic butter, and herbs.',
  },
  {
    id: 'gal-8',
    title: 'Alfredo White Sauce Pasta',
    category: 'Signature Dishes',
    src: OFFICIAL_PRODUCT_IMAGES.P018,
    caption:
      'Penne pasta tossed in creamy Alfredo sauce prepared with milk, parmesan, garlic, and Italian herbs.',
  },
  {
    id: 'gal-9',
    title: 'Tandoori Paneer Tikka Platter',
    category: 'Signature Dishes',
    src: OFFICIAL_PRODUCT_IMAGES.P034,
    caption:
      'Char-grilled cottage cheese cubes marinated in yoghurt and Indian spices with crisp onions, capsicum, and mint chutney.',
  },
  {
    id: 'gal-10',
    title: 'Brownie with Ice Cream',
    category: 'Signature Dishes',
    src: OFFICIAL_PRODUCT_IMAGES.P036,
    caption:
      'Warm chocolate brownie crowned with creamy vanilla ice cream and rich chocolate drizzle.',
  },
  {
    id: 'gal-11',
    title: 'Signature Cold Coffee & Mocktails',
    category: 'Combos & Drinks',
    src: OFFICIAL_PRODUCT_IMAGES.P041,
    caption:
      'Chilled espresso blended with milk and smooth coffee foam, crafted alongside refreshing mocktails and Belgian shakes.',
  },
  {
    id: 'gal-12',
    title: 'Friends Sharing Combo Spread',
    category: 'Combos & Drinks',
    src: OFFICIAL_PRODUCT_IMAGES.P050,
    caption:
      'Generous sharing platter featuring Farmhouse Supreme Pizza, Loaded Cheese Fries, Garlic Bread, and two refreshing mocktails.',
  },
  {
    id: 'gal-13',
    title: 'Campus Special Student Combo',
    category: 'Combos & Drinks',
    src: OFFICIAL_PRODUCT_IMAGES.P046,
    caption:
      'Our everyday student favourite pairing Classic Margherita Pizza, Classic Salted Fries, and chilled Peach Iced Tea.',
  },
  {
    id: 'gal-14',
    title: 'Hand-Stretched Artisan Table Showcase',
    category: 'Signature Dishes',
    src: BRAND_ASSETS.heroWoodfired,
    caption:
      'Freshly baked hand-stretched pizza served straight from our oven on solid oak boards.',
  },
];

export const CONFIRMED_MENU_DEALS = [
  {
    id: 'deal-campus',
    title: 'Campus Special Combo @ ₹299',
    subtitle: '1 Classic Margherita Pizza + 1 Classic Salted Fries + 1 Peach Iced Tea',
    note: 'Student Favourite',
    image: OFFICIAL_PRODUCT_IMAGES.P046,
  },
  {
    id: 'deal-pizza-lover',
    title: 'Pizza Lover Combo @ ₹399',
    subtitle: '1 Farmhouse Supreme Pizza + 1 Cheese Burst Garlic Bread + 1 Signature Cold Coffee',
    note: 'Café Best-Value',
    image: OFFICIAL_PRODUCT_IMAGES.P047,
  },
  {
    id: 'deal-pasta-delight',
    title: 'Pasta Delight Combo @ ₹349',
    subtitle: '1 Alfredo White Sauce Pasta + 1 Italian Herb Garlic Bread + 1 Blue Lagoon Mocktail',
    note: 'Italian Pairing',
    image: OFFICIAL_PRODUCT_IMAGES.P048,
  },
  {
    id: 'deal-friends',
    title: 'Friends Sharing Combo @ ₹599',
    subtitle:
      '1 Large Farmhouse Supreme Pizza + 1 Loaded Cheese Fries + 1 Italian Herb Garlic Bread + 2 Mocktails',
    note: 'Group Platter',
    image: OFFICIAL_PRODUCT_IMAGES.P050,
  },
];
