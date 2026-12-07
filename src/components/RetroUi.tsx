import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface JellyWaveProps {
  fill: string;
  flip?: boolean;
  className?: string;
}

/**
 * Smooth organic wave transition borrowed cleanly from Burger Hood's section cadence,
 * tuned for subtle editorial elegance across espresso, cream, and brick-red bands.
 */
export function JellyWave({ fill, flip = false, className = '' }: JellyWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 88"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 md:h-16 block"
        fill="none"
      >
        <path
          d="M0 0H1440V36C1340 36 1280 78 1170 78C1060 78 1010 26 900 26C790 26 740 76 630 76C520 76 460 22 350 22C240 22 190 74 90 74C45 74 20 56 0 46V0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

interface GentleStickerProps {
  rotate?: number;
  className?: string;
  children: ReactNode;
}

export function GentleSticker({ rotate = -10, className = '', children }: GentleStickerProps) {
  return (
    <div
      aria-hidden="true"
      style={{ '--sticker-rot': `${rotate}deg` } as CSSProperties}
      className={`animate-float-gentle select-none pointer-events-none drop-shadow-[0_12px_18px_rgba(0,0,0,0.28)] ${className}`}
    >
      {children}
    </div>
  );
}

export function BasilAccentSVG({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className}>
      <path
        d="M28 112C22 66 56 28 114 24C114 84 78 118 28 112Z"
        fill="#59634A"
        stroke="#E0B45C"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M28 112C56 82 82 56 114 24"
        stroke="#E0B45C"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArtisanSliceSVG({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className}>
      <path
        d="M26 48C56 18 104 18 134 48L122 64C98 46 62 46 38 64L26 48Z"
        fill="#E0B45C"
        stroke="#120E0C"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M38 60C64 46 96 46 122 60L80 142L38 60Z"
        fill="#FAF6EE"
        stroke="#120E0C"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="80" r="10" fill="#B82925" />
      <circle cx="94" cy="86" r="9" fill="#B82925" />
      <circle cx="80" cy="110" r="8" fill="#B82925" />
      <ellipse cx="86" cy="68" rx="9" ry="4" transform="rotate(-22 86 68)" fill="#59634A" />
    </svg>
  );
}

/**
 * Refined cursor-tracking Pizza Mascot inspired by Burger Hood's expressive section,
 * rendered in Neopolitan Pizza's oven-gold, crimson, and espresso palette.
 */
export function OvenSliceTracker() {
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const angle = (180 / Math.PI) * Math.atan2(e.clientY - cy, e.clientX - cx) - 180;
      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="relative mx-auto w-[250px] sm:w-[330px] select-none pointer-events-none">
      <svg
        viewBox="0 0 380 250"
        fill="none"
        className="w-full h-auto drop-shadow-[0_14px_24px_rgba(18,14,12,0.35)]"
      >
        <path
          d="M34 86C90 22 290 22 346 86L312 120C270 76 110 76 68 120L34 86Z"
          fill="#E0B45C"
          stroke="#120E0C"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M52 100C100 58 280 58 328 100L190 236L52 100Z"
          fill="#FAF6EE"
          stroke="#120E0C"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="138" r="12" fill="#B82925" opacity="0.88" />
        <circle cx="270" cy="138" r="12" fill="#B82925" opacity="0.88" />
        <path
          d="M156 172C170 192 210 192 224 172"
          stroke="#120E0C"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>

      {/* Tracking Eyes */}
      <div className="absolute top-[34%] left-[37%] -translate-x-1/2 -translate-y-1/2">
        <div className="w-9 h-12 sm:w-11 sm:h-14 bg-white border-2 border-[#120E0C] rounded-[50%/60%] flex items-center justify-center overflow-hidden shadow-inner">
          <div className="relative w-[75%] h-[75%]">
            <div
              ref={leftPupilRef}
              className="absolute top-1/2 left-1/2 w-full h-5"
              style={{ transform: 'translate(-50%, -50%) rotate(0deg)' }}
            >
              <div className="w-3.5 h-5 sm:w-4 sm:h-6 bg-[#120E0C] rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-[34%] right-[37%] translate-x-1/2 -translate-y-1/2">
        <div className="w-9 h-12 sm:w-11 sm:h-14 bg-white border-2 border-[#120E0C] rounded-[50%/60%] flex items-center justify-center overflow-hidden shadow-inner">
          <div className="relative w-[75%] h-[75%]">
            <div
              ref={rightPupilRef}
              className="absolute top-1/2 left-1/2 w-full h-5"
              style={{ transform: 'translate(-50%, -50%) rotate(0deg)' }}
            >
              <div className="w-3.5 h-5 sm:w-4 sm:h-6 bg-[#120E0C] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
