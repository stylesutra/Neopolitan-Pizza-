import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface RollingMeterNumberProps {
  /** Target value as a formatted string, e.g. "249", "4.7", "10,000+", "11", "4", "900" */
  value: string | number;
  /** Optional prefix such as "₹" */
  prefix?: string;
  /** Optional suffix such as "+" */
  suffix?: string;
  /** Visual variant: 'inline' for menu price tags, 'drum' for mechanical petrol-pump counter boxes */
  variant?: 'inline' | 'drum';
  /** Extra classes applied to wrapper */
  className?: string;
}

const DIGIT_STRIP = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function RollingDigitColumn({
  digit,
  columnIndex,
  totalDigits,
  active,
  cycleTick,
  variant,
}: {
  digit: number;
  columnIndex: number;
  totalDigits: number;
  active: boolean;
  cycleTick: number;
  variant: 'inline' | 'drum';
}) {
  const [step, setStep] = useState(0);
  const [instant, setInstant] = useState(true);

  useEffect(() => {
    if (!active) {
      setInstant(true);
      setStep(0);
      return;
    }

    if (cycleTick === 0) {
      // First entrance onto screen: roll cleanly from 0 through a full wheel rotation to target digit
      const raf = window.requestAnimationFrame(() => {
        setInstant(false);
        setStep(digit + 10);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    // Continuous mechanical roll while section stays on screen:
    // Jump silently from (digit + 10) -> (digit) (visually identical digit), then roll forward -> (digit + 10)
    setInstant(true);
    setStep(digit);

    const timer = window.setTimeout(() => {
      setInstant(false);
      setStep(digit + 10);
    }, 45);

    return () => window.clearTimeout(timer);
  }, [active, cycleTick, digit]);

  const translatePercent = (step * 100) / DIGIT_STRIP.length;
  const duration = 1.1 + (totalDigits - 1 - columnIndex) * 0.14;

  return (
    <span
      className={`relative inline-flex overflow-hidden align-middle select-none tabular-nums ${
        variant === 'drum'
          ? 'h-[1.5em] w-[0.95em] items-start justify-center rounded-md bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/45 shadow-[inset_0_3px_6px_rgba(0,0,0,0.85),inset_0_-3px_6px_rgba(0,0,0,0.85)] mx-[1px]'
          : 'h-[1.22em] w-[0.64em] items-start justify-center rounded-[4px] bg-[#120E0C] text-[#E0B45C] border border-[#E0B45C]/30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.75)] mx-[0.5px]'
      }`}
      aria-hidden="true"
    >
      <motion.span
        initial={false}
        animate={{ y: `-${translatePercent}%` }}
        transition={
          instant
            ? { duration: 0 }
            : {
                duration,
                delay: columnIndex * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }
        }
        className="flex flex-col w-full leading-none"
      >
        {DIGIT_STRIP.map((char, idx) => (
          <span
            key={idx}
            className={`w-full shrink-0 flex items-center justify-center leading-none ${
              variant === 'drum' ? 'h-[1.5em]' : 'h-[1.22em]'
            }`}
          >
            {char}
          </span>
        ))}
      </motion.span>
      {/* Subtle Horizontal Drum Seam Highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[25%] bg-gradient-to-b from-black/45 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-black/45 to-transparent"
      />
    </span>
  );
}

export function RollingMeterNumber({
  value,
  prefix = '',
  suffix = '',
  variant = 'inline',
  className = '',
}: RollingMeterNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.15 });
  const [cycleTick, setCycleTick] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) {
      setCycleTick(0);
      return;
    }

    const interval = window.setInterval(() => {
      setCycleTick((prev) => prev + 1);
    }, 3400);

    return () => window.clearInterval(interval);
  }, [inView, reducedMotion]);

  const rawStr = `${prefix}${value}${suffix}`;
  const chars = rawStr.split('');
  const numericIndices = chars
    .map((c, idx) => (/^\d$/.test(c) ? idx : -1))
    .filter((idx) => idx !== -1);

  return (
    <span
      ref={ref}
      aria-label={rawStr}
      className={`inline-flex items-center font-bold tabular-nums leading-none ${className}`}
    >
      <span className="sr-only">{rawStr}</span>
      {chars.map((char, idx) => {
        if (/^\d$/.test(char) && !reducedMotion) {
          const digitOrder = numericIndices.indexOf(idx);
          return (
            <RollingDigitColumn
              key={`${idx}-${char}`}
              digit={Number(char)}
              columnIndex={digitOrder}
              totalDigits={numericIndices.length}
              active={inView}
              cycleTick={cycleTick}
              variant={variant}
            />
          );
        }
        return (
          <span
            key={`${idx}-${char}`}
            aria-hidden="true"
            className={
              variant === 'drum'
                ? 'px-[2px] text-[#E0B45C] font-bold'
                : 'px-[1.5px] font-bold'
            }
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}
