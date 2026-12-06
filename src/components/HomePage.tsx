import {
  ArrowRight,
  Check,
  Clock,
  Gift,
  GraduationCap,
  MapPin,
  Phone,
  Pizza,
  ShoppingCart,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { PageRoute, Product, SiteConfig } from '../types';
import { BRAND_ASSETS, UPLOADED_PHOTOS } from '../utils/assets';
import { ProductVisual } from './ProductVisual';

interface HomePageProps {
  products: Product[];
  config: SiteConfig;
  onNavigate: (page: PageRoute) => void;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function HomePage({
  products,
  config,
  onNavigate,
  onQuickAdd,
  onSelectProduct,
}: HomePageProps) {
  const bestsellers = products.filter((p) => p.bestseller && p.available).slice(0, 6);
  const signatureItems = products
    .filter((p) => p.available && p.popular && !bestsellers.some((b) => b.id === p.id))
    .slice(0, 6);

  return (
    <div className="bg-[#FAF6EE]">
      {/* 1. Wood-Fired Editorial Hero: dedicated clean composition for mobile & desktop */}
      <section className="relative bg-[#120E0C] overflow-hidden">
        {/* Mobile visual showcase so the pizza & brick oven render crisp and uncropped */}
        <div className="md:hidden relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={BRAND_ASSETS.heroWoodfired}
            alt="Wood-fired Neopolitan Margherita pizza with fresh tomatoes, mozzarella, basil and glowing brick oven"
            className="w-full h-full object-cover object-[88%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/20 to-transparent"
          />
        </div>

        <div className="relative md:min-h-[80vh] flex items-center">
          <img
            src={BRAND_ASSETS.heroWoodfired}
            alt="Wood-fired Neopolitan Margherita pizza with fresh tomatoes, mozzarella, basil and glowing brick oven"
            className="hidden md:block absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#120E0C] via-[#120E0C]/70 to-transparent"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-2 pb-10 md:py-20 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#E0B45C]">
                A Taste of Italy,
              </p>
              <h1 className="mt-2.5 sm:mt-3 font-serif italic text-[36px] sm:text-6xl font-bold text-white leading-[1.08] tracking-tight">
                Made to Be{' '}
                <span className="relative inline-block">
                  Remembered.
                  <svg
                    viewBox="0 0 280 12"
                    fill="none"
                    aria-hidden="true"
                    className="w-full h-2.5 mt-0.5 text-[#E0B45C]"
                  >
                    <path
                      d="M2 8.5C72 3.2 195 2.5 278 6.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#FAF6EE]/88 leading-relaxed max-w-md">
                Authentic Neopolitan Pizzas, freshly crafted, wood-fired and served in a warm
                dining experience at Waghodia Road.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-lg"
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>Order Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#120E0C]/70 backdrop-blur-sm border border-[#E0B45C]/65 text-[#FAF6EE] text-sm font-semibold hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-2 py-2 text-sm font-semibold text-[#E0B45C] hover:text-white underline underline-offset-4 transition-colors"
                >
                  Reserve a Table
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Architectural Café Info Bar */}
        <div className="relative z-10 border-t border-white/10 bg-[#120E0C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#FAF6EE]/80 tabular-nums">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#E0B45C] font-semibold">
                Casual Dining
              </span>
              <span className="mt-0.5 block font-medium text-white">₹200–400 per person</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#E0B45C] font-semibold">
                Kitchen Craft
              </span>
              <span className="mt-0.5 block font-medium text-white">
                Veg, Non-Veg & Jain Options
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#E0B45C] font-semibold">
                Student Privilege
              </span>
              <span className="mt-0.5 block font-medium text-white">
                Extra 5% Off (Code: STUDENT5)
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#E0B45C] font-semibold">
                Open Daily
              </span>
              <span className="mt-0.5 block font-medium text-white">11:00 AM – 11:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Café Story & Botanical Interior Preview */}
      <section className="py-16 lg:py-20 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83A2D]">
              Welcome to Neopolitan Pizza
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19] leading-tight">
              A Warm Casual Dining Café Opposite Sumandeep Vidhyapeeth
            </h2>
            <p className="mt-4 text-base text-[#1C1B19]/75 leading-relaxed">
              Built for college students, young professionals, couples, and families, our dining
              room pairs emerald cushioned booths and woven bamboo pendant lights with a broad
              kitchen menu spanning artisan pizzas, creamy pastas, crisp salads, loaded fries,
              Indian starters, and chilled mocktails.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1C1B19]/10">
              {[
                {
                  title: 'Veg, Non-Veg & Jain Care',
                  desc: 'Dedicated preparation choices across vegetarian classics and hearty chicken specials.',
                },
                {
                  title: 'Instant Table Reservations',
                  desc: 'Book cushioned booths or group tables online with zero waiting time.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#59634A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#1C1B19]">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-[#1C1B19]/70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-5 py-2.5 rounded-xl bg-[#1C1B19] text-white text-sm font-semibold hover:bg-[#353532] transition-colors"
              >
                Read Our Story
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="px-5 py-2.5 rounded-xl border border-[#1C1B19]/20 bg-white text-[#1C1B19] text-sm font-semibold hover:border-[#1C1B19]/45 transition-colors"
              >
                View Café Gallery
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-md bg-[#EAE2D3] aspect-[4/5]">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorArchedLights}
                alt="Neopolitan Pizza Waghodia Road interior dining room with illuminated arches"
                title="Dining Room"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md bg-[#EAE2D3] aspect-[4/5] mt-6">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorNeonBrick}
                alt="Neopolitan Pizza brick wall neon sign and emerald booth seating"
                title="Booth Seating"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bestselling Pizzas & Café Plates */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83A2D]">
                Guest Favorites
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
                Bestselling Pizzas & Café Plates
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B83A2D] hover:text-[#9E2F23]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {bestsellers.map((item) => {
              const isVeg = item.dietary === 'veg';
              return (
                <article
                  key={item.id}
                  className="group bg-[#FAF6EE]/55 rounded-2xl border border-[#1C1B19]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden bg-[#EAE2D3] text-left focus:outline-none"
                  >
                    <ProductVisual
                      src={item.image}
                      alt={item.imageAlt}
                      title={item.name}
                      focusClass={item.imageFocus}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#1C1B19]/60 truncate font-medium">
                        {item.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold shrink-0 ${
                          isVeg ? 'text-[#59634A]' : 'text-[#B83A2D]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                            isVeg ? 'border-[#59634A]' : 'border-[#B83A2D]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isVeg ? 'bg-[#59634A]' : 'bg-[#B83A2D]'
                            }`}
                          />
                        </span>
                        {isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="mt-1.5 text-left font-serif text-xl font-bold text-[#1C1B19] group-hover:text-[#B83A2D] transition-colors"
                    >
                      {item.name}
                    </button>
                    <p className="mt-2 text-sm text-[#1C1B19]/75 line-clamp-2 flex-1 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-4 pt-3.5 border-t border-[#1C1B19]/10 flex items-center justify-between gap-3">
                      <span className="text-lg font-bold text-[#1C1B19] tabular-nums">
                        ₹{item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="px-4 py-2 rounded-xl bg-[#1C1B19] text-white text-xs font-semibold hover:bg-[#B83A2D] transition-colors"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Special Automatic & Student Offers Banner */}
      <section className="py-16 lg:py-20 bg-[#120E0C] text-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0B45C]">
                Online Rewards & Student Specials
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
                Order More, Upgrade Your Complimentary Dish &amp; Student Savings
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/75 leading-relaxed">
                Unlock Free Coke above ₹299, upgrade to Free Garlic Bread &amp; Delivery above ₹499,
                or enjoy a Free Classic Pizza above ₹999 — plus students save an Extra 5% Off.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="px-5 py-2.5 rounded-xl bg-[#E0B45C] text-[#120E0C] text-sm font-semibold hover:bg-[#ebbf6a] transition-colors w-fit shrink-0"
            >
              View All Offers &amp; Combos
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between">
              <div>
                <Gift className="w-5 h-5 text-[#E0B45C]" aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#E0B45C] tabular-nums">
                  Offer 01 · Above ₹299
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-white">1 FREE Coke</h3>
                <p className="mt-2 text-sm text-[#FAF6EE]/75 leading-relaxed">
                  Automatically added at ₹0 on orders above ₹299 up to ₹499.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between">
              <div>
                <Sparkles className="w-5 h-5 text-[#E0B45C]" aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#E0B45C] tabular-nums">
                  Offer 02 · Above ₹499
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-white">
                  1 FREE Garlic Bread
                </h3>
                <p className="mt-2 text-sm text-[#FAF6EE]/75 leading-relaxed">
                  Orders above ₹499 up to ₹999 include complimentary Cheesy Garlic Bread only
                  (replaces Coke) plus Free Delivery.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#B82925] border border-[#B82925] p-6 flex flex-col justify-between">
              <div>
                <Pizza className="w-5 h-5 text-white" aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/90 tabular-nums">
                  Offer 03 · Above ₹999
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-white">1 FREE Pizza</h3>
                <p className="mt-2 text-sm text-white/90 leading-relaxed">
                  Orders above ₹999 upgrade to a complimentary Classic Margherita Pizza only (plus
                  Free Delivery).
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#59634A] border border-[#59634A] p-6 flex flex-col justify-between">
              <div>
                <GraduationCap className="w-5 h-5 text-[#FAF6EE]" aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#FAF6EE]/90">
                  Offer 04 · Campus Benefit
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-white">
                  Extra 5% Off for Students
                </h3>
                <p className="mt-2 text-sm text-[#FAF6EE]/90 leading-relaxed">
                  Use code <strong className="text-white">STUDENT5</strong> in your bag or show a
                  student ID in-café for an extra 5% savings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature Kitchen Plates & Combos */}
      <section className="py-16 lg:py-20 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#59634A]">
                From the Café Kitchen
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
                Pastas, Starters, Desserts & Combos
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-sm font-semibold text-[#B83A2D] hover:underline"
            >
              Explore Full Menu →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {signatureItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 border border-[#1C1B19]/10 flex gap-4 items-center hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#EAE2D3]"
                >
                  <ProductVisual
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.name}
                    focusClass={item.imageFocus}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-medium text-[#1C1B19]/55 uppercase tracking-wide flex items-center justify-between gap-2">
                    <span className="truncate">{item.category}</span>
                    <span className={item.dietary === 'veg' ? 'text-[#59634A]' : 'text-[#B83A2D]'}>
                      {item.dietary === 'veg' ? 'Veg' : 'Non-Veg'}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="mt-0.5 text-left font-serif text-lg font-bold text-[#1C1B19] hover:text-[#B83A2D] truncate block w-full"
                  >
                    {item.name}
                  </button>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1C1B19] tabular-nums">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#1C1B19]/10 text-[#1C1B19] text-xs font-semibold hover:bg-[#B83A2D] hover:text-white hover:border-[#B83A2D] transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Café Ambience & Dining Experience Preview */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="col-span-2 rounded-2xl overflow-hidden aspect-[16/9] bg-[#EAE2D3] shadow-sm">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorDiningRoom}
                alt="Main dining hall and group seating inside Neopolitan Pizza"
                title="Main Dining Room"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#EAE2D3]">
              <ProductVisual
                src={UPLOADED_PHOTOS.garlicBreadDining}
                alt="Freshly served garlic bread inside our dining hall"
                title="Fresh Table Plates"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#EAE2D3]">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorEveningGlass}
                alt="Evening glass storefront at Neopolitan Pizza Waghodia"
                title="Evening Ambience"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#59634A]">
              Inside Our Dining Room
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19] leading-tight">
              Designed for Campus Hangouts, Dates & Family Dinners
            </h2>
            <p className="text-sm text-[#1C1B19]/75 leading-relaxed">
              From quick solo lunches between lectures to late-evening group celebrations, our
              Waghodia Road dining room pairs warm botanical interiors with generous table seating
              and attentive counter hospitality.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="px-5 py-2.5 rounded-xl bg-[#1C1B19] text-white text-sm font-semibold hover:bg-[#353532] transition-colors"
              >
                Explore Full Gallery
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl border border-[#1C1B19]/20 text-sm font-semibold text-[#1C1B19] hover:border-[#1C1B19]/45 transition-colors"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Visit Us & Table Reservations Strip */}
      <section className="py-14 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-[#1C1B19]/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B83A2D]">
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                <span>Dine-In · Takeaway · Table Reservations</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B19]">
                Visit Us on Waghodia Road
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-sm text-[#1C1B19]/80">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B83A2D] shrink-0 mt-1" aria-hidden="true" />
                  <span>{config.address}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#B83A2D] shrink-0 mt-1" aria-hidden="true" />
                  <span>{config.openingHours}</span>
                </p>
                <p className="flex items-start gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#B83A2D] shrink-0 mt-1" aria-hidden="true" />
                  <a
                    href={`tel:${config.phone.replace(/\s+/g, '')}`}
                    className="font-semibold hover:text-[#B83A2D]"
                  >
                    {config.phone}
                  </a>
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href={config.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial text-center px-4 py-3 sm:py-2.5 rounded-xl bg-[#1C1B19] text-white text-sm font-semibold hover:bg-[#353532] transition-colors"
              >
                Get Directions
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex-1 sm:flex-initial text-center px-4 py-3 sm:py-2.5 rounded-xl bg-[#B83A2D] text-white text-sm font-semibold hover:bg-[#9E2F23] transition-colors"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
