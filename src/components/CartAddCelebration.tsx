import { AnimatePresence, motion } from 'motion/react';
import type { MenuCategory } from '../types';
import { CategoryAnimatedArtwork, getCategoryCartTagline } from './CategoryAnimations';

export interface CartAddEvent {
  id: number;
  name: string;
  category: MenuCategory;
  variantLabel?: string;
}

interface CartAddCelebrationProps {
  event: CartAddEvent | null;
  totalBagCount: number;
  onOpenCart: () => void;
}

export function CartAddCelebration({
  event,
  totalBagCount,
  onOpenCart,
}: CartAddCelebrationProps) {
  return (
    <>
      {/* 11-Category Distinct Animated Dish Spotlight Rising Toward Bag */}
      <AnimatePresence>
        {event && (
          <motion.div
            key={`spotlight-${event.id}`}
            initial={{ opacity: 0, scale: 0.35, y: 28, rotate: -10 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.35, 1.12, 1, 0.55],
              y: [28, -14, -44, -135],
              rotate: [-10, 6, -3, 10],
            }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 sm:left-auto sm:right-14 sm:translate-x-0 z-[60] pointer-events-none select-none no-print"
            aria-hidden="true"
          >
            <div className="relative w-24 h-24 rounded-full bg-[#120E0C]/95 border-2 border-[#E0B45C] shadow-[0_18px_45px_rgba(18,14,12,0.55)] flex items-center justify-center p-2.5">
              <div
                className="absolute -inset-2 rounded-full border border-[#E0B45C]/40 animate-ping"
                style={{ animationDuration: '1.25s' }}
              />
              <CategoryAnimatedArtwork category={event.category} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category-Animated Add-to-Bag Notification Card */}
      <AnimatePresence>
        {event && (
          <motion.div
            key={`toast-${event.id}`}
            role="status"
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 z-40 bg-[#120E0C] text-[#FAF6EE] px-4 py-3 rounded-2xl shadow-2xl border border-[#E0B45C]/55 flex items-center justify-between sm:justify-start gap-3 max-w-md no-print"
          >
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-[#E0B45C]/35 p-1 shrink-0 flex items-center justify-center overflow-hidden">
              <CategoryAnimatedArtwork category={event.category} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">
                {event.name}
                {event.variantLabel ? ` (${event.variantLabel})` : ''}
              </p>
              <p className="text-[11px] text-[#E0B45C] truncate">
                {getCategoryCartTagline(event.category)}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="px-3.5 py-1.5 rounded-full bg-[#E0B45C] text-[#120E0C] text-xs font-bold hover:bg-white transition-colors shrink-0 cursor-pointer tabular-nums"
            >
              View Bag ({totalBagCount})
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
