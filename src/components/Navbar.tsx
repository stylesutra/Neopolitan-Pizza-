import { useEffect, useState } from 'react';
import { MapPin, Menu as MenuIcon, Phone, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PageRoute } from '../types';
import { BRAND_ASSETS } from '../utils/assets';
import { DEFAULT_SITE_CONFIG } from '../data/restaurantData';
import { ArtisanSliceSVG, BasilAccentSVG, GentleSticker } from './RetroUi';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'offers', label: 'Offers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate, cartCount, onOpenCart }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 md:h-[72px] bg-[#120E0C]/95 backdrop-blur-md border-b border-[#E0B45C]/20 text-[#FAF6EE] no-print">
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: New Wood-Fired Oven Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="inline-flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C] rounded-xl cursor-pointer"
          >
            <img
              src={BRAND_ASSETS.logoCrest}
              alt="Neopolitan Pizza wood-fired oven emblem"
              className="h-9 sm:h-11 w-auto object-contain rounded-lg transition-transform duration-200 group-hover:scale-105"
            />
            <div className="text-left leading-none">
              <span className="font-serif italic text-lg sm:text-xl font-bold text-white tracking-tight block">
                Neopolitan Pizza
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-[#E0B45C] mt-0.5">
                Waghodia Road
              </span>
            </div>
          </button>

          {/* Zone 2: Clean Single-Line Editorial Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C] rounded ${
                    active ? 'text-[#E0B45C] font-semibold' : 'text-[#FAF6EE]/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E0B45C] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Bag, Order CTA & Full-Screen Explore Drawer */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <motion.button
              key={`bag-btn-${cartCount}`}
              initial={cartCount > 0 ? { scale: 1.18 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-[#FAF6EE] hover:border-[#E0B45C]/60 hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C]"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 16 }}
                className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B82925] text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
              >
                {cartCount}
              </motion.span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => handleNav('menu')}
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              Order Now
            </motion.button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
              aria-expanded={drawerOpen}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-full border border-[#E0B45C]/40 bg-white/5 text-[#FAF6EE] hover:border-[#E0B45C] hover:text-[#E0B45C] transition-colors cursor-pointer"
            >
              <MenuIcon className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline text-xs font-semibold uppercase tracking-wider">
                Explore
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Burger Hood Inspired Full-Screen Animated Drawer (Upscale Espresso + Gold) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#120E0C]/98 backdrop-blur-lg text-[#FAF6EE] flex flex-col justify-between overflow-y-auto px-5 sm:px-10 py-6 no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E0B45C]/20 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_ASSETS.logoCrest}
                  alt="Neopolitan Pizza emblem"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
                <span className="font-serif italic text-xl sm:text-2xl font-bold text-white">
                  Neopolitan Pizza
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E0B45C] text-[#120E0C] text-xs sm:text-sm font-bold hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <GentleSticker rotate={-12} className="hidden lg:block absolute top-28 right-16 w-24 opacity-85">
              <ArtisanSliceSVG />
            </GentleSticker>
            <GentleSticker rotate={16} className="hidden lg:block absolute bottom-28 right-36 w-20 opacity-85">
              <BasilAccentSVG />
            </GentleSticker>

            <div className="my-auto py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 max-w-4xl">
              {(
                [
                  ['home', 'Home'],
                  ['menu', 'Full Menu'],
                  ['offers', 'Offers & Combos'],
                  ['about', 'Our Café Story'],
                  ['gallery', 'Interior Gallery'],
                  ['contact', 'Reserve a Table'],
                  ['admin', 'Store & Menu Manager'],
                ] as [PageRoute, string][]
              ).map(([route, label], idx) => {
                const active = currentPage === route;
                return (
                  <motion.button
                    key={route}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    onClick={() => handleNav(route)}
                    className={`text-left font-serif text-2xl sm:text-4xl lg:text-5xl font-bold py-2 transition-all hover:translate-x-2 cursor-pointer ${
                      active ? 'text-[#E0B45C] italic' : 'text-[#FAF6EE] hover:text-[#E0B45C]'
                    }`}
                  >
                    {label}
                  </motion.button>
                );
              })}
            </div>

            <div className="pt-5 border-t border-[#E0B45C]/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 text-xs sm:text-sm text-[#FAF6EE]/80">
                <p className="flex items-center gap-2 text-[#E0B45C] font-semibold">
                  <motion.span
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    className="inline-flex shrink-0"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </motion.span>
                  <span>Opp. Sumandeep Vidhyapeeth, Waghodia Road, Gujarat</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0 text-[#E0B45C]" aria-hidden="true" />
                  <a href={`tel:${DEFAULT_SITE_CONFIG.phone}`} className="underline tabular-nums">
                    {DEFAULT_SITE_CONFIG.phone}
                  </a>
                  <span>· Open Daily 11:00 AM – 11:00 PM</span>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex gap-3">
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="px-5 py-2.5 rounded-full border border-[#E0B45C]/50 text-[#FAF6EE] text-xs sm:text-sm font-semibold hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors cursor-pointer"
                >
                  Reserve Table
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('menu')}
                  className="px-6 py-2.5 rounded-full bg-[#B82925] text-white text-xs sm:text-sm font-semibold hover:bg-[#991F1B] transition-colors cursor-pointer"
                >
                  Order Online
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
