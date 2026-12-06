import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ProductVisualProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  focusClass?: string;
  loading?: 'lazy' | 'eager';
}

export function ProductVisual({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  focusClass = 'object-center',
  loading = 'lazy',
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE1D2] to-[#DDD1BD] text-[#20201E]/70 p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 mb-2 text-[#B83A2D]" aria-hidden="true" />
        <span className="font-serif text-sm font-semibold text-[#20201E] line-clamp-2">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${focusClass}`}
    />
  );
}
