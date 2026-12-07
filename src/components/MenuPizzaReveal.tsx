import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CategoryAnimatedArtwork,
  getCategoryActionLabel,
  type CategoryVisualKey,
} from './CategoryAnimations';

interface MenuPizzaRevealProps {
  category?: CategoryVisualKey;
  triggerKey?: string | number;
  mode?: 'initial' | 'category';
  titleOverride?: string;
  subtitleOverride?: string;
  onComplete?: () => void;
}

/**
 * Pizza-style & category-matched opening curtain transition tuned at a calm,
 * deliberate 0.85s–0.90s animation speed:
 * - On initial Menu entry ('All') or Our Story ('titleOverride'): baked wood-fired
 *   pizza slices in two and glides smoothly open.
 * - When opening any of the 11 Menu category tabs: spotlights that exact category's
 *   animated dish before parting smoothly to unveil the section.
 * Click anywhere to skip instantly.
 */
export function MenuPizzaReveal({
  category = 'All',
  triggerKey = 'initial',
  mode = 'initial',
  titleOverride,
  subtitleOverride,
  onComplete,
}: MenuPizzaRevealProps) {
  const [phase, setPhase] = useState<'showcase' | 'split' | 'done'>('showcase');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPhase('done');
      onComplete?.();
      return;
    }

    setPhase('showcase');
    const splitDelay = mode === 'initial' ? 900 : 720;
    const doneDelay = mode === 'initial' ? 1820 : 1620;

    const splitTimer = window.setTimeout(() => setPhase('split'), splitDelay);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, doneDelay);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [triggerKey, mode, onComplete]);

  const isPizzaWheel = category === 'All';
  const heading = titleOverride ?? (isPizzaWheel ? 'Menu' : category);
  const subcopy = subtitleOverride ?? getCategoryActionLabel(category);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key={`reveal-${String(triggerKey)}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => {
            setPhase('done');
            onComplete?.();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden cursor-pointer select-none no-print"
          role="presentation"
        >
          {/* Left Curtain Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={phase === 'split' ? { x: '-100%' } : { x: '0%' }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#120E0C] border-r border-[#E0B45C]/35 flex items-center justify-end overflow-hidden"
          >
            {isPizzaWheel && (
              <motion.div
                initial={{ scale: 0.45, rotate: -95, opacity: 0 }}
                animate={
                  phase === 'split'
                    ? { scale: 1.05, rotate: -14, opacity: 1 }
                    : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
                className="translate-x-1/2 w-52 h-52 sm:w-72 sm:h-72 shrink-0 opacity-90"
              >
                <PizzaHearthHalfSVG />
              </motion.div>
            )}
          </motion.div>

          {/* Right Curtain Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={phase === 'split' ? { x: '100%' } : { x: '0%' }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#120E0C] border-l border-[#E0B45C]/35 flex items-center justify-start overflow-hidden"
          >
            {isPizzaWheel && (
              <motion.div
                initial={{ scale: 0.45, rotate: -95, opacity: 0 }}
                animate={
                  phase === 'split'
                    ? { scale: 1.05, rotate: 14, opacity: 1 }
                    : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
                className="-translate-x-1/2 w-52 h-52 sm:w-72 sm:h-72 shrink-0 opacity-90"
              >
                <PizzaHearthHalfSVG />
              </motion.div>
            )}
          </motion.div>

          {/* Center Category-Matched / Pizza-Story Spotlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={
              phase === 'split'
                ? { opacity: 0, scale: 1.15 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 pointer-events-none"
          >
            {!isPizzaWheel && (
              <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-[#1C1512] border-2 border-[#E0B45C]/70 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-4 mb-4 flex items-center justify-center">
                <CategoryAnimatedArtwork category={category} />
              </div>
            )}

            <div className="px-6 py-2.5 rounded-2xl bg-[#120E0C]/92 border border-[#E0B45C]/65 shadow-2xl max-w-xs sm:max-w-md">
              <p className="font-serif italic text-2xl sm:text-3xl font-bold text-[#FAF6EE]">
                {heading}
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#E0B45C]">
                {subcopy}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PizzaHearthHalfSVG() {
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full drop-shadow-2xl" fill="none" aria-hidden="true">
      <circle cx="120" cy="120" r="102" fill="#E0B45C" stroke="#D39D4A" strokeWidth="10" />
      <circle cx="120" cy="120" r="84" fill="#B82925" />
      <circle cx="92" cy="88" r="16" fill="#FFF8E8" />
      <circle cx="150" cy="92" r="15" fill="#FFF8E8" />
      <circle cx="120" cy="122" r="18" fill="#FFF8E8" />
      <circle cx="90" cy="150" r="15" fill="#FFF8E8" />
      <circle cx="152" cy="148" r="16" fill="#FFF8E8" />
      <ellipse cx="120" cy="76" rx="12" ry="6" transform="rotate(-18 120 76)" fill="#59634A" />
      <ellipse cx="78" cy="122" rx="12" ry="6" transform="rotate(24 78 122)" fill="#59634A" />
      <ellipse cx="162" cy="120" rx="12" ry="6" transform="rotate(-26 162 120)" fill="#59634A" />
      <ellipse cx="122" cy="166" rx="12" ry="6" transform="rotate(14 122 166)" fill="#59634A" />
      <g stroke="#120E0C" strokeOpacity="0.4" strokeWidth="2.5">
        <line x1="120" y1="18" x2="120" y2="222" />
        <line x1="18" y1="120" x2="222" y2="120" />
        <line x1="48" y1="48" x2="192" y2="192" />
        <line x1="192" y1="48" x2="48" y2="192" />
      </g>
    </svg>
  );
}
