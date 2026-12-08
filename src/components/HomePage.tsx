import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Flame,
  Gift,
  GraduationCap,
  MapPin,
  Phone,
  Pizza,
  Play,
  ShoppingCart,
  Sparkles,
  Star,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { PageRoute, Product, SiteConfig } from '../types';
import { BRAND_ASSETS, UPLOADED_PHOTOS } from '../utils/assets';
import { ProductVisual } from './ProductVisual';
import {
  ArtisanSliceSVG,
  BasilAccentSVG,
  GentleSticker,
  JellyWave,
  OvenSliceTracker,
} from './RetroUi';
import { RollingMeterNumber } from './RollingMeterNumber';

interface HomePageProps {
  products: Product[];
  config: SiteConfig;
  onNavigate: (page: PageRoute) => void;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onReplayIntro: () => void;
}

const HOME_MARQUEE_ITEMS = [
  'WOOD-FIRED NEOPOLITAN PIZZAS',
  'HAND-STRETCHED SOURDOUGH',
  'WAGHODIA ROAD CAFÉ',
  'FREE COKE > ₹299',
  'FREE GARLIC BREAD & DELIVERY > ₹499',
  'FREE PIZZA > ₹999',
  'STUDENTS EXTRA 5% OFF (STUDENT5)',
];

const HOME_GALLERY_PREVIEW = [
  {
    src: UPLOADED_PHOTOS.interiorDiningRoom,
    alt: 'Main dining hall with cushioned green booths inside Neopolitan Pizza',
    title: 'Emerald Booth Dining',
  },
  {
    src: UPLOADED_PHOTOS.interiorNeonBrick,
    alt: 'Brick wall lighting and booth seating inside Neopolitan Pizza',
    title: 'Warm Brick Interior',
  },
  {
    src: UPLOADED_PHOTOS.interiorArchedLights,
    alt: 'Illuminated arched wall lighting inside Neopolitan Pizza Waghodia Road',
    title: 'Arched Wall Glow',
  },
  {
    src: UPLOADED_PHOTOS.interiorEveningGlass,
    alt: 'Neopolitan Pizza Waghodia Road evening storefront entrance',
    title: 'Waghodia Storefront',
  },
];

export function HomePage({
  products,
  config,
  onNavigate,
  onQuickAdd,
  onSelectProduct,
  onReplayIntro,
}: HomePageProps) {
  const bestsellers = products.filter((p) => p.bestseller && p.available).slice(0, 6);
  const signatureItems = products
    .filter((p) => p.available && p.popular && !bestsellers.some((b) => b.id === p.id))
    .slice(0, 6);

  return (
    <div className="bg-[#FAF6EE] text-[#1C1B19] overflow-x-clip">
      {/* 1. HERO: Wood-Fired Italian Hero + Smooth Motion */}
      <section className="relative bg-[#120E0C] overflow-hidden">
        {/* Clean uncropped mobile visual showcase */}
        <div className="md:hidden relative aspect-[16/10] w-full overflow-hidden">
          <motion.img
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            src={BRAND_ASSETS.heroWoodfired}
            alt="Wood-fired Neopolitan Margherita pizza with fresh tomatoes, mozzarella, basil and glowing brick oven"
            className="w-full h-full object-cover object-[88%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/20 to-transparent"
          />
        </div>

        <div className="relative md:min-h-[82vh] flex items-center">
          <motion.img
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src={BRAND_ASSETS.heroWoodfired}
            alt="Wood-fired Neopolitan Margherita pizza with fresh tomatoes, mozzarella, basil and glowing brick oven"
            className="hidden md:block absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#120E0C] via-[#120E0C]/75 to-transparent"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-2 pb-12 md:py-20 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#E0B45C]"
              >
                A Taste of Italy,
              </motion.p>
              <h1 className="mt-2.5 sm:mt-3 font-serif italic text-[34px] sm:text-6xl font-bold text-white leading-[1.08] tracking-tight">
                Made to Be{' '}
                <span className="relative inline-block">
                  Remembered.
                  <svg
                    viewBox="0 0 280 12"
                    fill="none"
                    aria-hidden="true"
                    className="w-full h-2.5 mt-0.5 text-[#E0B45C]"
                  >
                    <motion.path
                      d="M2 8.5C72 3.2 195 2.5 278 6.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.35, duration: 0.9, ease: 'easeOut' }}
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#FAF6EE]/88 leading-relaxed max-w-md">
                Authentic Neopolitan Pizzas, freshly crafted, wood-fired and served in a warm
                dining experience at Waghodia Road.
              </p>

              <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order Now</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#120E0C]/70 backdrop-blur-sm border border-[#E0B45C]/65 text-[#FAF6EE] text-sm font-semibold hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="col-span-2 sm:col-span-1 text-left sm:text-center px-1 sm:px-2 py-2 text-sm font-semibold text-[#E0B45C] hover:text-white underline underline-offset-4 transition-colors cursor-pointer w-fit"
                >
                  Reserve a Table
                </button>
              </div>

              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE]/70 hover:text-[#E0B45C] transition-colors cursor-pointer py-1"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Replay Wood-Fired Pizza Intro</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Architectural Café Info Strip */}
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
                Veg, Non-Veg &amp; Jain Options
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

      {/* Continuous Marquee Ticker */}
      <div className="bg-[#E0B45C] text-[#120E0C] border-y border-[#120E0C]/15 overflow-hidden py-3">
        <div className="animate-marquee flex items-center gap-7 text-xs sm:text-sm font-bold uppercase tracking-[0.18em]">
          {[...HOME_MARQUEE_ITEMS, ...HOME_MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-7 whitespace-nowrap">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B82925]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* 2. GOOGLE REVIEW & VADODARA MILESTONES — PETROL PUMP ROLLING METER SECTION */}
      <section className="py-12 sm:py-16 bg-[#FAF6EE] border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B82925]">
              Trusted Across Vadodara
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
              Google Reviews &amp; Café Numbers
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Stat 1: 4.7 Google Review as per 900 Customers */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/45 p-6 shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E0B45C]">
                  Google Review
                </span>
                <Star className="w-5 h-5 text-[#E0B45C] fill-[#E0B45C]" aria-hidden="true" />
              </div>
              <div className="my-5 flex items-baseline gap-2">
                <RollingMeterNumber
                  value="4.7"
                  variant="drum"
                  className="text-3xl sm:text-4xl"
                />
                <span className="text-xl text-[#E0B45C]" aria-hidden="true">
                  ★
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#FAF6EE]/85 flex flex-wrap items-center gap-1.5">
                <span>Rated by</span>
                <RollingMeterNumber value="900" suffix="+" variant="inline" className="text-sm" />
                <span>Google Customers</span>
              </p>
            </motion.article>

            {/* Stat 2: 11 Types of Items in Menu */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ delay: 0.08, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/45 p-6 shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E0B45C]">
                  Menu Categories
                </span>
                <UtensilsCrossed className="w-5 h-5 text-[#E0B45C]" aria-hidden="true" />
              </div>
              <div className="my-5">
                <RollingMeterNumber
                  value="11"
                  variant="drum"
                  className="text-3xl sm:text-4xl"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#FAF6EE]/85 leading-relaxed">
                11 distinct food &amp; drink categories crafted fresh daily
              </p>
            </motion.article>

            {/* Stat 3: Served More Than 10,000 Pizzas */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ delay: 0.16, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/45 p-6 shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E0B45C]">
                  Pizzas Served
                </span>
                <Award className="w-5 h-5 text-[#E0B45C]" aria-hidden="true" />
              </div>
              <div className="my-5">
                <RollingMeterNumber
                  value="10,000"
                  suffix="+"
                  variant="drum"
                  className="text-3xl sm:text-4xl"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#FAF6EE]/85 leading-relaxed">
                More than 10,000 wood-fired pizzas served hot &amp; fresh
              </p>
            </motion.article>

            {/* Stat 4: 4 Outlets in Vadodara */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ delay: 0.24, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/45 p-6 shadow-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E0B45C]">
                  Vadodara Presence
                </span>
                <Store className="w-5 h-5 text-[#E0B45C]" aria-hidden="true" />
              </div>
              <div className="my-5">
                <RollingMeterNumber
                  value="04"
                  variant="drum"
                  className="text-3xl sm:text-4xl"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#FAF6EE]/85 leading-relaxed">
                4 lively café outlets serving across Vadodara, Gujarat
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 3. CRIMSON OVEN EXPERIENCE BAND */}
      <section className="relative bg-[#B82925] text-[#FAF6EE] pb-14 sm:pb-20 overflow-hidden">
        <JellyWave fill="#FAF6EE" />

        <GentleSticker rotate={-16} className="hidden lg:block absolute top-24 left-8 w-20 opacity-90">
          <ArtisanSliceSVG />
        </GentleSticker>
        <GentleSticker rotate={18} className="hidden lg:block absolute bottom-16 right-10 w-20 opacity-90">
          <BasilAccentSVG />
        </GentleSticker>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0B45C]">
              Handcrafted Fresh Daily
            </p>
            <h2 className="mt-2 font-serif italic text-3xl sm:text-5xl font-bold text-white leading-tight">
              Wood-Fired Flavor That Feels Good
            </h2>
          </motion.div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-3"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl bg-[#120E0C]/30 border border-[#E0B45C]/30 p-5"
              >
                <div className="flex items-center gap-2 text-[#E0B45C] font-semibold text-sm">
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>Stone-Baked Fresh Dough</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF6EE]/85 leading-relaxed">
                  Every crust is hand-stretched to order and baked golden with blistered edges and
                  bubbling mozzarella.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl bg-[#120E0C]/30 border border-[#E0B45C]/30 p-5"
              >
                <div className="flex items-center gap-2 text-[#E0B45C] font-semibold text-sm">
                  <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                  <span>Veg, Non-Veg &amp; Jain Options</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF6EE]/85 leading-relaxed">
                  Clearly labeled vegetarian, chicken, and customizable no-onion/no-garlic Jain
                  selections.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 py-2"
            >
              <OvenSliceTracker />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-3"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl bg-[#120E0C]/30 border border-[#E0B45C]/30 p-5"
              >
                <div className="flex items-center gap-2 text-[#E0B45C] font-semibold text-sm">
                  <Gift className="w-4 h-4" aria-hidden="true" />
                  <span>Automatic Order Treats</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF6EE]/85 leading-relaxed">
                  Unlock Free Coke (&gt;₹299), Free Garlic Bread + Delivery (&gt;₹499), or Free
                  Margherita Pizza (&gt;₹999).
                </p>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => onNavigate('menu')}
                className="w-full py-3.5 px-6 rounded-full bg-[#E0B45C] text-[#120E0C] font-semibold text-sm hover:bg-white transition-colors shadow-lg cursor-pointer"
              >
                Explore Menu →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. BESTSELLING PIZZAS & CAFÉ PLATES — PETROL PUMP ROLLING METER PRICES */}
      <section className="relative bg-white pb-16 sm:pb-20 border-b border-[#1C1B19]/10">
        <JellyWave fill="#B82925" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B82925]">
                Guest Favorites
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
                Bestselling Pizzas &amp; Café Plates
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B82925] hover:text-[#991F1B] cursor-pointer"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {bestsellers.map((item, idx) => {
              const isVeg = item.dietary === 'veg';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -6 }}
                  transition={{ delay: idx * 0.08, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-[#FAF6EE]/65 rounded-2xl border border-[#1C1B19]/10 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-xl hover:border-[#E0B45C]/60"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="aspect-[4/3] sm:aspect-[4/4] w-full overflow-hidden bg-[#EAE2D3] text-left focus:outline-none cursor-pointer"
                  >
                    <ProductVisual
                      src={item.image}
                      alt={item.imageAlt}
                      title={item.name}
                      focusClass={item.imageFocus}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#1C1B19]/60 truncate font-medium">
                        {item.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold shrink-0 ${
                          isVeg ? 'text-[#59634A]' : 'text-[#B82925]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                            isVeg ? 'border-[#59634A]' : 'border-[#B82925]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isVeg ? 'bg-[#59634A]' : 'bg-[#B82925]'
                            }`}
                          />
                        </span>
                        {isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="mt-1.5 text-left font-serif text-xl font-bold text-[#1C1B19] group-hover:text-[#B82925] transition-colors cursor-pointer"
                    >
                      {item.name}
                    </button>

                    <p className="mt-2 text-sm text-[#1C1B19]/75 line-clamp-2 flex-1 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#1C1B19]/10 flex items-center justify-between gap-3">
                      <RollingMeterNumber
                        value={item.price}
                        prefix="₹"
                        variant="inline"
                        className="text-lg text-[#1C1B19]"
                      />
                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="px-4 py-2 rounded-full bg-[#120E0C] text-white text-xs font-semibold hover:bg-[#B82925] transition-colors cursor-pointer"
                      >
                        Add to Bag
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SPECIAL AUTOMATIC & STUDENT OFFERS BANNER */}
      <section className="py-16 lg:py-20 bg-[#120E0C] text-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0B45C]">
                Online Rewards &amp; Student Specials
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
                Order More, Upgrade Your Complimentary Dish &amp; Student Savings
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/75 leading-relaxed">
                Unlock Free Coke above ₹299, upgrade to Free Garlic Bread &amp; Delivery above ₹499,
                or enjoy a Free Classic Pizza above ₹999 — plus students save an Extra 5% Off.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => onNavigate('offers')}
              className="px-6 py-3 rounded-full bg-[#E0B45C] text-[#120E0C] text-sm font-semibold hover:bg-white transition-colors w-fit shrink-0 cursor-pointer"
            >
              View All Offers &amp; Combos
            </motion.button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: 0.04 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between"
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: 0.09 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between"
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: 0.14 }}
              className="rounded-2xl bg-[#B82925] border border-[#B82925] p-6 flex flex-col justify-between"
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: 0.19 }}
              className="rounded-2xl bg-[#59634A] border border-[#59634A] p-6 flex flex-col justify-between"
            >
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. SIGNATURE KITCHEN CAFÉ PLATES — PETROL PUMP ROLLING METER PRICES */}
      <section className="py-16 lg:py-20 bg-[#FAF6EE] border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#59634A]">
                From the Café Kitchen
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
                Pastas, Starters, Desserts &amp; Combos
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-sm font-semibold text-[#B82925] hover:underline cursor-pointer text-left"
            >
              Explore Full Menu →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {signatureItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                className="bg-white rounded-2xl p-4 border border-[#1C1B19]/10 flex gap-4 items-center hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#EAE2D3] cursor-pointer"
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
                    <span className={item.dietary === 'veg' ? 'text-[#59634A]' : 'text-[#B82925]'}>
                      {item.dietary === 'veg' ? 'Veg' : 'Non-Veg'}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="mt-0.5 text-left font-serif text-lg font-bold text-[#1C1B19] hover:text-[#B82925] truncate block w-full cursor-pointer"
                  >
                    {item.name}
                  </button>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <RollingMeterNumber
                      value={item.price}
                      prefix="₹"
                      variant="inline"
                      className="text-base text-[#1C1B19]"
                    />
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-[#1C1B19]/15 text-[#1C1B19] text-xs font-semibold hover:bg-[#B82925] hover:text-white hover:border-[#B82925] transition-colors cursor-pointer"
                    >
                      + Add
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY SHOWCASE PREVIEW (Right before Our Story) */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B82925]">
                Gallery · Inside Our Café
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
                Spaces &amp; Botanical Ambience
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B82925] hover:text-[#991F1B] cursor-pointer"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {HOME_GALLERY_PREVIEW.map((photo, idx) => (
              <motion.button
                key={photo.title}
                type="button"
                onClick={() => onNavigate('gallery')}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                transition={{ delay: idx * 0.08, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D3] border border-[#1C1B19]/10 shadow-sm hover:shadow-xl text-left cursor-pointer"
              >
                <ProductVisual
                  src={photo.src}
                  alt={photo.alt}
                  title={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#120E0C]/85 via-[#120E0C]/40 to-transparent text-xs font-semibold text-white block">
                  {photo.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR STORY — POSITIONED BETWEEN GALLERY AND CONTACT */}
      <section className="py-12 sm:py-20 bg-[#FAF6EE] relative border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5">
              <motion.svg
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
                className="w-7 h-7 shrink-0"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              >
                <circle cx="20" cy="20" r="18" fill="#E0B45C" stroke="#C48131" strokeWidth="2.5" />
                <circle cx="20" cy="20" r="14" fill="#B82925" />
                <circle cx="15" cy="15" r="2.5" fill="#FFF8E8" />
                <circle cx="25" cy="16" r="2.3" fill="#FFF8E8" />
                <circle cx="20" cy="24" r="2.6" fill="#FFF8E8" />
                <line x1="20" y1="2" x2="20" y2="38" stroke="#120E0C" strokeOpacity="0.35" strokeWidth="1.2" />
                <line x1="2" y1="20" x2="38" y2="20" stroke="#120E0C" strokeOpacity="0.35" strokeWidth="1.2" />
              </motion.svg>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B82925]">
                Our Story · Neopolitan Pizza
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19] leading-tight">
              A Warm Casual Dining Café Opposite Sumandeep Vidhyapeeth
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#1C1B19]/75 leading-relaxed">
              Built for college students, young professionals, couples, and families, our dining
              room pairs emerald cushioned booths and woven bamboo pendant lights with a kitchen
              menu spanning artisan pizzas, creamy pastas, crisp salads, loaded fries, Indian
              starters, and chilled mocktails.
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

            <div className="mt-7 grid grid-cols-2 sm:flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onNavigate('about')}
                className="px-4 sm:px-5 py-3 sm:py-2.5 rounded-full bg-[#120E0C] text-white text-xs sm:text-sm font-semibold hover:bg-[#2c2521] transition-colors cursor-pointer whitespace-nowrap"
              >
                Read Our Story
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="px-4 sm:px-5 py-3 sm:py-2.5 rounded-full border border-[#1C1B19]/25 bg-white text-[#1C1B19] text-xs sm:text-sm font-semibold hover:border-[#B82925] hover:text-[#B82925] transition-colors cursor-pointer whitespace-nowrap"
              >
                View Café Gallery
              </motion.button>
            </div>
          </motion.div>

          {/* Animated Pizza-Wheel & Fanned 3-Card Story Collage */}
          <div className="lg:col-span-7 relative pt-6 pb-4 px-1 sm:px-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 320 320"
                fill="none"
                className="w-64 h-64 sm:w-96 sm:h-96 animate-spin-slow opacity-20"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="142"
                  stroke="#B82925"
                  strokeWidth="3"
                  strokeDasharray="10 8"
                />
                <circle cx="160" cy="160" r="112" stroke="#E0B45C" strokeWidth="2" />
                <line x1="160" y1="18" x2="160" y2="302" stroke="#E0B45C" strokeWidth="1.5" />
                <line x1="18" y1="160" x2="302" y2="160" stroke="#E0B45C" strokeWidth="1.5" />
                <line x1="60" y1="60" x2="260" y2="260" stroke="#E0B45C" strokeWidth="1.5" />
                <line x1="260" y1="60" x2="60" y2="260" stroke="#E0B45C" strokeWidth="1.5" />
              </svg>
            </div>

            <GentleSticker rotate={-14} className="hidden sm:block absolute -top-4 left-2 w-16 z-30">
              <BasilAccentSVG />
            </GentleSticker>
            <GentleSticker rotate={15} className="hidden sm:block absolute -bottom-3 right-2 w-18 z-30">
              <ArtisanSliceSVG />
            </GentleSticker>

            <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-5 items-center">
              <motion.div
                initial={{ opacity: 0, y: 28, rotate: -14, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, rotate: -4, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -8, rotate: -1 }}
                transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-[#1C1B19]/10 bg-[#EAE2D3] aspect-[3/4]"
              >
                <ProductVisual
                  src={UPLOADED_PHOTOS.interiorNeonBrick}
                  alt="Neopolitan Pizza brick wall neon sign and emerald booth seating"
                  title="Booth Seating"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 34, scale: 0.82 }}
                whileInView={{ opacity: 1, y: -10, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -18, scale: 1.03 }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border-2 border-[#E0B45C] bg-[#EAE2D3] aspect-[3/4] z-10"
              >
                <ProductVisual
                  src={UPLOADED_PHOTOS.garlicBreadDining}
                  alt="Freshly served garlic bread inside our dining hall"
                  title="Fresh Kitchen Plates"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28, rotate: 14, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, rotate: 4, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -8, rotate: 1 }}
                transition={{ duration: 0.88, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-[#1C1B19]/10 bg-[#EAE2D3] aspect-[3/4]"
              >
                <ProductVisual
                  src={UPLOADED_PHOTOS.interiorArchedLights}
                  alt="Neopolitan Pizza Waghodia Road interior dining room with illuminated arches"
                  title="Dining Room"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT & VISIT US */}
      <section className="py-14 sm:py-16 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-white border border-[#1C1B19]/10 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center shadow-xs"
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B82925]">
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                <span>Dine-In · Takeaway · Table Reservations</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B19]">
                Visit Us on Waghodia Road
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-sm text-[#1C1B19]/80">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B82925] shrink-0 mt-1" aria-hidden="true" />
                  <span>{config.address}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#B82925] shrink-0 mt-1" aria-hidden="true" />
                  <span>{config.openingHours}</span>
                </p>
                <p className="flex items-start gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#B82925] shrink-0 mt-1" aria-hidden="true" />
                  <a
                    href={`tel:${config.phone.replace(/\s+/g, '')}`}
                    className="font-semibold hover:text-[#B82925]"
                  >
                    {config.phone}
                  </a>
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 grid grid-cols-1 sm:flex flex-wrap lg:justify-end gap-3">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={config.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#120E0C] text-white text-sm font-semibold hover:bg-[#2c2521] transition-colors shadow-sm whitespace-nowrap"
              >
                <span className="relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute w-4 h-4 rounded-full bg-[#E0B45C]/45 animate-ping"
                  />
                  <MapPin
                    className="relative w-4 h-4 text-[#E0B45C] transition-transform duration-300 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </span>
                <span>Get Directions</span>
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-center px-5 py-3 sm:py-2.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                Reserve a Table
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
