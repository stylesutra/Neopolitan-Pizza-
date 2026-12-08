import { Clock, MapPin, Phone } from 'lucide-react';
import type { PageRoute, SiteConfig } from '../types';
import { BRAND_ASSETS } from '../utils/assets';

interface FooterProps {
  config: SiteConfig;
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ config, onNavigate }: FooterProps) {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#120E0C] text-[#FAF6EE] border-t border-[#E0B45C]/20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary with New Emblem Logo */}
          <div>
            <div className="inline-flex items-center gap-3">
              <img
                src={BRAND_ASSETS.logoFull}
                alt="Neopolitan Pizza — Brick Oven Pizzeria"
                className="h-14 w-auto object-contain rounded-xl"
              />
              <div>
                <p className="font-serif italic text-2xl font-bold text-white leading-none">
                  Neopolitan Pizza
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E0B45C] mt-1">
                  We Make Fresh · You Eat Fresh
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#FAF6EE]/75 leading-relaxed">
              Modern casual dining café &amp; online ordering at Waghodia Road. Artisan Veg &amp;
              Non-Veg pizzas, garlic breads, pastas, salads, starters, desserts, mocktails, and
              student combos.
            </p>
            <p className="mt-3 text-xs text-[#E0B45C] font-medium tabular-nums">
              ₹200–400 per person · Open Daily 11 AM – 11 PM
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-[#C5A36A] tracking-wider uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['menu', 'Full Menu'],
                  ['offers', 'Special Offers & Combos'],
                  ['gallery', 'Photo Gallery'],
                  ['about', 'Our Story'],
                  ['contact', 'Contact & Reservations'],
                ] as [PageRoute, string][]
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => go(route)}
                    className="text-[#FAF6EE]/80 hover:text-[#E0B45C] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h3 className="text-xs font-semibold text-[#C5A36A] tracking-wider uppercase">
              Visit Waghodia Road
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#FAF6EE]/80">
              <p className="flex items-start gap-2.5">
                <span className="relative flex items-center justify-center shrink-0 mt-1">
                  <span
                    aria-hidden="true"
                    className="absolute w-3.5 h-3.5 rounded-full bg-[#E0B45C]/40 animate-ping"
                  />
                  <MapPin className="relative w-4 h-4 text-[#C5A36A]" aria-hidden="true" />
                </span>
                <span>{config.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A36A] shrink-0" aria-hidden="true" />
                <span>{config.openingHours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A36A] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${config.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white tabular-nums font-medium"
                >
                  {config.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Offers & Store Manager */}
          <div>
            <h3 className="text-xs font-semibold text-[#C5A36A] tracking-wider uppercase">
              Offers &amp; Student Savings
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#FAF6EE]/80">
              <li>Free Coke (250ml) on orders above ₹299</li>
              <li>Free Garlic Bread &amp; Delivery above ₹499</li>
              <li>Free Classic Pizza on orders above ₹999</li>
              <li className="text-[#E0B45C] font-medium">
                Extra 5% Off for Students (Code: STUDENT5)
              </li>
            </ul>
            <button
              type="button"
              onClick={() => go('admin')}
              className="mt-6 inline-flex items-center px-4 py-2 rounded-full border border-[#C5A36A]/40 text-xs font-semibold text-[#C5A36A] hover:bg-[#C5A36A] hover:text-[#120E0C] transition-all hover:scale-105 cursor-pointer"
            >
              Store &amp; Menu Manager
            </button>
          </div>
        </div>

        {/* Academic Attribution & Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 space-y-4 text-xs text-[#FAF6EE]/65">
          <div className="rounded-xl bg-white/[0.04] border border-[#E0B45C]/20 px-4 py-3 text-center sm:text-left leading-relaxed text-[#FAF6EE]/80">
            <span className="font-semibold text-[#E0B45C]">Academic Project Notice: </span>
            This is an independent student project developed by{' '}
            <span className="font-semibold text-white">Shlok Negi</span> for the{' '}
            <span className="font-semibold text-white">
              IIMB BBA DBE Website Development Course
            </span>
            , created with permission strictly for academic purposes and not for commercial or
            financial use.
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Neopolitan Pizza, Waghodia Road.</p>
            <p>Dine-In · Takeaway · Online Ordering</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
