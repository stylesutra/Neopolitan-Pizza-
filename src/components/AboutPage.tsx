import { useEffect, useState } from 'react';
import { Flame, Leaf, Sparkles, Utensils } from 'lucide-react';
import { motion } from 'motion/react';
import type { PageRoute } from '../types';
import { OFFICIAL_PRODUCT_IMAGES, UPLOADED_PHOTOS } from '../utils/assets';
import { MenuPizzaReveal } from './MenuPizzaReveal';
import { ProductVisual } from './ProductVisual';
import { ArtisanSliceSVG, BasilAccentSVG, GentleSticker, JellyWave } from './RetroUi';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const STORY_CHAPTERS = [
  {
    slice: 'Slice 01',
    title: 'Hand-Stretched Dough',
    detail: 'Fresh sourdough bases stretched to order and stone-baked for crisp blistered crusts.',
  },
  {
    slice: 'Slice 02',
    title: 'Veg, Non-Veg & Jain Care',
    detail: 'Dedicated preparation choices across classic veggie, smoky chicken, and Jain dishes.',
  },
  {
    slice: 'Slice 03',
    title: 'Café Kitchen Variety',
    detail: 'Pizzas, cheesy garlic breads, creamy pastas, warm soups, starters, shakes, and combos.',
  },
  {
    slice: 'Slice 04',
    title: 'Botanical Casual Ambience',
    detail: 'Woven bamboo pendants, emerald booths, and glowing brick walls built for friends & family.',
  },
];

const CRAFT_PILLARS = [
  {
    icon: Flame,
    title: 'Freshly Baked to Order',
    desc: 'Hand-stretched crusts baked golden with signature tomato sauces, aged cheddar, parmesan blends, and bubbling mozzarella.',
  },
  {
    icon: Leaf,
    title: 'Veg, Non-Veg & Jain Options',
    desc: 'Clear dietary care across vegetarian classics, hearty chicken pizzas, fresh garden salads, and customizable Jain options.',
  },
  {
    icon: Utensils,
    title: 'Italian & Café Favourites',
    desc: 'From Creamy Alfredo, Pink Sauce Pasta, and Cheesecake to Tandoori Paneer Tikka, Hakka Noodles, and Belgian Shakes.',
  },
  {
    icon: Sparkles,
    title: 'Botanical Casual Ambience',
    desc: 'Warm woven pendant lamps, arched wall lighting, hanging greenery, and emerald cushioned booths create an inviting café vibe.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeSlice, setActiveSlice] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlice((prev) => (prev + 1) % STORY_CHAPTERS.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#FAF6EE] text-[#1C1B19] overflow-x-clip">
      {/* Wood-Fired Pizza-Opening Transition for Our Story (0.88s graceful speed) */}
      <MenuPizzaReveal
        category="All"
        triggerKey="our-story-pizza"
        mode="initial"
        titleOverride="Our Story"
        subtitleOverride="Simple Things Done Right · Waghodia Road Café"
      />

      {/* Espresso Story Masthead with Animated Pizza Chapter Wheel */}
      <section className="relative bg-[#120E0C] text-[#FAF6EE] pt-8 sm:pt-14 pb-10 sm:pb-14 overflow-hidden">
        <GentleSticker rotate={-14} className="hidden lg:block absolute top-10 left-8 w-20">
          <BasilAccentSVG />
        </GentleSticker>
        <GentleSticker rotate={15} className="hidden lg:block absolute top-14 right-8 w-20">
          <ArtisanSliceSVG />
        </GentleSticker>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E0B45C]">
              Our Story · Waghodia Road Café
            </p>
            <h1 className="mt-2 font-serif italic text-[34px] sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Simple Things Done Right
            </h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#FAF6EE]/85 leading-relaxed">
              Located opposite Sumandeep Vidhyapeeth at GF 22, Arcade, Neopolitan Pizza blends
              relaxed botanical café warmth with an expansive menu designed for college students,
              young professionals, couples, and families.
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed">
              From our classic Italian Margherita and Tandoori Paneer Supreme to BBQ Chicken
              Supreme, creamy Alfredo Pasta, Mediterranean salads, signature cold coffee, and
              Student Sharing Combos, every plate is crafted for memorable casual dining.
            </p>
          </motion.div>

          {/* Animated Pizza-Style Story Visual Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[16/11] border border-[#E0B45C]/35 shadow-2xl bg-[#1A1512]">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorNeonBrick}
                alt="Inside Neopolitan Pizza dining hall with brick wall and green booths"
                title="Neopolitan Pizza Interior"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#120E0C]/70 via-transparent to-transparent pointer-events-none"
              />
              {/* Floating Self-Spinning Pizza Seal */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#120E0C]/90 border border-[#E0B45C]/70 p-2 shadow-xl"
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                  <circle cx="50" cy="50" r="44" fill="#E0B45C" stroke="#C48131" strokeWidth="4" />
                  <circle cx="50" cy="50" r="35" fill="#B82925" />
                  <circle cx="38" cy="38" r="7" fill="#FFF8E8" />
                  <circle cx="63" cy="39" r="6.5" fill="#FFF8E8" />
                  <circle cx="50" cy="53" r="7.5" fill="#FFF8E8" />
                  <circle cx="37" cy="64" r="6.5" fill="#FFF8E8" />
                  <circle cx="64" cy="63" r="7" fill="#FFF8E8" />
                  <ellipse cx="50" cy="30" rx="5.5" ry="2.8" fill="#59634A" />
                  <ellipse cx="32" cy="52" rx="5.5" ry="2.8" transform="rotate(28 32 52)" fill="#59634A" />
                  <g stroke="#120E0C" strokeOpacity="0.35" strokeWidth="1.5">
                    <line x1="50" y1="6" x2="50" y2="94" />
                    <line x1="6" y1="50" x2="94" y2="50" />
                    <line x1="19" y1="19" x2="81" y2="81" />
                    <line x1="81" y1="19" x2="19" y2="81" />
                  </g>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <JellyWave fill="#120E0C" />

      {/* Interactive Pizza-Slice Story Wheel Section */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white rounded-3xl border border-[#1C1B19]/12 shadow-sm p-5 sm:p-8 lg:p-10"
          >
            {/* Self-Spinning Animated Story Pizza */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-56 h-56 sm:w-68 sm:h-68 flex items-center justify-center">
                <motion.svg
                  viewBox="0 0 220 220"
                  fill="none"
                  className="w-full h-full drop-shadow-xl"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                  aria-hidden="true"
                >
                  <circle cx="110" cy="110" r="98" fill="#E0B45C" stroke="#C48131" strokeWidth="8" />
                  <circle cx="110" cy="110" r="82" fill="#B82925" />

                  {/* Warm Golden Slice Glow */}
                  <path
                    d="M110 110 L110 28 A82 82 0 0 1 192 110 Z"
                    fill="#E0B45C"
                    fillOpacity="0.28"
                  />

                  <circle cx="82" cy="78" r="14" fill="#FFF9EC" />
                  <circle cx="142" cy="76" r="13" fill="#FFF9EC" />
                  <circle cx="110" cy="110" r="15" fill="#FFF9EC" />
                  <circle cx="80" cy="142" r="13" fill="#FFF9EC" />
                  <circle cx="144" cy="140" r="14" fill="#FFF9EC" />
                  <ellipse cx="144" cy="54" rx="10" ry="4.5" transform="rotate(-20 144 54)" fill="#59634A" />
                  <ellipse cx="66" cy="108" rx="10" ry="4.5" transform="rotate(24 66 108)" fill="#59634A" />
                  <ellipse cx="114" cy="166" rx="10" ry="4.5" transform="rotate(-14 114 166)" fill="#59634A" />

                  <g stroke="#120E0C" strokeOpacity="0.35" strokeWidth="2.5">
                    <line x1="110" y1="12" x2="110" y2="208" />
                    <line x1="12" y1="110" x2="208" y2="110" />
                    <line x1="40" y1="40" x2="180" y2="180" />
                    <line x1="180" y1="40" x2="40" y2="180" />
                  </g>
                </motion.svg>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#B82925] text-center">
                Four Chapters · Always Fresh
              </p>
            </div>

            {/* 4 Story Chapter Selectors */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B82925]">
                  Four Slices of Our Café
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-4xl font-bold text-[#1C1B19]">
                  Crafted Slice by Slice on Waghodia Road
                </h2>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 list-none p-0 m-0">
                {STORY_CHAPTERS.map((chapter, idx) => {
                  const isActive = activeSlice === idx;
                  return (
                    <li key={chapter.slice}>
                      <motion.button
                        type="button"
                        onClick={() => setActiveSlice(idx)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                        className={`w-full h-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#120E0C] text-[#FAF6EE] border-[#E0B45C] shadow-lg'
                            : 'bg-[#FAF6EE] text-[#1C1B19] border-[#1C1B19]/12 hover:border-[#B82925]/45'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider block ${
                            isActive ? 'text-[#E0B45C]' : 'text-[#B82925]'
                          }`}
                        >
                          {chapter.slice}
                        </span>
                        <span className="mt-1 block font-serif text-lg font-bold">
                          {chapter.title}
                        </span>
                        <span
                          className={`mt-1 block text-xs leading-relaxed ${
                            isActive ? 'text-[#FAF6EE]/80' : 'text-[#1C1B19]/75'
                          }`}
                        >
                          {chapter.detail}
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kitchen Craft Philosophy */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-8 sm:mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B82925]">
              Kitchen Craft
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19]">
              Fresh Ingredients, Honest Value &amp; Thoughtful Variety
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CRAFT_PILLARS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: idx * 0.12,
                  duration: 0.88,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-[#1C1B19]/10 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/12 flex items-center justify-center text-[#B82925]">
                  <card.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#1C1B19]">{card.title}</h3>
                <p className="mt-2 text-sm text-[#1C1B19]/75 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photographs & Highlights */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                src: UPLOADED_PHOTOS.interiorDiningRoom,
                alt: 'Dining booths inside Neopolitan Pizza Waghodia',
                title: 'Main Dining Room',
              },
              {
                src: OFFICIAL_PRODUCT_IMAGES.P003,
                alt: 'Paneer Tikka Delight artisan pizza',
                title: 'Paneer Tikka Delight',
              },
              {
                src: OFFICIAL_PRODUCT_IMAGES.P018,
                alt: 'Creamy Alfredo White Sauce Pasta',
                title: 'Alfredo White Sauce Pasta',
              },
              {
                src: UPLOADED_PHOTOS.interiorEveningGlass,
                alt: 'Evening glass facade of Neopolitan Pizza',
                title: 'Storefront View',
              },
            ].map((frame, i) => (
              <motion.div
                key={frame.title}
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.88,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#1C1B19]/10 shadow-sm hover:shadow-lg transition-shadow bg-[#EAE2D3]"
              >
                <ProductVisual
                  src={frame.src}
                  alt={frame.alt}
                  title={frame.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1B19] leading-tight">
              The Waghodia Road Café Experience
            </h2>
            <p className="text-sm sm:text-base text-[#1C1B19]/80 leading-relaxed">
              Open daily from 11:00 AM to 11:00 PM opposite Sumandeep Vidhyapeeth, our café welcomes
              guests for cozy booth dining, group reservations, quick student takeaways, and online
              delivery.
            </p>

            <div className="p-5 rounded-2xl bg-white border border-[#1C1B19]/12 shadow-xs space-y-2 text-xs sm:text-sm text-[#1C1B19]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B82925]">
                Café Highlights
              </p>
              <p>
                <strong>Dining Modes:</strong> Dine-In · Table Reservations · Takeaway · Home
                Delivery
              </p>
              <p>
                <strong>Specialties:</strong> Veg &amp; Non-Veg Pizzas, Cheese Burst Garlic Bread,
                Gourmet Pastas, Indian Starters, Desserts &amp; Student Combos
              </p>
              <p>
                <strong>Student Privilege:</strong> Extra 5% Off for Students (Code: STUDENT5)
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="px-5 sm:px-6 py-3 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 sm:px-6 py-3 rounded-full bg-[#120E0C] text-white text-sm font-semibold hover:bg-[#2c2521] transition-colors cursor-pointer whitespace-nowrap"
              >
                Reserve Table
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Academic Attribution Notice */}
      <section className="py-8 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/25 p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E0B45C]">
              Academic Project Attribution
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#FAF6EE]/85 leading-relaxed max-w-4xl">
              This is an independent student project developed by{' '}
              <strong className="text-white">Shlok Negi</strong> for the{' '}
              <strong className="text-white">IIMB BBA DBE Website Development Course</strong>,
              created with permission strictly for academic purposes and not for commercial or
              financial use.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
