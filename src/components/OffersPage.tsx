import { CheckCircle2, Gift, GraduationCap, Pizza, Sparkles, Tag } from 'lucide-react';
import type { BillingSummary, PageRoute, SiteConfig } from '../types';
import { CONFIRMED_MENU_DEALS } from '../data/restaurantData';
import { ProductVisual } from './ProductVisual';

interface OffersPageProps {
  billing: BillingSummary;
  config: SiteConfig;
  studentDiscountApplied: boolean;
  onToggleStudentDiscount: (apply: boolean) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenCart: () => void;
}

export function OffersPage({
  billing,
  config,
  studentDiscountApplied,
  onToggleStudentDiscount,
  onNavigate,
  onOpenCart,
}: OffersPageProps) {
  return (
    <div className="bg-[#FAF6EE] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1C1B19]/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83A2D]">
              Online, Takeaway & Student Offers
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-[#1C1B19] leading-tight">
              Special Offers & Student Combos
            </h1>
            <p className="mt-3 text-base text-[#1C1B19]/75 leading-relaxed">
              Every online order automatically unlocks a complimentary dish as your subtotal crosses
              ₹299, ₹499, and ₹999 — higher tiers replace the previous free item, and orders above
              ₹499 enjoy Free Delivery. College students also save an Extra 5% Off.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#1C1B19]/10 w-full lg:w-auto lg:min-w-[300px] shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#1C1B19]/60">
              <span>Current Bag Subtotal</span>
              <span className="font-mono">Live Cart</span>
            </div>
            <p className="text-3xl font-bold text-[#1C1B19] tabular-nums mt-1">
              ₹{billing.subtotal}
            </p>
            <p className="text-xs font-medium text-[#59634A] mt-1.5 leading-relaxed">
              {billing.nudgeMessage}
            </p>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-3.5 w-full py-2.5 px-4 rounded-xl bg-[#1C1B19] text-white text-xs font-semibold hover:bg-[#B83A2D] transition-colors"
            >
              Open Order Bag
            </button>
          </div>
        </div>

        {/* 3 Exclusive Threshold Tiers + Offer 4: Extra 5% Off for Students */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#1C1B19]/10 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#B83A2D]/10 text-[#B83A2D] flex items-center justify-center">
                <Gift className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#B83A2D] tabular-nums">
                Offer 01 · Above ₹299
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1B19]">
                1 FREE Coke (250ml)
              </h2>
              <p className="mt-2.5 text-sm text-[#1C1B19]/75 leading-relaxed">
                Applies automatically at ₹0 on orders above ₹299 up to ₹499. Upgraded to Garlic Bread
                above ₹499.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#1C1B19]/10 flex items-center justify-between text-xs font-semibold">
              <span className="text-[#1C1B19]/65">Status in Bag</span>
              <span
                className={
                  billing.freeCokeUnlocked
                    ? 'text-[#59634A]'
                    : billing.subtotal > 499
                    ? 'text-[#8F6E35]'
                    : 'text-[#1C1B19]/55'
                }
              >
                {billing.freeCokeUnlocked
                  ? 'Active Tier (₹0)'
                  : billing.subtotal > 499
                  ? 'Upgraded Tier'
                  : 'Needs > ₹299'}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#1C1B19]/10 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#C5A36A]/20 text-[#8F6E35] flex items-center justify-center">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#8F6E35] tabular-nums">
                Offer 02 · Above ₹499
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1B19]">
                1 FREE Garlic Bread + Delivery
              </h2>
              <p className="mt-2.5 text-sm text-[#1C1B19]/75 leading-relaxed">
                Orders above ₹499 up to ₹999 receive FREE Cheesy Garlic Bread only (instead of Coke)
                plus FREE Delivery.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#1C1B19]/10 flex items-center justify-between text-xs font-semibold">
              <span className="text-[#1C1B19]/65">Status in Bag</span>
              <span
                className={
                  billing.freeGarlicBreadUnlocked
                    ? 'text-[#59634A]'
                    : billing.freePizzaUnlocked
                    ? 'text-[#8F6E35]'
                    : 'text-[#1C1B19]/55'
                }
              >
                {billing.freeGarlicBreadUnlocked
                  ? 'Active Tier (₹0)'
                  : billing.freePizzaUnlocked
                  ? 'Upgraded to Pizza'
                  : 'Needs > ₹499'}
              </span>
            </div>
          </div>

          <div className="bg-[#1C1B19] text-white rounded-2xl p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#C5A36A] text-[#1C1B19] flex items-center justify-center">
                <Pizza className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#C5A36A] tabular-nums">
                Offer 03 · Above ₹999
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                1 FREE Pizza + Delivery
              </h2>
              <p className="mt-2.5 text-sm text-[#FAF6EE]/80 leading-relaxed">
                Orders above ₹999 upgrade to a complimentary Classic Margherita Pizza only (replaces
                Coke &amp; Garlic Bread) plus FREE Delivery.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold">
              <span className="text-white/65">Status in Bag</span>
              <span className={billing.freePizzaUnlocked ? 'text-[#C5A36A]' : 'text-white/60'}>
                {billing.freePizzaUnlocked ? 'Active Tier (₹0)' : 'Needs > ₹999'}
              </span>
            </div>
          </div>

          {/* Offer 4: Extra 5% Off for Students */}
          <div className="bg-[#59634A] text-white rounded-2xl p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div>
              <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#FAF6EE]/90">
                Offer 04 · Student Special
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                Extra 5% Off for Students
              </h2>
              <p className="mt-2.5 text-sm text-[#FAF6EE]/85 leading-relaxed">
                Available to college &amp; university students with code{' '}
                <strong className="text-white">STUDENT5</strong>. Stacks with your active
                complimentary order tier.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-white/15 space-y-2.5">
              <button
                type="button"
                onClick={() => onToggleStudentDiscount(!studentDiscountApplied)}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors ${
                  studentDiscountApplied
                    ? 'bg-[#C5A36A] text-[#1C1B19]'
                    : 'bg-white text-[#1C1B19] hover:bg-[#FAF6EE]'
                }`}
              >
                {studentDiscountApplied
                  ? 'Student Offer (Extra 5% Off) Applied ✓'
                  : 'Apply Extra 5% Student Offer'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="w-full py-1 text-xs font-semibold text-[#FAF6EE] underline hover:text-white"
              >
                Order Student Combos Now
              </button>
            </div>
          </div>
        </div>

        {/* Tiered Offer Rules Matrix */}
        <div className="bg-white rounded-2xl border border-[#1C1B19]/10 p-5 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#1C1B19]">
            Order Offer Tiers &amp; Student Discount Rules
          </h2>

          {/* Mobile Stacked Tier Cards */}
          <div className="mt-4 space-y-3 md:hidden tabular-nums">
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B19]/70">
                ₹299 or below
              </p>
              <p className="text-sm font-medium text-[#1C1B19]">No free item offer</p>
              <p className="text-xs text-[#1C1B19]/70">
                ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#59634A]/25 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2D]">
                Above ₹299 up to ₹499
              </p>
              <p className="text-sm font-semibold text-[#59634A]">
                1 Free Coke (250ml) only at ₹0
              </p>
              <p className="text-xs text-[#1C1B19]/70">
                ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#59634A]/25 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F6E35]">
                Above ₹499 up to ₹999
              </p>
              <p className="text-sm font-semibold text-[#59634A]">
                1 Free Cheesy Garlic Bread only at ₹0 (no Coke)
              </p>
              <p className="text-xs font-semibold text-[#59634A]">FREE Delivery (₹0)</p>
            </div>
            <div className="p-4 rounded-xl bg-[#1C1B19] text-white space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C5A36A]">Above ₹999</p>
              <p className="text-sm font-semibold text-white">
                1 Free Classic Margherita Pizza only at ₹0 (no Coke or Garlic Bread)
              </p>
              <p className="text-xs font-semibold text-[#C5A36A]">FREE Delivery (₹0)</p>
            </div>
            <div className="p-4 rounded-xl bg-[#59634A]/15 border border-[#59634A]/30 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#59634A]">
                Students (Code: STUDENT5)
              </p>
              <p className="text-sm font-semibold text-[#B83A2D]">
                Extra 5% Off total order subtotal
              </p>
              <p className="text-xs text-[#1C1B19]/75">
                Toggle in Bag or Checkout; valid in-café with Student ID
              </p>
            </div>
          </div>

          {/* Desktop Rules Table */}
          <div className="mt-5 hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1C1B19]/15 text-xs uppercase text-[#1C1B19]/60">
                  <th className="py-3 pr-4 font-semibold">Order Subtotal / Eligibility</th>
                  <th className="py-3 pr-4 font-semibold">Complimentary Item Included</th>
                  <th className="py-3 font-semibold">Delivery &amp; Student Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1B19]/10 tabular-nums">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">₹299 or below</td>
                  <td className="py-3.5 pr-4 text-[#1C1B19]/75">No free item offer</td>
                  <td className="py-3.5 text-[#1C1B19]/75">
                    ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Above ₹299 up to ₹499</td>
                  <td className="py-3.5 pr-4 text-[#59634A] font-medium">
                    1 Free Coke (250ml) only at ₹0
                  </td>
                  <td className="py-3.5 text-[#1C1B19]/75">
                    ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Above ₹499 up to ₹999</td>
                  <td className="py-3.5 pr-4 text-[#59634A] font-semibold">
                    1 Free Cheesy Garlic Bread only at ₹0 (no Coke)
                  </td>
                  <td className="py-3.5 text-[#59634A] font-semibold">FREE Delivery (₹0)</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Above ₹999</td>
                  <td className="py-3.5 pr-4 text-[#B83A2D] font-semibold">
                    1 Free Classic Margherita Pizza only at ₹0 (no Coke or Garlic Bread)
                  </td>
                  <td className="py-3.5 text-[#59634A] font-semibold">FREE Delivery (₹0)</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Students (Code: STUDENT5)</td>
                  <td className="py-3.5 pr-4 text-[#B83A2D] font-semibold">
                    Extra 5% Off total order subtotal
                  </td>
                  <td className="py-3.5 text-[#1C1B19]/75">
                    Toggle directly in Bag or Checkout; valid in-café with Student ID
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Takeaway & Party Deals */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#59634A]">
                In-Store & Takeaway Specials
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#1C1B19]">
                Pizza Combos & Student Deals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-4 py-2.5 rounded-xl bg-[#B83A2D] text-white text-xs font-semibold hover:bg-[#9E2F23] transition-colors"
            >
              Order Combos in Menu
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFIRMED_MENU_DEALS.map((deal) => (
              <div
                key={deal.id}
                className="bg-white rounded-2xl border border-[#1C1B19]/10 overflow-hidden flex flex-col sm:flex-row transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="sm:w-44 h-44 sm:h-auto shrink-0 bg-[#EAE2D3]">
                  <ProductVisual
                    src={deal.image}
                    alt={deal.title}
                    title={deal.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#59634A] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{deal.note}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-bold text-[#1C1B19]">
                      {deal.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#1C1B19]/75 leading-relaxed">{deal.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seasonal & Weekend Highlights */}
        <div className="bg-white rounded-2xl border border-[#1C1B19]/10 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1B19]/60">
            <Tag className="w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
            <span>Dining Highlights</span>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10">
              <h3 className="font-serif text-lg font-bold text-[#1C1B19]">
                Weekend Dining & Group Tables
              </h3>
              <p className="mt-1.5 text-sm text-[#1C1B19]/75 leading-relaxed">
                {config.weekendCampaignNote}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10">
              <h3 className="font-serif text-lg font-bold text-[#1C1B19]">
                Campus & Student Privilege
              </h3>
              <p className="mt-1.5 text-sm text-[#1C1B19]/75 leading-relaxed">
                {config.festivalCampaignNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
