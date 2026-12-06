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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Order Checkout"
    >
      <div className="fixed inset-0 bg-[#20201E]/70 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F7F1E7] rounded-2xl shadow-2xl border border-[#20201E]/15">
        <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-[#20201E]/10 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#20201E]">Complete Your Order</h2>
            <p className="text-xs text-[#20201E]/65 mt-0.5">
              Enter your delivery or pickup details below to confirm and generate your invoice.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#20201E]/70 hover:bg-[#F7F1E7]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Customer Details Form */}
          <div className="lg:col-span-3 space-y-4">
            <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-xl border border-[#20201E]/10">
              <button
                type="button"
                onClick={() => onChangeOrderType('delivery')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                  orderType === 'delivery'
                    ? 'bg-[#20201E] text-white'
                    : 'text-[#20201E]/70 hover:text-[#20201E]'
                }`}
              >
                Home Delivery
              </button>
              <button
                type="button"
                onClick={() => onChangeOrderType('takeaway')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                  orderType === 'takeaway'
                    ? 'bg-[#20201E] text-white'
                    : 'text-[#20201E]/70 hover:text-[#20201E]'
                }`}
              >
                Takeaway Pickup
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#20201E] mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm focus:outline-none focus:border-[#B83A2D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#20201E] mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm tabular-nums focus:outline-none focus:border-[#B83A2D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm focus:outline-none focus:border-[#B83A2D]"
              />
            </div>

            {orderType === 'delivery' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#20201E] mb-1">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Hostel / Flat / Street address"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm focus:outline-none focus:border-[#B83A2D]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#20201E] mb-1">
                      Landmark
                    </label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="Opp. Sumandeep"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm focus:outline-none focus:border-[#B83A2D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#20201E] mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm focus:outline-none focus:border-[#B83A2D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#20201E] mb-1">
                      Pincode
                    </label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#20201E]/15 text-sm tabular-nums focus:outline-none focus:border-[#B83A2D]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Special Cooking / Delivery Instructions
              </label>
              <textarea
                rows={2}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Jain preparation note, extra oregano, gate instructions..."
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#20201E]/15 text-sm focus:outline-none focus:border-[#B83A2D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1.5">
                Payment Method
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(['Cash on Delivery', 'Pay at Counter', 'UPI on Delivery'] as const).map(
                  (method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium text-left transition-colors ${
                        paymentMethod === method
                          ? 'bg-[#20201E] text-white border-[#20201E]'
                          : 'bg-white text-[#20201E] border-[#20201E]/15 hover:border-[#20201E]/40'
                      }`}
                    >
                      {method}
                    </button>
                  )
                )}
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-[#B83A2D] bg-[#B83A2D]/10 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-2 bg-white rounded-xl p-5 border border-[#20201E]/10 h-fit space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#20201E]">Order Summary</h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 text-xs">
              {items.map((item) => (
                <div key={item.cartKey} className="flex justify-between gap-2">
                  <span className="text-[#20201E]/85">
                    {item.quantity} × {item.name}
                    {item.variantLabel ? ` (${item.variantLabel})` : ''}
                    {item.jainPreparation ? ' · Jain' : ''}
                  </span>
                  <span className="tabular-nums font-semibold text-[#20201E] shrink-0">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}
              {billing.complimentaryItems.map((freeItem) => (
                <div
                  key={freeItem.id}
                  className="flex justify-between gap-2 text-[#59634A] font-medium"
                >
                  <span>1 × {freeItem.name}</span>
                  <span className="tabular-nums shrink-0">₹0 (FREE)</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-[#F7F1E7] border border-[#20201E]/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <Percent className="w-3.5 h-3.5 text-[#59634A] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-[#20201E]">Student Extra 5% Off</span>
              </div>
              <button
                type="button"
                onClick={() => onToggleStudentDiscount(!studentDiscountApplied)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                  studentDiscountApplied
                    ? 'bg-[#59634A] text-white'
                    : 'bg-white border border-[#20201E]/15 text-[#20201E]'
                }`}
              >
                {studentDiscountApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </div>

            <div className="pt-3 border-t border-[#20201E]/10 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#20201E]/75">
                <span>Subtotal</span>
                <span className="tabular-nums">₹{billing.subtotal}</span>
              </div>
              {billing.studentDiscountAmount > 0 && (
                <div className="flex justify-between text-[#59634A] font-medium">
                  <span>Student Offer (Extra 5% Off)</span>
                  <span className="tabular-nums">-₹{billing.studentDiscountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#20201E]/75">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {billing.deliveryCharge === 0 ? 'FREE (₹0)' : `₹${billing.deliveryCharge}`}
                </span>
              </div>
              {billing.taxRate > 0 && (
                <div className="flex justify-between text-[#20201E]/75">
                  <span>Tax ({billing.taxRate}%)</span>
                  <span className="tabular-nums">₹{billing.taxAmount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#20201E]/10 flex justify-between font-bold text-base">
                <span>Total Payable</span>
                <span className="text-[#B83A2D] tabular-nums">₹{billing.grandTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#B83A2D] text-white text-sm font-semibold hover:bg-[#9E2F23] transition-colors"
            >
              Place Order & Generate Bill
            </button>

            <p className="flex items-start gap-2 text-[11px] text-[#20201E]/60 leading-relaxed">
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
