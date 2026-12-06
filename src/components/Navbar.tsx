import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { PageRoute } from '../types';
import { BRAND_ASSETS } from '../utils/assets';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'offers', label: 'Offers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate, cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-[#120E0C]/95 backdrop-blur-md border-b border-[#E0B45C]/15 text-[#FAF6EE] no-print">
      <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6 lg:gap-8">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C] rounded-lg min-w-0"
        >
          <img
            src={BRAND_ASSETS.logoCrest}
            alt="Neopolitan Pizza emblem"
            className="h-8 sm:h-10 w-auto object-contain shrink-0"
          />
          <span className="font-serif text-[15px] sm:text-xl font-bold tracking-[0.04em] sm:tracking-[0.06em] text-[#FAF6EE] group-hover:text-[#E0B45C] transition-colors truncate">
            NEOPOLITAN PIZZA
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C] rounded ${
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

        {/* Zone 3: Cart & Primary Order Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-[#FAF6EE] hover:border-[#E0B45C]/50 hover:bg-white/10 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B82925] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('menu')}
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors shadow-md whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B45C]"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#E0B45C]/40 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#120E0C]/98 backdrop-blur-md border-b border-[#E0B45C]/25 px-4 py-4 shadow-2xl">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#B82925] text-white font-semibold'
                      : 'text-[#FAF6EE]/85 hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#E0B45C]" />}
                </button>
              );
            })}
            <div className="pt-2 mt-1 border-t border-white/10 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="py-2.5 px-3 rounded-full border border-[#E0B45C]/50 text-[#FAF6EE] text-xs font-semibold text-center"
              >
                Reserve a Table
              </button>
              <button
                type="button"
                onClick={() => handleNav('menu')}
                className="py-2.5 px-3 rounded-full bg-[#E0B45C] text-[#120E0C] text-xs font-bold text-center"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
