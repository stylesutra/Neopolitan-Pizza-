import type { BillingSummary, CartItem, ComplimentaryItem, OrderType } from '../types';

export function calculateBillingSummary(params: {
  items: CartItem[];
  orderType: OrderType;
  baseDeliveryCharge: number;
  taxRate: number;
  studentDiscountApplied?: boolean;
}): BillingSummary {
  const { items, orderType, baseDeliveryCharge, taxRate, studentDiscountApplied = false } = params;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  // Exclusive Tiered Offer Rules:
  // Tier 1: ₹300–₹499 (subtotal > 299 && subtotal <= 499) => ONLY 1 Free Coke
  // Tier 2: ₹500–₹999 (subtotal > 499 && subtotal <= 999) => ONLY 1 Free Cheesy Garlic Bread (no Coke) + Free Delivery
  // Tier 3: ₹1000+ (subtotal > 999) => ONLY 1 Free Classic Margherita Pizza (no Coke, no Garlic Bread) + Free Delivery
  const freeCokeUnlocked = subtotal > 299 && subtotal <= 499;
  const freeGarlicBreadUnlocked = subtotal > 499 && subtotal <= 999;
  const freePizzaUnlocked = subtotal > 999;
  const freeDeliveryUnlocked = subtotal > 499;

  const complimentaryItems: ComplimentaryItem[] = [];
  if (freeCokeUnlocked) {
    complimentaryItems.push({
      id: 'FREE-COKE',
      name: 'Complimentary Coke (250ml)',
      reason: 'Unlocked on orders above ₹299 (up to ₹499)',
      price: 0,
      quantity: 1,
    });
  } else if (freeGarlicBreadUnlocked) {
    complimentaryItems.push({
      id: 'FREE-GARLIC-BREAD',
      name: 'Complimentary Cheesy Garlic Bread',
      reason: 'Unlocked on orders above ₹499 (up to ₹999)',
      price: 0,
      quantity: 1,
    });
  } else if (freePizzaUnlocked) {
    complimentaryItems.push({
      id: 'FREE-PIZZA',
      name: 'Complimentary Classic Margherita Pizza',
      reason: 'Unlocked on orders above ₹999',
      price: 0,
      quantity: 1,
    });
  }

  // Offer 4: Extra 5% Off for Students
  const studentDiscountAmount =
    studentDiscountApplied && subtotal > 0 ? Math.round(subtotal * 0.05) : 0;

  const discountedSubtotal = Math.max(0, subtotal - studentDiscountAmount);

  const deliveryCharge =
    subtotal === 0 || orderType === 'takeaway' || freeDeliveryUnlocked
      ? 0
      : Math.max(0, baseDeliveryCharge);

  const normalizedTaxRate = Math.max(0, taxRate);
  const taxAmount = Math.round((discountedSubtotal * normalizedTaxRate) / 100);
  const grandTotal = discountedSubtotal + deliveryCharge + taxAmount;

  let nudgeMessage = '';
  let nextMilestoneLabel = '';
  let progressPercent = 0;

  if (subtotal === 0) {
    nudgeMessage =
      'Order above ₹299 for Free Coke, above ₹499 for Free Garlic Bread + Free Delivery, or above ₹999 for a Free Pizza.';
    nextMilestoneLabel = '₹300+ for Free Coke';
    progressPercent = 0;
  } else if (subtotal <= 299) {
    const neededForCoke = 300 - subtotal;
    nudgeMessage =
      subtotal === 299
        ? 'Add ₹1 more (orders above ₹299) to unlock your FREE Coke!'
        : `Add ₹${neededForCoke} more to unlock your FREE Coke!`;
    nextMilestoneLabel = `₹${neededForCoke} away from Free Coke`;
    progressPercent = Math.min(32, Math.max(6, Math.round((subtotal / 1000) * 100)));
  } else if (subtotal <= 499) {
    const neededForGarlicBread = 500 - subtotal;
    nudgeMessage =
      subtotal === 499
        ? 'FREE Coke unlocked! Add ₹1 more (above ₹499) for FREE Garlic Bread & FREE Delivery!'
        : `FREE Coke unlocked! Add ₹${neededForGarlicBread} more (above ₹499) for FREE Garlic Bread & FREE Delivery!`;
    nextMilestoneLabel = `₹${neededForGarlicBread} away from Free Garlic Bread + Delivery`;
    progressPercent = Math.min(64, Math.max(35, Math.round((subtotal / 1000) * 100)));
  } else if (subtotal <= 999) {
    const neededForPizza = 1000 - subtotal;
    nudgeMessage =
      subtotal === 999
        ? 'FREE Garlic Bread & Delivery unlocked! Add ₹1 more (above ₹999) to unlock a FREE Pizza!'
        : `FREE Garlic Bread & Delivery unlocked! Add ₹${neededForPizza} more for a FREE Classic Margherita Pizza!`;
    nextMilestoneLabel = `₹${neededForPizza} away from Free Pizza`;
    progressPercent = Math.min(96, Math.max(66, Math.round((subtotal / 1000) * 100)));
  } else {
    nudgeMessage = 'Top reward unlocked — FREE Classic Margherita Pizza & FREE Delivery!';
    nextMilestoneLabel = 'Free Classic Margherita Pizza + Free Delivery active';
    progressPercent = 100;
  }

  return {
    subtotal,
    studentDiscountApplied,
    studentDiscountAmount,
    complimentaryItems,
    freeCokeUnlocked,
    freeGarlicBreadUnlocked,
    freePizzaUnlocked,
    freeDeliveryUnlocked,
    deliveryCharge,
    baseDeliveryCharge,
    taxRate: normalizedTaxRate,
    taxAmount,
    grandTotal,
    nudgeMessage,
    progressPercent,
    nextMilestoneLabel,
  };
}
