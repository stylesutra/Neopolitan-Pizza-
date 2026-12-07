import { Gift, Minus, Percent, Plus, ShoppingBag, Store, Trash2, Truck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#120E0C]/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="relative z-10 w-full max-w-md bg-[#FAF6EE] text-[#1C1B19] h-full flex flex-col shadow-2xl border-l border-[#1C1B19]/15"
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#120E0C] text-[#FAF6EE] border-b border-[#E0B45C]/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E0B45C]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-white">Your Order Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-[#B82925] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Automatic Offer Progress Banner */}
        <div className="px-5 py-3.5 bg-[#1E1815] text-[#FAF6EE] border-b border-white/10">
          <div className="flex items-start gap-2.5">
            <Gift className="w-4 h-4 text-[#E0B45C] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium leading-relaxed text-[#FAF6EE]/90">
                {billing.nudgeMessage}
              </p>
              <div className="mt-2 h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E0B45C] transition-all duration-300"
                  style={{ width: `${billing.progressPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-[#E0B45C] font-semibold tabular-nums">
                <span>&gt;₹299: Coke</span>
                <span>&gt;₹499: Garlic Bread</span>
                <span>&gt;₹999: Pizza</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Mode Switcher */}
        <div className="px-5 pt-3">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-white border border-[#1C1B19]/12 rounded-full">
            <button
              type="button"
              onClick={() => onChangeOrderType('delivery')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                orderType === 'delivery'
                  ? 'bg-[#B82925] text-white'
                  : 'text-[#1C1B19]/70 hover:text-[#1C1B19]'
              }`}
            >
              <Truck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Delivery</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeOrderType('takeaway')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                orderType === 'takeaway'
                  ? 'bg-[#B82925] text-white'
                  : 'text-[#1C1B19]/70 hover:text-[#1C1B19]'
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
            <div className="py-12 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-white border border-[#1C1B19]/10 shadow-sm flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#B82925]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1C1B19]">Your Bag Is Empty</h3>
              <p className="mt-1.5 text-sm text-[#1C1B19]/70 max-w-xs mx-auto leading-relaxed">
                Explore our menu to unlock Free Coke above ₹299, Free Garlic Bread &amp; Delivery
                above ₹499, or a Free Pizza above ₹999.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMenu();
                }}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    layout
                    key={item.cartKey}
                    initial={{ opacity: 0, x: 18, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 24, scale: 0.94 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-2xl p-3 border border-[#1C1B19]/12 shadow-xs flex gap-3 items-start"
                  >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#EAE2D3]">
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
                        <h3 className="font-serif text-base font-bold leading-snug text-[#1C1B19]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#1C1B19]/60 mt-0.5">
                          {item.variantLabel || item.category}
                          {item.jainPreparation ? ' · Jain Prep' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#1C1B19]/45 hover:text-[#B82925] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#1C1B19]/15 rounded-full bg-[#FAF6EE]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#1C1B19] hover:bg-[#E0B45C]/40 rounded-l-full cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#1C1B19] hover:bg-[#E0B45C]/40 rounded-r-full cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="text-sm font-bold text-[#1C1B19]">
                          ₹{item.unitPrice * item.quantity}
                        </span>
                        {item.quantity > 1 && (
                          <span className="block text-[11px] text-[#1C1B19]/55">
                            ₹{item.unitPrice} each
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              </AnimatePresence>

              {/* Complimentary Items Automatically Applied */}
              {billing.complimentaryItems.length > 0 && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#59634A]">
                    Complimentary Offers Applied
                  </p>
                  {billing.complimentaryItems.map((freeItem) => (
                    <div
                      key={freeItem.id}
                      className="bg-[#FFF9ED] border border-[#E0B45C]/65 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#1C1B19]">{freeItem.name}</p>
                        <p className="text-xs text-[#1C1B19]/70">{freeItem.reason}</p>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <span className="text-sm font-bold text-[#59634A]">₹0</span>
                        <span className="block text-[10px] font-bold uppercase text-[#59634A]">
                          FREE
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Student Discount: Extra 5% Off */}
              <div className="bg-white rounded-xl p-3.5 border border-[#1C1B19]/12 flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Percent className="w-4 h-4 text-[#59634A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#1C1B19]">
                      Student Offer · Extra 5% Off
                    </p>
                    <p className="text-[11px] text-[#1C1B19]/60">Code STUDENT5 — extra 5% off</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleStudentDiscount(!studentDiscountApplied)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                    studentDiscountApplied
                      ? 'bg-[#59634A] text-white'
                      : 'bg-[#120E0C] text-[#E0B45C] hover:bg-[#B82925] hover:text-white'
                  }`}
                >
                  {studentDiscountApplied ? 'Applied ✓' : 'Apply 5%'}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Bill Summary */}
        {items.length > 0 && (
          <div className="bg-white border-t border-[#1C1B19]/12 px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1C1B19]/75">
                <span>Subtotal</span>
                <span className="tabular-nums font-semibold text-[#1C1B19]">
                  ₹{billing.subtotal}
                </span>
              </div>
              {billing.studentDiscountAmount > 0 && (
                <div className="flex justify-between text-[#59634A] font-semibold">
                  <span>Student Offer (Extra 5% Off)</span>
                  <span className="tabular-nums">-₹{billing.studentDiscountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#1C1B19]/75">
                <span>
                  {orderType === 'takeaway'
                    ? 'Delivery Fee (Takeaway)'
                    : billing.freeDeliveryUnlocked
                    ? 'Delivery Fee (Free Offer > ₹499)'
                    : 'Delivery Fee'}
                </span>
                <span
                  className={`tabular-nums font-semibold ${
                    billing.deliveryCharge === 0 ? 'text-[#59634A]' : 'text-[#1C1B19]'
                  }`}
                >
                  {billing.deliveryCharge === 0 ? 'FREE (₹0)' : `₹${billing.deliveryCharge}`}
                </span>
              </div>
              {billing.taxRate > 0 && (
                <div className="flex justify-between text-[#1C1B19]/75">
                  <span>Configured Tax ({billing.taxRate}%)</span>
                  <span className="tabular-nums font-semibold text-[#1C1B19]">
                    ₹{billing.taxAmount}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-[#1C1B19]/12 flex justify-between items-baseline">
                <span className="font-serif text-lg font-bold text-[#1C1B19]">Payable Total</span>
                <span className="text-xl font-bold text-[#B82925] tabular-nums">
                  ₹{billing.grandTotal}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3 px-4 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-md cursor-pointer"
            >
              Proceed to Checkout · ₹{billing.grandTotal}
            </button>
          </div>
        )}
      </motion.aside>
    </div>
  );
}
