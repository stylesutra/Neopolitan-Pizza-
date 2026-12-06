import { Gift, Minus, Percent, Plus, ShoppingBag, Trash2, Truck, Store, X } from 'lucide-react';
import type { BillingSummary, CartItem, OrderType } from '../types';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  billing: BillingSummary;
  orderType: OrderType;
  studentDiscountApplied: boolean;
  onToggleStudentDiscount: (apply: boolean) => void;
  onChangeOrderType: (type: OrderType) => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
  onExploreMenu: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  billing,
  orderType,
  studentDiscountApplied,
  onToggleStudentDiscount,
  onChangeOrderType,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onExploreMenu,
}: CartDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end no-print" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-[#20201E]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#F7F1E7] h-full flex flex-col shadow-2xl border-l border-[#20201E]/10">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-white border-b border-[#20201E]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B83A2D]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-[#20201E]">Your Order Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#20201E]/70 hover:bg-[#F7F1E7] hover:text-[#20201E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Automatic Offer Progress Banner */}
        <div className="px-5 py-3.5 bg-[#20201E] text-[#F7F1E7]">
          <div className="flex items-start gap-2.5">
            <Gift className="w-4 h-4 text-[#C5A36A] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium leading-relaxed text-[#F7F1E7]">
                {billing.nudgeMessage}
              </p>
              <div className="mt-2 h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C5A36A] transition-all duration-300"
                  style={{ width: `${billing.progressPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-[#F7F1E7]/75 tabular-nums">
                <span>&gt;₹299: Coke</span>
                <span>&gt;₹499: Garlic Bread</span>
                <span>&gt;₹999: Pizza</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Mode Switcher */}
        <div className="px-5 pt-3">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#20201E]/5 rounded-lg">
            <button
              type="button"
              onClick={() => onChangeOrderType('delivery')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition-colors ${
                orderType === 'delivery'
                  ? 'bg-white text-[#20201E] shadow-xs'
                  : 'text-[#20201E]/70 hover:text-[#20201E]'
              }`}
            >
              <Truck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Delivery</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeOrderType('takeaway')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition-colors ${
                orderType === 'takeaway'
                  ? 'bg-white text-[#20201E] shadow-xs'
                  : 'text-[#20201E]/70 hover:text-[#20201E]'
              }`}
            >
              <Store className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Takeaway Pickup</span>
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="py-14 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-white border border-[#20201E]/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#B83A2D]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#20201E]">
                Your bag is currently empty
              </h3>
              <p className="mt-1.5 text-sm text-[#20201E]/70 max-w-xs mx-auto">
                Explore our menu to unlock Free Coke above ₹299, Free Garlic Bread &amp; Delivery
                above ₹499, or a Free Pizza above ₹999.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMenu();
                }}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#B83A2D] text-white text-sm font-medium hover:bg-[#9E2F23] transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="bg-white rounded-xl p-3 border border-[#20201E]/10 flex gap-3 items-start"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#EAE2D3]">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#20201E] leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#20201E]/65 mt-0.5">
                          {item.variantLabel || item.category}
                          {item.jainPreparation ? ' · Jain Prep' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#20201E]/45 hover:text-[#B83A2D] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#20201E]/15 rounded-lg bg-[#F7F1E7]/50">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#20201E] hover:bg-white rounded-l-lg"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#20201E] hover:bg-white rounded-r-lg"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="text-sm font-semibold text-[#20201E]">
                          ₹{item.unitPrice * item.quantity}
                        </span>
                        {item.quantity > 1 && (
                          <span className="block text-[11px] text-[#20201E]/55">
                            ₹{item.unitPrice} each
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Complimentary Items Automatically Applied */}
              {billing.complimentaryItems.length > 0 && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold text-[#59634A] uppercase tracking-wide">
                    Complimentary Offers Applied
                  </p>
                  {billing.complimentaryItems.map((freeItem) => (
                    <div
                      key={freeItem.id}
                      className="bg-[#59634A]/10 border border-[#59634A]/25 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#20201E]">{freeItem.name}</p>
                        <p className="text-xs text-[#59634A]">{freeItem.reason}</p>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <span className="text-sm font-bold text-[#59634A]">₹0</span>
                        <span className="block text-[11px] text-[#59634A]">FREE</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Student Discount: Extra 5% Off */}
              <div className="bg-white rounded-xl p-3 border border-[#20201E]/10 flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Percent className="w-4 h-4 text-[#59634A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#20201E]">
                      Student Offer · Extra 5% Off
                    </p>
                    <p className="text-[11px] text-[#20201E]/65">
                      Code STUDENT5 — extra 5% off for students
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleStudentDiscount(!studentDiscountApplied)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                    studentDiscountApplied
                      ? 'bg-[#59634A] text-white'
                      : 'bg-[#F7F1E7] text-[#20201E] border border-[#20201E]/15 hover:border-[#59634A]'
                  }`}
                >
                  {studentDiscountApplied ? 'Applied ✓' : 'Apply 5%'}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Bill Summary & Checkout Trigger */}
        {items.length > 0 && (
          <div className="bg-white border-t border-[#20201E]/10 px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#20201E]/75">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#20201E]">₹{billing.subtotal}</span>
              </div>
              {billing.studentDiscountAmount > 0 && (
                <div className="flex justify-between text-[#59634A] font-medium">
                  <span>Student Offer (Extra 5% Off)</span>
                  <span className="tabular-nums">-₹{billing.studentDiscountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#20201E]/75">
                <span>
                  {orderType === 'takeaway'
                    ? 'Delivery Fee (Takeaway)'
                    : billing.freeDeliveryUnlocked
                    ? 'Delivery Fee (Free Offer > ₹499)'
                    : 'Delivery Fee'}
                </span>
                <span
                  className={`tabular-nums font-medium ${
                    billing.deliveryCharge === 0 ? 'text-[#59634A]' : 'text-[#20201E]'
                  }`}
                >
                  {billing.deliveryCharge === 0 ? 'FREE (₹0)' : `₹${billing.deliveryCharge}`}
                </span>
              </div>
              {billing.taxRate > 0 && (
                <div className="flex justify-between text-[#20201E]/75">
                  <span>Configured Tax ({billing.taxRate}%)</span>
                  <span className="tabular-nums font-medium text-[#20201E]">
                    ₹{billing.taxAmount}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-[#20201E]/10 flex justify-between items-baseline">
                <span className="font-semibold text-[#20201E]">Payable Total</span>
                <span className="text-xl font-bold text-[#B83A2D] tabular-nums">
                  ₹{billing.grandTotal}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3 px-4 rounded-xl bg-[#B83A2D] text-white text-sm font-semibold hover:bg-[#9E2F23] transition-colors"
            >
              Proceed to Checkout · ₹{billing.grandTotal}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
