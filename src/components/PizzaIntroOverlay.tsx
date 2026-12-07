import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../utils/assets';

interface PizzaIntroOverlayProps {
  visible: boolean;
  onFinish: () => void;
}

const STEPS = [
  {
    key: 'dough',
    short: '1. Dough',
    caption: 'Step 1 · Hand-stretching fresh sourdough...',
  },
  {
    key: 'sauce',
    short: '2. Sauce & Cheese',
    caption: 'Step 2 · Swirling tomato sauce & dropping mozzarella...',
  },
  {
    key: 'bake',
    short: '3. Wood-Fired',
    caption: 'Step 3 · Adding basil & baking in the brick oven...',
  },
  {
    key: 'logo',
    short: '4. Ready',
    caption: 'Fresh from the brick oven — Welcome to Neopolitan Pizza',
  },
];

export function PizzaIntroOverlay({ visible, onFinish }: PizzaIntroOverlayProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!visible) return;
    setStep(0);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const quickTimer = window.setTimeout(onFinish, 500);
      return () => window.clearTimeout(quickTimer);
    }

    const t1 = window.setTimeout(() => setStep(1), 950);
    const t2 = window.setTimeout(() => setStep(2), 1950);
    const t3 = window.setTimeout(() => setStep(3), 3000);
    const tDone = window.setTimeout(onFinish, 4350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#120E0C] text-[#FAF6EE] flex flex-col items-center justify-center px-5 overflow-hidden select-none no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Crafting your wood-fired pizza step by step"
        >
          {/* Dynamic Brick-Oven Radial Glow */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: step === 2 ? 1 : step === 3 ? 0.85 : 0.45,
              scale: step === 2 ? 1.12 : 1,
            }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,41,37,0.34)_0%,rgba(224,180,92,0.14)_36%,transparent_70%)]"
          />

          {/* Top Skip Control */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-20">
            <button
              type="button"
              onClick={onFinish}
              className="px-4 py-2 rounded-full border border-[#E0B45C]/45 bg-white/5 text-xs sm:text-sm font-semibold text-[#E0B45C] hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors cursor-pointer"
            >
              Skip Intro →
            </button>
          </div>

          {/* Center Stage: Step-by-Step Pizza Creation -> Brick Oven Emblem Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
              {/* Step 1-3: Crafting the Pizza */}
              <motion.div
                animate={{
                  scale: step === 3 ? 0.72 : 1,
                  opacity: step === 3 ? 0.16 : 1,
                  y: step === 3 ? 16 : 0,
                }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full relative flex items-center justify-center"
              >
                {/* Brick-Oven Flame Halo (Active in Step 3: Wood-Fired) */}
                <AnimatePresence>
                  {step >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: [1, 1.05, 1] }}
                      exit={{ opacity: 0 }}
                      transition={{
                        opacity: { duration: 0.35 },
                        scale: { repeat: Infinity, duration: 1.4, ease: 'easeInOut' },
                      }}
                      className="absolute inset-0 rounded-full border-2 border-[#E0B45C]/50 shadow-[0_0_48px_rgba(224,180,92,0.38)]"
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>

                <svg viewBox="0 0 240 240" className="w-full h-full" fill="none" aria-hidden="true">
                  {/* Stone Hearth Peel Outline */}
                  <circle
                    cx="120"
                    cy="120"
                    r="108"
                    stroke="#E0B45C"
                    strokeOpacity="0.22"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {/* Flour Dust Particles (Step 1) */}
                  {[
                    { cx: 52, cy: 62, delay: 0.05 },
                    { cx: 186, cy: 68, delay: 0.12 },
                    { cx: 46, cy: 168, delay: 0.18 },
                    { cx: 192, cy: 172, delay: 0.24 },
                    { cx: 120, cy: 36, delay: 0.15 },
                  ].map((dot, idx) => (
                    <motion.circle
                      key={idx}
                      cx={dot.cx}
                      cy={dot.cy}
                      r="3"
                      fill="#FAF6EE"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0, 0.75, 0], scale: [0.4, 1.4, 0.6] }}
                      transition={{ delay: dot.delay, duration: 1.1 }}
                    />
                  ))}

                  {/* STEP 1: Hand-Stretched Golden Dough Spinning Out */}
                  <motion.circle
                    cx="120"
                    cy="120"
                    r="88"
                    fill="#F2D7A4"
                    stroke={step >= 2 ? '#C48131' : '#DAA352'}
                    strokeWidth="12"
                    initial={{ scale: 0.2, rotate: -140, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: '120px 120px' }}
                  />

                  {/* STEP 2: Tomato Sauce Flood + Ladle Swirl */}
                  <motion.circle
                    cx="120"
                    cy="120"
                    r="74"
                    fill="#B82925"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={step >= 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: '120px 120px' }}
                  />
                  <motion.path
                    d="M120 120 C120 105, 138 102, 142 118 C146 138, 114 152, 98 134 C80 112, 102 74, 136 78 C170 82, 178 134, 148 158"
                    stroke="#E55B4F"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={step >= 1 ? { pathLength: 1, opacity: 0.92 } : { pathLength: 0, opacity: 0 }}
                    transition={{ delay: 0.2, duration: 0.65, ease: 'easeOut' }}
                  />

                  {/* STEP 2: Fresh Mozzarella Medallions Dropping */}
                  {[
                    { cx: 92, cy: 96, r: 13, d: 0.35 },
                    { cx: 146, cy: 94, r: 12, d: 0.43 },
                    { cx: 118, cy: 122, r: 14, d: 0.51 },
                    { cx: 94, cy: 144, r: 12, d: 0.59 },
                    { cx: 148, cy: 142, r: 13, d: 0.67 },
                  ].map((m, idx) => (
                    <motion.circle
                      key={idx}
                      cx={m.cx}
                      cy={m.cy}
                      r={m.r}
                      fill="#FFF9EC"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={step >= 1 ? { scale: 1, opacity: 0.96 } : { scale: 0, opacity: 0 }}
                      transition={{
                        delay: m.d,
                        type: 'spring',
                        stiffness: 380,
                        damping: 18,
                      }}
                      style={{ transformOrigin: `${m.cx}px ${m.cy}px` }}
                    />
                  ))}

                  {/* STEP 3: Fresh Basil Leaves & Blistered Crust Char + Slice Lines */}
                  {[
                    { x: 118, y: 84, rot: -20, d: 0.05 },
                    { x: 82, y: 122, rot: 28, d: 0.14 },
                    { x: 148, y: 118, rot: -35, d: 0.22 },
                    { x: 120, y: 156, rot: 14, d: 0.3 },
                  ].map((leaf, idx) => (
                    <motion.ellipse
                      key={idx}
                      cx={leaf.x}
                      cy={leaf.y}
                      rx="11"
                      ry="5.5"
                      fill="#59634A"
                      stroke="#3C462E"
                      strokeWidth="2"
                      initial={{ scale: 0, opacity: 0, rotate: leaf.rot }}
                      animate={
                        step >= 2
                          ? { scale: 1, opacity: 1, rotate: leaf.rot }
                          : { scale: 0, opacity: 0 }
                      }
                      transition={{
                        delay: leaf.d,
                        type: 'spring',
                        stiffness: 340,
                        damping: 16,
                      }}
                      style={{ transformOrigin: `${leaf.x}px ${leaf.y}px` }}
                    />
                  ))}

                  {/* Crust Blister Marks on Bake */}
                  {[
                    { cx: 52, cy: 62 },
                    { cx: 188, cy: 64 },
                    { cx: 196, cy: 156 },
                    { cx: 46, cy: 158 },
                    { cx: 120, cy: 32 },
                  ].map((spot, idx) => (
                    <motion.circle
                      key={idx}
                      cx={spot.cx}
                      cy={spot.cy}
                      r="3.2"
                      fill="#5B2D12"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: step >= 2 ? 0.65 : 0 }}
                      transition={{ delay: 0.25 + idx * 0.05, duration: 0.3 }}
                    />
                  ))}

                  {/* Slice Cut Lines */}
                  <motion.g
                    stroke="#120E0C"
                    strokeOpacity="0.28"
                    strokeWidth="2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: step >= 2 ? 1 : 0 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                  >
                    <line x1="120" y1="32" x2="120" y2="208" />
                    <line x1="32" y1="120" x2="208" y2="120" />
                    <line x1="58" y1="58" x2="182" y2="182" />
                    <line x1="182" y1="58" x2="58" y2="182" />
                  </motion.g>
                </svg>
              </motion.div>

              {/* STEP 4: Dramatic Brick-Oven Emblem Logo Reveal */}
              <AnimatePresence>
                {step >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.65, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="relative rounded-3xl bg-[#120E0C]/95 border-2 border-[#E0B45C] px-7 py-5 shadow-[0_0_50px_rgba(224,180,92,0.35)]">
                      <img
                        src={BRAND_ASSETS.logoCrest}
                        alt="Neopolitan Pizza wood-fired emblem"
                        className="h-20 sm:h-24 w-auto mx-auto object-contain"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wordmark & Step Caption */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="mt-4 space-y-2.5 w-full"
            >
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#E0B45C]">
                Waghodia Road · Brick Oven Kitchen
              </p>
              <h2 className="font-serif italic text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Neopolitan Pizza
              </h2>
              <AnimatePresence mode="wait">
                <motion.p
                  key={step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-xs sm:text-sm text-[#FAF6EE]/85 min-h-[22px]"
                >
                  {STEPS[step]?.caption}
                </motion.p>
              </AnimatePresence>

              {/* Step-by-Step Progress Track */}
              <div className="pt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {STEPS.map((item, idx) => {
                  const active = idx === step;
                  const completed = idx < step;
                  return (
                    <span
                      key={item.key}
                      className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all duration-300 ${
                        active
                          ? 'bg-[#E0B45C] text-[#120E0C] scale-105'
                          : completed
                          ? 'bg-[#59634A]/60 text-white'
                          : 'bg-white/10 text-[#FAF6EE]/50'
                      }`}
                    >
                      {item.short}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
