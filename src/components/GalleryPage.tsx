import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RESTAURANT_GALLERY } from '../data/restaurantData';
import type { GalleryPhoto } from '../types';
import { ProductVisual } from './ProductVisual';
import { JellyWave } from './RetroUi';

type GalleryTab = 'All' | GalleryPhoto['category'];

export function GalleryPage() {
  const [activeTab, setActiveTab] = useState<GalleryTab>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeTab === 'All'
      ? RESTAURANT_GALLERY
      : RESTAURANT_GALLERY.filter((item) => item.category === activeTab);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredPhotos.length]);

  const activePhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  return (
    <div className="bg-[#FAF6EE] text-[#1C1B19] min-h-screen pb-16 overflow-x-clip">
      {/* Espresso Masthead */}
      <section className="bg-[#120E0C] text-[#FAF6EE] pt-10 sm:pt-14 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E0B45C]">
              Dining Room &amp; Kitchen
            </p>
            <h1 className="mt-2 font-serif italic text-4xl sm:text-5xl font-bold text-white leading-tight">
              Inside Neopolitan
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/80 max-w-2xl leading-relaxed">
              Explore our botanical booth seating, glowing arched dining walls, freshly baked
              pizzas, and sharing platters. Select any frame for full-screen view.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-white/5 rounded-full border border-[#E0B45C]/30 w-full md:w-fit overflow-x-auto no-scrollbar">
            {(['All', 'Café Interior', 'Signature Dishes', 'Combos & Drinks'] as GalleryTab[]).map(
              (tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setSelectedIndex(null);
                    }}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#FAF6EE]/75 hover:text-[#E0B45C]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-tab-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#B82925]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </section>

      <JellyWave fill="#120E0C" />

      {/* Editorial Photo Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => {
              const isHeroWide = activeTab === 'All' && (index === 0 || index === 5);

              return (
                <motion.figure
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className={`${
                    isHeroWide ? 'sm:col-span-2 lg:col-span-8' : 'lg:col-span-4'
                  } group relative bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className={`relative w-full block overflow-hidden bg-[#EAE2D3] text-left focus:outline-none cursor-pointer ${
                      isHeroWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProductVisual
                      src={photo.src}
                      alt={photo.title}
                      title={photo.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#120E0C]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <span className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-[#E0B45C] text-[#120E0C] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md">
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <figcaption className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B82925]">
                        {photo.category}
                      </p>
                      <h2 className="mt-1 font-serif text-xl font-bold leading-snug text-[#1C1B19] group-hover:text-[#B82925] transition-colors">
                        {photo.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#1C1B19]/75 leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#120E0C]/95 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white">
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#E0B45C] tabular-nums">
              {activePhoto.category} · {selectedIndex + 1} / {filteredPhotos.length}
            </div>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery lightbox"
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-[#B82925] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-3 sm:my-4">
            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                )
              }
              aria-label="Previous image"
              className="absolute left-1 sm:left-2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#120E0C] border border-[#E0B45C]/60 text-[#E0B45C] flex items-center justify-center hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center px-12 sm:px-16 w-full">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[54vh] sm:max-h-[62vh] w-auto max-w-full rounded-2xl border border-white/20 object-contain shadow-2xl"
              />
              <div className="mt-3 sm:mt-4 text-center text-white max-w-xl px-2">
                <h3 className="font-serif text-2xl font-bold text-[#E0B45C]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#FAF6EE]/85">{activePhoto.caption}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex + 1) % filteredPhotos.length)}
              aria-label="Next image"
              className="absolute right-1 sm:right-2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#120E0C] border border-[#E0B45C]/60 text-[#E0B45C] flex items-center justify-center hover:bg-[#E0B45C] hover:text-[#120E0C] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="w-full max-w-4xl flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {filteredPhotos.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View ${thumb.title}`}
                className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  idx === selectedIndex
                    ? 'border-[#E0B45C] scale-105 opacity-100'
                    : 'border-white/20 opacity-55 hover:opacity-90'
                }`}
              >
                <img src={thumb.src} alt={thumb.title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
