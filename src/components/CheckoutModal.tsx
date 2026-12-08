import { useState } from 'react';
import { Percent, ShieldCheck, X } from 'lucide-react';
import type { BillingSummary, CartItem, CustomerDetails, OrderType } from '../types';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  billing: BillingSummary;
  orderType: OrderType;
  studentDiscountApplied: boolean;
  onToggleStudentDiscount: (apply: boolean) => void;
  onChangeOrderType: (t: OrderType) => void;
  onSubmitOrder: (customer: CustomerDetails) => void;
}

export function CheckoutModal({
  open,
  onClose,
  items,
  billing,
  orderType,
  studentDiscountApplied,
  onToggleStudentDiscount,
  onChangeOrderType,
  onSubmitOrder,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('Waghodia, Vadodara');
  const [pincode, setPincode] = useState('391760');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<CustomerDetails['paymentMethod']>('Cash on Delivery');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (orderType === 'delivery' && !address.trim()) {
      setError('Please enter a delivery address.');
      return;
    }
    setError('');
    onSubmitOrder({
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      orderType,
      address: orderType === 'delivery' ? address.trim() : 'Counter Pickup — Waghodia Road',
      landmark: landmark.trim(),
      city: city.trim() || 'Waghodia',
      pincode: pincode.trim() || '391760',
      specialInstructions: specialInstructions.trim(),
      paymentMethod,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Order Checkout"
    >
      <div className="fixed inset-0 bg-[#120E0C]/75 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#FAF6EE] text-[#1C1B19] rounded-2xl shadow-2xl border border-[#1C1B19]/15">
        <div className="sticky top-0 z-10 bg-[#120E0C] text-[#FAF6EE] px-5 sm:px-6 py-4 border-b border-[#E0B45C]/25 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white leading-none">
              Complete Your Order
            </h2>
            <p className="text-xs text-[#FAF6EE]/75 mt-1">
              Enter your delivery or pickup details below to confirm and generate your invoice.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-[#B82925] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} name="orderCheckoutForm" className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-4">
            <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-full border border-[#1C1B19]/12">
              <button
                type="button"
                onClick={() => onChangeOrderType('delivery')}
                className={`py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  orderType === 'delivery'
                    ? 'bg-[#B82925] text-white'
                    : 'text-[#1C1B19]/70 hover:text-[#1C1B19]'
                }`}
              >
                Home Delivery
              </button>
              <button
                type="button"
                onClick={() => onChangeOrderType('takeaway')}
                className={`py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  orderType === 'takeaway'
                    ? 'bg-[#B82925] text-white'
                    : 'text-[#1C1B19]/70 hover:text-[#1C1B19]'
                }`}
              >
                Takeaway Pickup
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                  Customer Name *
                </label>
                <input
                  id="checkout-name"
                  name="customerName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                />
              </div>
              <div>
                <label htmlFor="checkout-mobile" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                  Mobile Number *
                </label>
                <input
                  id="checkout-mobile"
                  name="customerMobile"
                  type="tel"
                  required
                  minLength={10}
                  maxLength={15}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm tabular-nums focus:outline-none focus:border-[#B82925]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-email" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                Email Address (Optional)
              </label>
              <input
                id="checkout-email"
                name="customerEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
              />
            </div>

            {orderType === 'delivery' && (
              <>
                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                    Delivery Address *
                  </label>
                  <input
                    id="checkout-address"
                    name="deliveryAddress"
                    type="text"
                    required
                    minLength={5}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Hostel / Flat / Street address"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="checkout-landmark" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                      Landmark
                    </label>
                    <input
                      id="checkout-landmark"
                      name="landmark"
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="Opp. Sumandeep"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-city" className="block text-xs font-semibold text-[#1C1B19] mb-1">City</label>
                    <input
                      id="checkout-city"
                      name="city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-pincode" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                      Pincode
                    </label>
                    <input
                      id="checkout-pincode"
                      name="pincode"
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C1B19]/15 text-sm tabular-nums focus:outline-none focus:border-[#B82925]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="checkout-instructions" className="block text-xs font-semibold text-[#1C1B19] mb-1">
                Special Cooking / Delivery Instructions
              </label>
              <textarea
                id="checkout-instructions"
                name="specialInstructions"
                rows={2}
                maxLength={280}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Jain preparation note, extra oregano, gate instructions..."
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#1C1B19]/15 text-sm focus:outline-none focus:border-[#B82925]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1C1B19] mb-1.5">
                Payment Method
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(['Cash on Delivery', 'Pay at Counter', 'UPI on Delivery'] as const).map(
                  (method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#120E0C] text-[#E0B45C] border-[#120E0C]'
                          : 'bg-white text-[#1C1B19] border-[#1C1B19]/15 hover:border-[#1C1B19]/40'
                      }`}
                    >
                      {method}
                    </button>
                  )
                )}
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-[#B82925] bg-[#B82925]/10 border border-[#B82925]/25 px-3 py-2 rounded-xl">
                {error}
              </p>
            )}
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-[#1C1B19]/12 shadow-xs h-fit space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#1C1B19]">Order Summary</h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 text-xs">
              {items.map((item) => (
                <div key={item.cartKey} className="flex justify-between gap-2">
                  <span className="text-[#1C1B19]/85 font-medium">
                    {item.quantity} × {item.name}
                    {item.variantLabel ? ` (${item.variantLabel})` : ''}
                    {item.jainPreparation ? ' · Jain' : ''}
                  </span>
                  <span className="tabular-nums font-bold text-[#1C1B19] shrink-0">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}
              {billing.complimentaryItems.map((freeItem) => (
                <div
                  key={freeItem.id}
                  className="flex justify-between gap-2 text-[#59634A] font-semibold"
                >
                  <span>1 × {freeItem.name}</span>
                  <span className="tabular-nums shrink-0">₹0 (FREE)</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-[#FFF9ED] border border-[#E0B45C]/50 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <Percent className="w-3.5 h-3.5 text-[#59634A] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-[#1C1B19]">Student Extra 5% Off</span>
              </div>
              <button
                type="button"
                onClick={() => onToggleStudentDiscount(!studentDiscountApplied)}
                className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                  studentDiscountApplied
                    ? 'bg-[#59634A] text-white'
                    : 'bg-[#120E0C] text-[#E0B45C]'
                }`}
              >
                {studentDiscountApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </div>

            <div className="pt-3 border-t border-[#1C1B19]/10 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1C1B19]/75">
                <span>Subtotal</span>
                <span className="tabular-nums font-semibold">₹{billing.subtotal}</span>
              </div>
              {billing.studentDiscountAmount > 0 && (
                <div className="flex justify-between text-[#59634A] font-semibold">
                  <span>Student Offer (Extra 5% Off)</span>
                  <span className="tabular-nums">-₹{billing.studentDiscountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#1C1B19]/75">
                <span>Delivery</span>
                <span className="tabular-nums font-semibold">
                  {billing.deliveryCharge === 0 ? 'FREE (₹0)' : `₹${billing.deliveryCharge}`}
                </span>
              </div>
              {billing.taxRate > 0 && (
                <div className="flex justify-between text-[#1C1B19]/75">
                  <span>Tax ({billing.taxRate}%)</span>
                  <span className="tabular-nums">₹{billing.taxAmount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#1C1B19]/12 flex justify-between items-baseline">
                <span className="font-serif text-lg font-bold">Total Payable</span>
                <span className="text-xl font-bold text-[#B82925] tabular-nums">
                  ₹{billing.grandTotal}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-md cursor-pointer"
            >
              Place Order &amp; Generate Bill
            </button>

            <p className="flex items-start gap-2 text-[11px] text-[#1C1B19]/65 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#59634A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Applies one automatic complimentary item per order (Free Coke &gt; ₹299, Free Garlic
                Bread &gt; ₹499, or Free Pizza &gt; ₹999), Extra 5% Off for Students (STUDENT5), and
                instant PDF invoice.
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
