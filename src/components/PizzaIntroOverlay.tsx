import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PizzaIntro3D } from './PizzaIntro3D';

interface PizzaIntroOverlayProps {
  visible: boolean;
  onFinish: () => void;
}

export function PizzaIntroOverlay({ visible, onFinish }: PizzaIntroOverlayProps) {
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    if (!visible) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => onFinishRef.current(), 450);
      return () => window.clearTimeout(quickTimer);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#120E0C] overflow-hidden select-none no-print"
          role="dialog"
          aria-modal="true"
          aria-label="3D wood-fired pizza making opening animation"
        >
          {/* Minimal Skip Control Top-Right */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-30">
            <button
              type="button"
              onClick={onFinish}
              className="px-4 py-2 rounded-full border border-[#E0B45C]/60 bg-[#1B1410] text-xs sm:text-sm font-semibold text-[#E0B45C] hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors cursor-pointer"
            >
              Skip Intro →
            </button>
          </div>

          <PizzaIntro3D onFinish={onFinish} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
