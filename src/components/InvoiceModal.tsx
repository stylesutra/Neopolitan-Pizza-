import { CheckCircle2, Download, Printer, X } from 'lucide-react';
import type { OrderRecord, SiteConfig } from '../types';
import { downloadOrderInvoicePdf } from '../utils/pdfInvoice';

interface InvoiceModalProps {
  order: OrderRecord | null;
  config: SiteConfig;
  onClose: () => void;
}

export function InvoiceModal({ order, config, onClose }: InvoiceModalProps) {
  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Order Invoice"
    >
      <div className="fixed inset-0 bg-[#20201E]/75 backdrop-blur-xs no-print" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#20201E]/15">
        {/* Action Bar (hidden on print) */}
        <div className="sticky top-0 z-10 bg-[#F7F1E7] px-6 py-3.5 border-b border-[#20201E]/10 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2 text-[#59634A]">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span className="text-sm font-semibold">
              Order Confirmed · #{order.orderNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => downloadOrderInvoicePdf(order, config)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B83A2D] text-white text-xs font-semibold hover:bg-[#9E2F23] transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF Invoice</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#20201E] text-white text-xs font-semibold hover:bg-[#353532] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print Bill</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#20201E]/70 hover:bg-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Restaurant Invoice */}
        <div id="printable-invoice" className="p-6 sm:p-8 space-y-6 text-[#20201E]">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#20201E]/15">
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#20201E]">
                Neopolitan Pizza
              </h2>
              <p className="text-xs text-[#C5A36A] font-semibold uppercase tracking-wider mt-0.5">
                Premium Dining · Waghodia Road
              </p>
              <p className="text-xs text-[#20201E]/70 mt-2 max-w-sm leading-relaxed">
                {config.address}
              </p>
              <p className="text-xs text-[#20201E]/70 mt-1 tabular-nums">
                Phone: {config.phone} · Hours: {config.openingHours}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B83A2D]">
                Tax / Order Invoice
              </p>
              <p className="text-base font-bold tabular-nums mt-0.5">#{order.orderNumber}</p>
              <p className="text-xs text-[#20201E]/65 mt-1 tabular-nums">
                {new Date(order.createdAt).toLocaleString('en-IN')}
              </p>
              <p className="text-xs font-medium text-[#59634A] mt-1">
                Status: {order.status}
              </p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#F7F1E7]/70 p-4 rounded-xl border border-[#20201E]/10">
            <div className="space-y-1">
              <p className="font-semibold text-[#20201E]/60 uppercase tracking-wider">Billed To</p>
              <p className="text-sm font-semibold text-[#20201E]">{order.customer.name}</p>
              <p className="tabular-nums text-[#20201E]/80">Mobile: {order.customer.mobile}</p>
              {order.customer.email && (
                <p className="text-[#20201E]/80">Email: {order.customer.email}</p>
              )}
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-[#20201E]/60 uppercase tracking-wider">
                Fulfilment & Payment
              </p>
              <p className="font-medium text-[#20201E]">
                {order.customer.orderType === 'delivery' ? 'Home Delivery' : 'Takeaway Pickup'}
              </p>
              <p className="text-[#20201E]/80">
                {order.customer.orderType === 'delivery'
                  ? `${order.customer.address}${order.customer.landmark ? `, Near ${order.customer.landmark}` : ''}, ${order.customer.city} - ${order.customer.pincode}`
                  : 'Pickup at Waghodia Road Counter'}
              </p>
              <p className="text-[#20201E]/80">Payment: {order.paymentStatus}</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#20201E]/15 text-xs text-[#20201E]/60 uppercase">
                  <th className="py-2.5 text-left font-semibold">Item Description</th>
                  <th className="py-2.5 text-right font-semibold">Qty</th>
                  <th className="py-2.5 text-right font-semibold">Unit Price</th>
                  <th className="py-2.5 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#20201E]/10 tabular-nums">
                {order.items.map((item) => (
                  <tr key={item.cartKey}>
                    <td className="py-3 pr-3">
                      <p className="font-medium text-[#20201E]">{item.name}</p>
                      {(item.variantLabel || item.jainPreparation) && (
                        <p className="text-xs text-[#20201E]/60">
                          {item.variantLabel}
                          {item.jainPreparation ? ' · Jain Preparation' : ''}
                        </p>
                      )}
                    </td>
                    <td className="py-3 text-right">{item.quantity}</td>
                    <td className="py-3 text-right">₹{item.unitPrice}</td>
                    <td className="py-3 text-right font-semibold">
                      ₹{item.unitPrice * item.quantity}
                    </td>
                  </tr>
                ))}

                {order.billing.complimentaryItems.map((freeItem) => (
                  <tr key={freeItem.id} className="bg-[#59634A]/5 text-[#59634A]">
                    <td className="py-3 pr-3">
                      <p className="font-semibold">{freeItem.name}</p>
                      <p className="text-xs">{freeItem.reason}</p>
                    </td>
                    <td className="py-3 text-right">{freeItem.quantity}</td>
                    <td className="py-3 text-right">FREE</td>
                    <td className="py-3 text-right font-bold">₹0</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full sm:w-72 space-y-2 text-sm tabular-nums pt-2 border-t border-[#20201E]/15">
              <div className="flex justify-between text-[#20201E]/75">
                <span>Subtotal</span>
                <span>₹{order.billing.subtotal}</span>
              </div>
              {order.billing.studentDiscountAmount > 0 && (
                <div className="flex justify-between text-[#59634A] font-medium">
                  <span>Student Offer (Extra 5% Off)</span>
                  <span>-₹{order.billing.studentDiscountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#20201E]/75">
                <span>
                  {order.customer.orderType === 'takeaway'
                    ? 'Delivery (Takeaway)'
                    : order.billing.freeDeliveryUnlocked
                    ? 'Delivery (Free > ₹499)'
                    : 'Delivery Charge'}
                </span>
                <span className={order.billing.deliveryCharge === 0 ? 'text-[#59634A] font-medium' : ''}>
                  {order.billing.deliveryCharge === 0 ? 'FREE (₹0)' : `₹${order.billing.deliveryCharge}`}
                </span>
              </div>
              {billingTaxRow(order)}
              <div className="pt-2.5 border-t border-[#20201E] flex justify-between items-baseline text-base font-bold">
                <span>Grand Total</span>
                <span className="text-lg text-[#B83A2D]">₹{order.billing.grandTotal}</span>
              </div>
            </div>
          </div>

          {order.customer.specialInstructions && (
            <div className="text-xs text-[#20201E]/75 bg-[#F7F1E7] p-3 rounded-lg">
              <span className="font-semibold text-[#20201E]">Kitchen Note: </span>
              {order.customer.specialInstructions}
            </div>
          )}

          {/* Student Special Offer Notice */}
          <div className="p-4 rounded-xl bg-[#59634A]/10 border border-[#59634A]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <p className="font-semibold text-[#59634A] uppercase tracking-wider">
                Student Special · Extra 5% Off
              </p>
              <p className="text-[#20201E]/80 mt-0.5">
                College students enjoy an extra 5% off on dine-in & online orders at Waghodia Road
                with code <strong className="text-[#20201E]">STUDENT5</strong>.
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-[#59634A] text-white font-mono font-bold shrink-0 w-fit">
              STUDENT5
            </span>
          </div>

          <p className="text-[11px] text-[#20201E]/55 pt-3 border-t border-[#20201E]/10 text-center">
            Thank you for ordering from Neopolitan Pizza, Waghodia Road
          </p>
        </div>
      </div>
    </div>
  );
}

function billingTaxRow(order: OrderRecord) {
  if (order.billing.taxRate <= 0) return null;
  return (
    <div className="flex justify-between text-[#20201E]/75">
      <span>Tax ({order.billing.taxRate}%)</span>
      <span>₹{order.billing.taxAmount}</span>
    </div>
  );
}
