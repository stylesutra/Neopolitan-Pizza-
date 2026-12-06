import type { DietaryType, MenuCategory, Product } from '../types';
import { OFFICIAL_PRODUCT_IMAGES } from '../utils/assets';

interface RawMenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  comboContents?: string[];
  dietary: DietaryType;
  jainAvailable?: boolean;
  spicy?: boolean;
  price: number;
  popular?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
}

const RAW_MENU_ITEMS: RawMenuItem[] = [
  // CATEGORY 1: VEGETARIAN PIZZA (10 PRODUCTS)
  {
    id: 'P001',
    name: 'Classic Margherita',
    category: 'Vegetarian Pizza',
    price: 199,
    description:
      'Italian-style pizza prepared with a rich tomato base, fresh mozzarella cheese, aromatic basil leaves and a golden, freshly baked crust.',
    ingredients: ['Tomato Base', 'Fresh Mozzarella Cheese', 'Aromatic Basil Leaves', 'Baked Crust'],
    dietary: 'veg',
    jainAvailable: true,
    bestseller: true,
    popular: true,
  },
  {
    id: 'P002',
    name: 'Farmhouse Supreme',
    category: 'Vegetarian Pizza',
    price: 279,
    description:
      'A generously topped pizza featuring fresh mushrooms, capsicum, onions, tomatoes and melted mozzarella cheese.',
    ingredients: ['Fresh Mushrooms', 'Capsicum', 'Onions', 'Tomatoes', 'Mozzarella Cheese'],
    dietary: 'veg',
    jainAvailable: true,
    bestseller: true,
    popular: true,
  },
  {
    id: 'P003',
    name: 'Paneer Tikka Delight',
    category: 'Vegetarian Pizza',
    price: 299,
    description:
      'Soft paneer tikka cubes marinated in Indian spices, combined with onions, capsicum, mozzarella and a flavourful spicy pizza sauce.',
    ingredients: ['Marinated Paneer Tikka', 'Onions', 'Capsicum', 'Mozzarella', 'Spicy Pizza Sauce'],
    dietary: 'veg',
    jainAvailable: true,
    spicy: true,
    bestseller: true,
    popular: true,
  },
  {
    id: 'P004',
    name: 'Mexican Fiesta',
    category: 'Vegetarian Pizza',
    price: 289,
    description:
      'A spicy combination of jalapeños, sweet corn, capsicum, onions, Mexican seasoning and mozzarella cheese.',
    ingredients: ['Jalapeños', 'Sweet Corn', 'Capsicum', 'Onions', 'Mexican Seasoning', 'Mozzarella'],
    dietary: 'veg',
    jainAvailable: true,
    spicy: true,
    popular: true,
  },
  {
    id: 'P005',
    name: 'Four Cheese Pizza',
    category: 'Vegetarian Pizza',
    price: 329,
    description:
      'A rich cheese-loaded pizza featuring mozzarella, cheddar, parmesan and processed cheese over a classic tomato base.',
    ingredients: ['Mozzarella', 'Cheddar', 'Parmesan', 'Processed Cheese', 'Classic Tomato Base'],
    dietary: 'veg',
    jainAvailable: true,
    bestseller: true,
  },
  {
    id: 'P006',
    name: 'Peri Peri Veg Pizza',
    category: 'Vegetarian Pizza',
    price: 279,
    description:
      'Fresh vegetables topped with spicy peri-peri sauce, mozzarella cheese and aromatic herbs.',
    ingredients: ['Fresh Vegetables', 'Spicy Peri-Peri Sauce', 'Mozzarella Cheese', 'Aromatic Herbs'],
    dietary: 'veg',
    jainAvailable: true,
    spicy: true,
  },
  {
    id: 'P007',
    name: 'Pesto Garden Pizza',
    category: 'Vegetarian Pizza',
    price: 319,
    description:
      'A gourmet pizza prepared with basil pesto, cherry tomatoes, black olives, mozzarella and fresh herbs.',
    ingredients: ['Basil Pesto', 'Cherry Tomatoes', 'Black Olives', 'Mozzarella', 'Fresh Herbs'],
    dietary: 'veg',
    jainAvailable: false,
    newArrival: true,
  },
  {
    id: 'P008',
    name: 'Golden Corn & Cheese',
    category: 'Vegetarian Pizza',
    price: 249,
    description:
      'Sweet golden corn kernels layered over a creamy cheese base with mozzarella and Italian seasoning.',
    ingredients: ['Sweet Golden Corn', 'Creamy Cheese Base', 'Mozzarella', 'Italian Seasoning'],
    dietary: 'veg',
    jainAvailable: true,
    popular: true,
  },
  {
    id: 'P009',
    name: 'Tandoori Paneer Supreme',
    category: 'Vegetarian Pizza',
    price: 319,
    description:
      'Smoky tandoori-marinated paneer cubes with onions, capsicum, Indian spices and melted mozzarella.',
    ingredients: ['Tandoori Paneer Cubes', 'Onions', 'Capsicum', 'Indian Spices', 'Mozzarella'],
    dietary: 'veg',
    jainAvailable: true,
    spicy: true,
    popular: true,
  },
  {
    id: 'P010',
    name: 'BBQ Veggie Pizza',
    category: 'Vegetarian Pizza',
    price: 299,
    description:
      'Grilled vegetables combined with smoky barbecue sauce, onions, capsicum and mozzarella cheese.',
    ingredients: ['Grilled Vegetables', 'Smoky BBQ Sauce', 'Onions', 'Capsicum', 'Mozzarella'],
    dietary: 'veg',
    jainAvailable: true,
  },

  // CATEGORY 2: NON-VEGETARIAN PIZZA (5 PRODUCTS)
  {
    id: 'P011',
    name: 'Chicken Tikka Pizza',
    category: 'Non-Vegetarian Pizza',
    price: 349,
    description:
      'Juicy chicken tikka pieces marinated in Indian spices, topped with onions, capsicum and mozzarella cheese.',
    ingredients: ['Marinated Chicken Tikka', 'Onions', 'Capsicum', 'Mozzarella Cheese'],
    dietary: 'non-veg',
    spicy: true,
    bestseller: true,
    popular: true,
  },
  {
    id: 'P012',
    name: 'BBQ Chicken Supreme',
    category: 'Non-Vegetarian Pizza',
    price: 369,
    description:
      'Smoky barbecue chicken pieces layered with caramelised onions, mozzarella and a signature BBQ sauce.',
    ingredients: ['BBQ Chicken', 'Caramelised Onions', 'Mozzarella', 'Signature BBQ Sauce'],
    dietary: 'non-veg',
    popular: true,
  },
  {
    id: 'P013',
    name: 'Chicken Pepperoni Pizza',
    category: 'Non-Vegetarian Pizza',
    price: 379,
    description:
      'A delicious pizza topped with chicken pepperoni slices, mozzarella cheese and signature Italian tomato sauce.',
    ingredients: ['Chicken Pepperoni Slices', 'Mozzarella Cheese', 'Italian Tomato Sauce'],
    dietary: 'non-veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P014',
    name: 'Peri Peri Chicken Pizza',
    category: 'Non-Vegetarian Pizza',
    price: 359,
    description:
      'Tender chicken pieces coated in spicy peri-peri seasoning with capsicum, onions and melted mozzarella.',
    ingredients: ['Peri-Peri Chicken', 'Capsicum', 'Onions', 'Melted Mozzarella'],
    dietary: 'non-veg',
    spicy: true,
    newArrival: true,
  },
  {
    id: 'P015',
    name: 'Chicken Sausage & Cheese',
    category: 'Non-Vegetarian Pizza',
    price: 329,
    description:
      'Juicy chicken sausage slices combined with sweet corn, mozzarella cheese and aromatic herbs.',
    ingredients: ['Chicken Sausage Slices', 'Sweet Corn', 'Mozzarella Cheese', 'Aromatic Herbs'],
    dietary: 'non-veg',
  },

  // CATEGORY 3: GARLIC BREAD (2 PRODUCTS)
  {
    id: 'P016',
    name: 'Italian Herb Garlic Bread',
    category: 'Garlic Bread',
    price: 149,
    description:
      'Freshly baked bread brushed with garlic butter, Italian herbs and seasoning until golden and crispy.',
    ingredients: ['Artisan Bread', 'Garlic Butter', 'Italian Herbs', 'Seasoning'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P017',
    name: 'Cheese Burst Garlic Bread',
    category: 'Garlic Bread',
    price: 189,
    description:
      'Golden garlic bread generously stuffed with melted mozzarella cheese, garlic butter and aromatic herbs.',
    ingredients: ['Stuffed Garlic Bread', 'Melted Mozzarella', 'Garlic Butter', 'Aromatic Herbs'],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },

  // CATEGORY 4: PASTA (5 PRODUCTS)
  {
    id: 'P018',
    name: 'Alfredo White Sauce Pasta',
    category: 'Pasta',
    price: 249,
    description:
      'Penne pasta tossed in a creamy Alfredo sauce prepared with milk, parmesan, garlic and Italian herbs.',
    ingredients: ['Penne Pasta', 'Creamy Alfredo Sauce', 'Parmesan', 'Garlic', 'Italian Herbs'],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P019',
    name: 'Arrabbiata Red Sauce Pasta',
    category: 'Pasta',
    price: 229,
    description:
      'Penne pasta cooked in a tangy tomato sauce with garlic, red chilli flakes and Italian herbs.',
    ingredients: ['Penne Pasta', 'Tangy Tomato Sauce', 'Garlic', 'Red Chilli Flakes', 'Herbs'],
    dietary: 'veg',
    spicy: true,
    popular: true,
  },
  {
    id: 'P020',
    name: 'Pink Sauce Pasta',
    category: 'Pasta',
    price: 259,
    description:
      'A delicious combination of creamy white sauce and tangy tomato sauce with pasta and Italian seasoning.',
    ingredients: ['Penne Pasta', 'Creamy White Sauce', 'Tangy Tomato Sauce', 'Italian Seasoning'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P021',
    name: 'Pesto Cream Pasta',
    category: 'Pasta',
    price: 279,
    description:
      'Penne pasta tossed in fresh basil pesto, cream, parmesan and aromatic Italian herbs.',
    ingredients: ['Penne Pasta', 'Fresh Basil Pesto', 'Cream', 'Parmesan', 'Italian Herbs'],
    dietary: 'veg',
    newArrival: true,
  },
  {
    id: 'P022',
    name: 'Cheesy Mushroom Pasta',
    category: 'Pasta',
    price: 279,
    description:
      'Creamy pasta prepared with sautéed mushrooms, melted cheese, garlic and a rich white sauce.',
    ingredients: ['Penne Pasta', 'Sautéed Mushrooms', 'Melted Cheese', 'Garlic', 'White Sauce'],
    dietary: 'veg',
  },

  // CATEGORY 5: SOUP (2 PRODUCTS)
  {
    id: 'P023',
    name: 'Cream of Tomato Basil Soup',
    category: 'Soup',
    price: 149,
    description:
      'Smooth tomato soup blended with fresh cream, aromatic basil and carefully selected spices.',
    ingredients: ['Tomatoes', 'Fresh Cream', 'Aromatic Basil', 'Selected Spices'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P024',
    name: 'Vegetable Manchow Soup',
    category: 'Soup',
    price: 159,
    description:
      'A spicy Indo-Chinese soup prepared with finely chopped vegetables, garlic, spring onions and crispy noodles.',
    ingredients: ['Chopped Vegetables', 'Garlic', 'Spring Onions', 'Crispy Noodles'],
    dietary: 'veg',
    spicy: true,
    popular: true,
  },

  // CATEGORY 6: SALADS (3 PRODUCTS)
  {
    id: 'P025',
    name: 'Mediterranean Greek Salad',
    category: 'Salads',
    price: 219,
    description:
      'Fresh cucumber, cherry tomatoes, olives, feta cheese and crisp vegetables tossed in Mediterranean dressing.',
    ingredients: ['Cucumber', 'Cherry Tomatoes', 'Olives', 'Feta Cheese', 'Mediterranean Dressing'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P026',
    name: 'Classic Caesar Salad',
    category: 'Salads',
    price: 199,
    description:
      'Crisp lettuce tossed with parmesan, crunchy croutons and creamy vegetarian Caesar dressing.',
    ingredients: ['Crisp Lettuce', 'Parmesan', 'Crunchy Croutons', 'Vegetarian Caesar Dressing'],
    dietary: 'veg',
  },
  {
    id: 'P027',
    name: 'Avocado Garden Salad',
    category: 'Salads',
    price: 249,
    description:
      'Fresh avocado slices combined with lettuce, cucumber, cherry tomatoes and a light lemon dressing.',
    ingredients: ['Fresh Avocado Slices', 'Lettuce', 'Cucumber', 'Cherry Tomatoes', 'Lemon Dressing'],
    dietary: 'veg',
    newArrival: true,
  },

  // CATEGORY 7: FRENCH FRIES (3 PRODUCTS)
  {
    id: 'P028',
    name: 'Classic Salted Fries',
    category: 'French Fries',
    price: 129,
    description:
      'Golden and crispy potato fries seasoned with salt and served fresh.',
    ingredients: ['Crispy Potato Fries', 'Sea Salt'],
    dietary: 'veg',
  },
  {
    id: 'P029',
    name: 'Peri Peri Fries',
    category: 'French Fries',
    price: 159,
    description:
      'Crispy golden French fries tossed in a spicy peri-peri seasoning.',
    ingredients: ['Golden French Fries', 'Spicy Peri-Peri Seasoning'],
    dietary: 'veg',
    spicy: true,
    bestseller: true,
    popular: true,
  },
  {
    id: 'P030',
    name: 'Loaded Cheese Fries',
    category: 'French Fries',
    price: 199,
    description:
      'Crispy fries topped with creamy melted cheese sauce, jalapeños and aromatic herbs.',
    ingredients: ['Crispy Fries', 'Melted Cheese Sauce', 'Jalapeños', 'Aromatic Herbs'],
    dietary: 'veg',
    popular: true,
  },

  // CATEGORY 8: INDIAN STARTERS (5 PRODUCTS)
  {
    id: 'P031',
    name: 'Classic Veg Manchurian',
    category: 'Indian Starters',
    price: 199,
    description:
      'Crispy vegetable dumplings tossed in a flavourful Indo-Chinese garlic, soy and chilli sauce.',
    ingredients: ['Vegetable Dumplings', 'Garlic', 'Soy Sauce', 'Chilli Sauce'],
    dietary: 'veg',
    spicy: true,
    popular: true,
  },
  {
    id: 'P032',
    name: 'Vegetable Hakka Noodles',
    category: 'Indian Starters',
    price: 189,
    description:
      'Stir-fried Hakka noodles tossed with fresh vegetables, soy sauce, garlic and aromatic seasonings.',
    ingredients: ['Hakka Noodles', 'Fresh Vegetables', 'Soy Sauce', 'Garlic'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P033',
    name: 'Signature Veg Noodles',
    category: 'Indian Starters',
    price: 179,
    description:
      'Café-style noodles cooked with seasonal vegetables, special house seasoning and flavourful sauces.',
    ingredients: ['Noodles', 'Seasonal Vegetables', 'House Seasoning', 'Savory Sauces'],
    dietary: 'veg',
  },
  {
    id: 'P034',
    name: 'Tandoori Paneer Tikka',
    category: 'Indian Starters',
    price: 249,
    description:
      'Cottage cheese cubes marinated in yoghurt, Indian spices and herbs, grilled with onions and capsicum.',
    ingredients: ['Cottage Cheese Cubes', 'Spiced Yoghurt', 'Onions', 'Capsicum', 'Mint Chutney'],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P035',
    name: 'Crispy Chilli Potato',
    category: 'Indian Starters',
    price: 189,
    description:
      'Golden crispy potato fingers tossed in a sweet, spicy and tangy chilli sauce with sesame and spring onions.',
    ingredients: ['Crispy Potato Fingers', 'Sweet & Spicy Chilli Sauce', 'Sesame', 'Spring Onions'],
    dietary: 'veg',
    spicy: true,
  },

  // CATEGORY 9: DESSERTS (5 PRODUCTS)
  {
    id: 'P036',
    name: 'Brownie with Ice Cream',
    category: 'Desserts',
    price: 199,
    description:
      'A warm, rich chocolate brownie served with a scoop of creamy vanilla ice cream and chocolate drizzle.',
    ingredients: ['Warm Chocolate Brownie', 'Vanilla Ice Cream', 'Chocolate Drizzle'],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P037',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    price: 179,
    description:
      'A soft chocolate cake with a warm, molten chocolate centre and a rich cocoa flavour.',
    ingredients: ['Soft Chocolate Sponge', 'Molten Chocolate Centre', 'Rich Cocoa'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P038',
    name: 'New York Cheesecake',
    category: 'Desserts',
    price: 229,
    description:
      'Smooth and creamy baked cheesecake served on a buttery biscuit crust.',
    ingredients: ['Cream Cheese Filling', 'Buttery Biscuit Crust', 'Berry Compote'],
    dietary: 'veg',
    newArrival: true,
  },
  {
    id: 'P039',
    name: 'Red Velvet Pastry',
    category: 'Desserts',
    price: 189,
    description:
      'Soft red velvet sponge layered with smooth cream cheese frosting.',
    ingredients: ['Red Velvet Sponge', 'Cream Cheese Frosting'],
    dietary: 'veg',
  },
  {
    id: 'P040',
    name: 'Belgian Chocolate Mousse',
    category: 'Desserts',
    price: 199,
    description:
      'Rich and silky chocolate mousse prepared with Belgian-style chocolate and topped with chocolate garnish.',
    ingredients: ['Belgian-Style Chocolate', 'Whipped Mousse', 'Chocolate Garnish'],
    dietary: 'veg',
  },

  // CATEGORY 10: BEVERAGES (5 PRODUCTS)
  {
    id: 'P041',
    name: 'Signature Cold Coffee',
    category: 'Beverages',
    price: 169,
    description:
      'Chilled coffee blended with milk and sugar, topped with a smooth layer of creamy coffee foam.',
    ingredients: ['Chilled Espresso Blend', 'Milk', 'Creamy Coffee Foam'],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P042',
    name: 'Blue Lagoon Mocktail',
    category: 'Beverages',
    price: 149,
    description:
      'A refreshing blue citrus mocktail blended with lime, blue syrup, soda and ice.',
    ingredients: ['Fresh Lime', 'Blue Citrus Syrup', 'Sparkling Soda', 'Crushed Ice'],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P043',
    name: 'Belgian Chocolate Shake',
    category: 'Beverages',
    price: 199,
    description:
      'A thick and creamy chocolate milkshake blended with rich chocolate and topped with chocolate drizzle.',
    ingredients: ['Belgian Chocolate', 'Chilled Milkshake', 'Chocolate Drizzle'],
    dietary: 'veg',
  },
  {
    id: 'P044',
    name: 'Strawberry Mojito',
    category: 'Beverages',
    price: 169,
    description:
      'A refreshing combination of strawberry, fresh mint, lime, crushed ice and sparkling soda.',
    ingredients: ['Strawberry', 'Fresh Mint', 'Lime', 'Crushed Ice', 'Sparkling Soda'],
    dietary: 'veg',
    newArrival: true,
  },
  {
    id: 'P045',
    name: 'Peach Iced Tea',
    category: 'Beverages',
    price: 139,
    description:
      'Chilled tea infused with sweet peach flavour, served over ice with a refreshing citrus finish.',
    ingredients: ['Brewed Chilled Tea', 'Sweet Peach Infusion', 'Citrus', 'Ice'],
    dietary: 'veg',
  },

  // CATEGORY 11: STUDENT & CAFÉ COMBOS (5 PRODUCTS)
  {
    id: 'P046',
    name: 'Campus Special Combo',
    category: 'Student & Café Combos',
    price: 299,
    description:
      'A satisfying student-friendly meal combining pizza, crispy fries and refreshing iced tea.',
    ingredients: ['1 Classic Margherita Pizza', '1 Classic Salted Fries', '1 Peach Iced Tea'],
    comboContents: [
      '1 Classic Margherita Pizza',
      '1 Classic Salted Fries',
      '1 Peach Iced Tea',
    ],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P047',
    name: 'Pizza Lover Combo',
    category: 'Student & Café Combos',
    price: 399,
    description:
      'A premium pizza meal paired with cheesy garlic bread and signature cold coffee.',
    ingredients: ['1 Farmhouse Supreme Pizza', '1 Cheese Burst Garlic Bread', '1 Signature Cold Coffee'],
    comboContents: [
      '1 Farmhouse Supreme Pizza',
      '1 Cheese Burst Garlic Bread',
      '1 Signature Cold Coffee',
    ],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
  {
    id: 'P048',
    name: 'Pasta Delight Combo',
    category: 'Student & Café Combos',
    price: 349,
    description:
      'A delicious Italian-inspired meal featuring creamy pasta, freshly baked garlic bread and a refreshing mocktail.',
    ingredients: [
      '1 Alfredo White Sauce Pasta',
      '1 Italian Herb Garlic Bread',
      '1 Blue Lagoon Mocktail',
    ],
    comboContents: [
      '1 Alfredo White Sauce Pasta',
      '1 Italian Herb Garlic Bread',
      '1 Blue Lagoon Mocktail',
    ],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P049',
    name: 'Desi Café Combo',
    category: 'Student & Café Combos',
    price: 349,
    description:
      'A delicious Indian-inspired meal featuring smoky paneer tikka, crispy chilli potato and a chilled peach iced tea.',
    ingredients: ['1 Tandoori Paneer Tikka', '1 Crispy Chilli Potato', '1 Peach Iced Tea'],
    comboContents: [
      '1 Tandoori Paneer Tikka',
      '1 Crispy Chilli Potato',
      '1 Peach Iced Tea',
    ],
    dietary: 'veg',
    popular: true,
  },
  {
    id: 'P050',
    name: 'Friends Sharing Combo',
    category: 'Student & Café Combos',
    price: 599,
    description:
      'A generous sharing platter featuring a large farmhouse pizza, loaded cheese fries, garlic bread and two refreshing mocktails.',
    ingredients: [
      '1 Large Farmhouse Supreme Pizza',
      '1 Loaded Cheese Fries',
      '1 Italian Herb Garlic Bread',
      '2 Mocktails (Blue Lagoon or Strawberry Mojito)',
    ],
    comboContents: [
      '1 Large Farmhouse Supreme Pizza',
      '1 Loaded Cheese Fries',
      '1 Italian Herb Garlic Bread',
      '2 Mocktails (Blue Lagoon or Strawberry Mojito)',
    ],
    dietary: 'veg',
    bestseller: true,
    popular: true,
  },
];

export const INITIAL_MENU_PRODUCTS: Product[] = RAW_MENU_ITEMS.map((item) => ({
  id: item.id,
  name: item.name,
  category: item.category,
  description: item.description,
  ingredients: item.ingredients,
  comboContents: item.comboContents,
  dietary: item.dietary,
  jainAvailable: Boolean(item.jainAvailable),
  spicy: item.spicy,
  price: item.price,
  image: OFFICIAL_PRODUCT_IMAGES[item.id] || OFFICIAL_PRODUCT_IMAGES.P001,
  imageAlt: `${item.name} — ${item.category} at Neopolitan Pizza`,
  popular: item.popular,
  bestseller: item.bestseller,
  newArrival: item.newArrival,
  available: true,
}));

export const MENU_CATEGORIES: MenuCategory[] = [
  'Vegetarian Pizza',
  'Non-Vegetarian Pizza',
  'Garlic Bread',
  'Pasta',
  'Soup',
  'Salads',
  'French Fries',
  'Indian Starters',
  'Desserts',
  'Beverages',
  'Student & Café Combos',
];
