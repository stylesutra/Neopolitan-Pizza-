export type PageRoute = 'home' | 'about' | 'menu' | 'offers' | 'gallery' | 'contact' | 'admin';

export type MenuCategory =
  | 'Vegetarian Pizza'
  | 'Non-Vegetarian Pizza'
  | 'Garlic Bread'
  | 'Pasta'
  | 'Soup'
  | 'Salads'
  | 'French Fries'
  | 'Indian Starters'
  | 'Desserts'
  | 'Beverages'
  | 'Student & Café Combos';

export type DietaryType = 'veg' | 'non-veg';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  comboContents?: string[];
  dietary: DietaryType;
  jainAvailable: boolean;
  spicy?: boolean;
  price: number;
  variants?: ProductVariant[];
  image: string;
  imageFocus?: string;
  imageAlt: string;
  popular?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  available: boolean;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: MenuCategory;
  variantLabel?: string;
  jainPreparation?: boolean;
  unitPrice: number;
  quantity: number;
  image: string;
  dietary: DietaryType;
}

export interface ComplimentaryItem {
  id: string;
  name: string;
  reason: string;
  price: 0;
  quantity: 1;
}

export type OrderType = 'delivery' | 'takeaway';

export interface BillingSummary {
  subtotal: number;
  studentDiscountApplied: boolean;
  studentDiscountAmount: number;
  complimentaryItems: ComplimentaryItem[];
  freeCokeUnlocked: boolean;
  freeGarlicBreadUnlocked: boolean;
  freePizzaUnlocked: boolean;
  freeDeliveryUnlocked: boolean;
  deliveryCharge: number;
  baseDeliveryCharge: number;
  taxRate: number;
  taxAmount: number;
  grandTotal: number;
  nudgeMessage: string;
  progressPercent: number;
  nextMilestoneLabel: string;
}

export interface CustomerDetails {
  name: string;
  mobile: string;
  email: string;
  orderType: OrderType;
  address: string;
  landmark: string;
  city: string;
  pincode: string;
  specialInstructions: string;
  paymentMethod: 'Cash on Delivery' | 'Pay at Counter' | 'UPI on Delivery';
}

export type OrderStatus =
  | 'Received'
  | 'Preparing'
  | 'Baking'
  | 'Ready / Out for Delivery'
  | 'Completed';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  billing: BillingSummary;
  status: OrderStatus;
  paymentStatus: string;
}

export type ReservationStatus = 'Confirmed' | 'Seated' | 'Completed' | 'Cancelled';

export type SeatingArea =
  | 'Emerald Cushioned Booth'
  | 'Main Dining Table'
  | 'Window Glass Table'
  | 'Any Available Table';

export type DiningSession =
  | 'A La Carte Dining'
  | 'Student & Friends Gathering'
  | 'Jain Family Dining'
  | 'Birthday / Group Table';

export interface ReservationRecord {
  reservationId: string;
  createdAt: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  partySize: string;
  date: string;
  timeSlot: string;
  seatingArea: SeatingArea;
  diningSession: DiningSession;
  notes: string;
  status: ReservationStatus;
}

export interface SiteConfig {
  deliveryFee: number;
  taxRate: number;
  address: string;
  phone: string;
  email: string;
  openingHours: string;
  mapsUrl: string;
  weekendCampaignNote: string;
  festivalCampaignNote: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Café Interior' | 'Signature Dishes' | 'Combos & Drinks';
  src: string;
  caption: string;
}
