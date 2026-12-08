import { CheckCircle2, Gift, GraduationCap, Pizza, Sparkles, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import type { BillingSummary, PageRoute, SiteConfig } from '../types';
import { CONFIRMED_MENU_DEALS } from '../data/restaurantData';
import { ProductVisual } from './ProductVisual';
import { JellyWave } from './RetroUi';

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
    <div className="bg-[#FAF6EE] text-[#1C1B19] min-h-screen pb-16 overflow-x-clip">
      {/* Espresso Masthead + Live Cart Widget */}
      <section className="bg-[#120E0C] text-[#FAF6EE] pt-10 sm:pt-14 pb-8 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E0B45C]">
              Online, Takeaway &amp; Student Rewards
            </p>
            <h1 className="mt-2 font-serif italic text-4xl sm:text-5xl font-bold text-white leading-tight">
              Special Offers &amp; Combos
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed">
              Every online order automatically unlocks one complimentary treat as your subtotal
              crosses ₹299, ₹499, and ₹999 — higher tiers replace the previous free item, and orders
              above ₹499 enjoy Free Delivery. College students save an Extra 5% Off.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/[0.06] border border-[#E0B45C]/35 rounded-2xl p-5 w-full lg:w-auto lg:min-w-[320px] shadow-xl"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#E0B45C] font-semibold">
              <span>Current Bag Subtotal</span>
              <span>Live Cart</span>
            </div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-white tabular-nums mt-1 leading-none">
              ₹{billing.subtotal}
            </p>
            <p className="text-xs text-[#FAF6EE]/80 mt-2 leading-relaxed">{billing.nudgeMessage}</p>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-4 w-full py-2.5 px-4 rounded-full bg-[#E0B45C] text-[#120E0C] text-xs sm:text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              Open Order Bag
            </button>
          </motion.div>
        </div>
      </section>

      <JellyWave fill="#120E0C" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12">
        {/* 3 Exclusive Threshold Tiers + Student 5% Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl p-6 border border-[#1C1B19]/12 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/15 text-[#B82925] flex items-center justify-center">
                <Gift className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#B82925] tabular-nums">
                Offer 01 · Above ₹299
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1B19]">1 FREE Coke</h2>
              <p className="mt-2 text-sm text-[#1C1B19]/75 leading-relaxed">
                Applies automatically at ₹0 on orders above ₹299 up to ₹499. Upgraded to Garlic Bread
                above ₹499.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#1C1B19]/10 flex items-center justify-between text-xs font-semibold uppercase">
              <span className="text-[#1C1B19]/55">Status</span>
              <span
                className={
                  billing.freeCokeUnlocked
                    ? 'text-[#59634A]'
                    : billing.subtotal > 499
                    ? 'text-[#B82925]'
                    : 'text-[#1C1B19]/50'
                }
              >
                {billing.freeCokeUnlocked
                  ? 'Active Tier (₹0)'
                  : billing.subtotal > 499
                  ? 'Upgraded Tier'
                  : 'Needs > ₹299'}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FFF9ED] rounded-2xl p-6 border border-[#E0B45C]/65 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#E0B45C] text-[#120E0C] flex items-center justify-center">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#9E7524] tabular-nums">
                Offer 02 · Above ₹499
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1B19]">
                Free Garlic Bread
              </h2>
              <p className="mt-2 text-sm text-[#1C1B19]/80 leading-relaxed">
                Orders above ₹499 up to ₹999 receive FREE Cheesy Garlic Bread only (replaces Coke)
                plus FREE Delivery.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#E0B45C]/30 flex items-center justify-between text-xs font-semibold uppercase">
              <span className="text-[#1C1B19]/60">Status</span>
              <span
                className={
                  billing.freeGarlicBreadUnlocked
                    ? 'text-[#59634A]'
                    : billing.freePizzaUnlocked
                    ? 'text-[#B82925]'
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#B82925] text-white rounded-2xl p-6 border border-[#B82925] shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#E0B45C] text-[#120E0C] flex items-center justify-center">
                <Pizza className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#E0B45C] tabular-nums">
                Offer 03 · Above ₹999
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">1 FREE Pizza</h2>
              <p className="mt-2 text-sm text-white/90 leading-relaxed">
                Orders above ₹999 upgrade to a complimentary Classic Margherita Pizza only (replaces
                Coke &amp; Garlic Bread) plus FREE Delivery.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between text-xs font-semibold uppercase">
              <span className="text-white/75">Status</span>
              <span className="text-[#E0B45C]">
                {billing.freePizzaUnlocked ? 'Active Tier (₹0)' : 'Needs > ₹999'}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#120E0C] text-[#FAF6EE] rounded-2xl p-6 border border-[#120E0C] shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#59634A] text-white flex items-center justify-center">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#E0B45C]">
                Offer 04 · Student Special
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">Extra 5% Off</h2>
              <p className="mt-2 text-sm text-[#FAF6EE]/80 leading-relaxed">
                Available to college &amp; university students with code{' '}
                <strong className="text-white">STUDENT5</strong>. Stacks with your complimentary
                tier.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-white/15 space-y-2.5">
              <button
                type="button"
                onClick={() => onToggleStudentDiscount(!studentDiscountApplied)}
                className={`w-full py-2.5 px-3 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  studentDiscountApplied
                    ? 'bg-[#59634A] text-white'
                    : 'bg-[#E0B45C] text-[#120E0C] hover:bg-white'
                }`}
              >
                {studentDiscountApplied ? 'STUDENT5 Applied ✓' : 'Apply Extra 5% Off'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="w-full py-1 text-xs font-semibold text-[#E0B45C] underline underline-offset-2 hover:text-white cursor-pointer"
              >
                Order Student Combos Now
              </button>
            </div>
          </motion.div>
        </div>

        {/* Tier Rules Matrix */}
        <div className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-5 sm:p-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B19]">
            Order Offer Tiers &amp; Student Discount Rules
          </h2>
          <ol className="mt-3 list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#1C1B19]/75">
            <li>Add dishes from any of the 11 café categories into your bag.</li>
            <li>Cross ₹299, ₹499, or ₹999 to unlock one automatic complimentary item (higher tiers replace lower ones).</li>
            <li>Toggle Student Extra 5% Off (STUDENT5) in your bag or at checkout.</li>
          </ol>

          {/* Mobile Cards */}
          <div className="mt-4 space-y-3 md:hidden tabular-nums">
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10 space-y-1">
              <p className="font-serif text-lg font-bold text-[#1C1B19]">₹299 or below</p>
              <p className="text-sm font-medium">No free item offer</p>
              <p className="text-xs text-[#1C1B19]/65">
                ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10 space-y-1">
              <p className="font-serif text-lg font-bold text-[#B82925]">Above ₹299 up to ₹499</p>
              <p className="text-sm font-semibold text-[#59634A]">
                1 Free Coke (250ml) only at ₹0
              </p>
              <p className="text-xs text-[#1C1B19]/65">
                ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FFF9ED] border border-[#E0B45C]/50 space-y-1">
              <p className="font-serif text-lg font-bold text-[#1C1B19]">Above ₹499 up to ₹999</p>
              <p className="text-sm font-semibold text-[#1C1B19]">
                1 Free Cheesy Garlic Bread only at ₹0 (no Coke)
              </p>
              <p className="text-xs font-semibold text-[#59634A]">FREE Delivery (₹0)</p>
            </div>
            <div className="p-4 rounded-xl bg-[#120E0C] text-white space-y-1">
              <p className="font-serif text-lg font-bold text-[#E0B45C]">Above ₹999</p>
              <p className="text-sm font-semibold text-white">
                1 Free Classic Margherita Pizza only at ₹0 (no Coke or Garlic Bread)
              </p>
              <p className="text-xs font-semibold text-[#E0B45C]">FREE Delivery (₹0)</p>
            </div>
            <div className="p-4 rounded-xl bg-[#59634A] text-white space-y-1">
              <p className="font-serif text-lg font-bold text-white">Students (Code: STUDENT5)</p>
              <p className="text-sm font-semibold">Extra 5% Off total order subtotal</p>
              <p className="text-xs text-white/85">
                Toggle in Bag or Checkout; valid in-café with Student ID
              </p>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="mt-5 hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1C1B19]/15 text-xs uppercase tracking-wider text-[#1C1B19]/60">
                  <th className="py-3 pr-4">Order Subtotal / Eligibility</th>
                  <th className="py-3 pr-4">Complimentary Item Included</th>
                  <th className="py-3">Delivery &amp; Student Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1B19]/10 tabular-nums">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">₹299 or below</td>
                  <td className="py-3.5 pr-4 text-[#1C1B19]/70">No free item offer</td>
                  <td className="py-3.5 text-[#1C1B19]/70">
                    ₹{config.deliveryFee} (Delivery) / ₹0 (Takeaway)
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Above ₹299 up to ₹499</td>
                  <td className="py-3.5 pr-4 text-[#59634A] font-semibold">
                    1 Free Coke (250ml) only at ₹0
                  </td>
                  <td className="py-3.5 text-[#1C1B19]/70">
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
                  <td className="py-3.5 pr-4 text-[#B82925] font-semibold">
                    1 Free Classic Margherita Pizza only at ₹0 (no Coke or Garlic Bread)
                  </td>
                  <td className="py-3.5 text-[#59634A] font-semibold">FREE Delivery (₹0)</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">Students (Code: STUDENT5)</td>
                  <td className="py-3.5 pr-4 text-[#B82925] font-semibold">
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

        {/* Takeaway & Party Combos */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#59634A]">
                In-Store &amp; Takeaway Specials
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
                Pizza Combos &amp; Student Deals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-5 py-2.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors w-fit cursor-pointer"
            >
              Order Combos in Menu
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFIRMED_MENU_DEALS.map((deal, idx) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ delay: idx * 0.08, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col sm:flex-row"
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
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#59634A] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>{deal.note}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#1C1B19]">
                      {deal.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#1C1B19]/75 leading-relaxed">
                      {deal.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dining Highlights */}
        <div className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B82925]">
            <Tag className="w-4 h-4" aria-hidden="true" />
            <span>Dining Highlights</span>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10">
              <h3 className="font-serif text-xl font-bold text-[#1C1B19]">
                Weekend Dining &amp; Group Tables
              </h3>
              <p className="mt-1.5 text-sm text-[#1C1B19]/75 leading-relaxed">
                {config.weekendCampaignNote}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#FFF9ED] border border-[#E0B45C]/45">
              <h3 className="font-serif text-xl font-bold text-[#1C1B19]">
                Campus &amp; Student Privilege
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
