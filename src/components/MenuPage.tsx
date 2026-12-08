import { useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Flame, Minus, Plus, RotateCcw, Search, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU_CATEGORIES } from '../data/menuData';
import type { CartItem, MenuCategory, Product, ProductVariant } from '../types';
import { CategoryAnimatedArtwork, getCategoryActionLabel } from './CategoryAnimations';
import { MenuPizzaReveal } from './MenuPizzaReveal';
import { ProductVisual } from './ProductVisual';
import { ArtisanSliceSVG, BasilAccentSVG, GentleSticker, JellyWave } from './RetroUi';

interface MenuPageProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product, variant?: ProductVariant, quantity?: number, jain?: boolean) => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
}

type DietFilter = 'all' | 'veg' | 'non-veg' | 'jain' | 'spicy';
type CollectionFilter = 'all' | 'bestseller' | 'popular' | 'newArrival';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const MARQUEE_ITEMS = [
  'HAND-STRETCHED SOURDOUGH',
  'WOOD-FIRED MARGHERITA',
  'CHEESY GARLIC BREADS',
  'CREAMY ALFREDO & PINK PASTA',
  'JAIN OPTIONS AVAILABLE',
  'FREE COKE > ₹299',
  'FREE GARLIC BREAD & DELIVERY > ₹499',
  'FREE PIZZA > ₹999',
  'STUDENT5 EXTRA 5% OFF',
];

export function MenuPage({
  products,
  cart,
  onAddToCart,
  onUpdateQty,
  onSelectProduct,
}: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [revealCounter, setRevealCounter] = useState(0);
  const categoryAnchorRef = useRef<HTMLDivElement | null>(null);

  const scrollToMenuGridTop = () => {
    window.requestAnimationFrame(() => {
      const anchor = categoryAnchorRef.current;
      if (!anchor) return;
      const headerOffset = window.innerWidth >= 768 ? 72 : 64;
      const targetY = Math.max(
        0,
        anchor.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      if (window.scrollY > targetY + 8) {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  };

  const handleSelectCategory = (cat: 'All' | MenuCategory) => {
    scrollToMenuGridTop();
    if (cat === selectedCategory) return;
    setSelectedCategory(cat);
    setRevealCounter((prev) => prev + 1);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietFilter === 'veg' && item.dietary !== 'veg') return false;
      if (dietFilter === 'non-veg' && item.dietary !== 'non-veg') return false;
      if (dietFilter === 'jain' && !item.jainAvailable) return false;
      if (dietFilter === 'spicy' && !item.spicy) return false;
      if (collectionFilter === 'bestseller' && !item.bestseller) return false;
      if (collectionFilter === 'popular' && !item.popular) return false;
      if (collectionFilter === 'newArrival' && !item.newArrival) return false;

      if (q) {
        const hay = `${item.id} ${item.name} ${item.category} ${item.description} ${item.ingredients.join(' ')} ${(item.comboContents || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, selectedCategory, searchQuery, dietFilter, collectionFilter, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchQuery.trim().length > 0 ||
    dietFilter !== 'all' ||
    collectionFilter !== 'all' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    if (selectedCategory !== 'All') {
      setRevealCounter((prev) => prev + 1);
    }
    setSelectedCategory('All');
    setSearchQuery('');
    setDietFilter('all');
    setCollectionFilter('all');
    setSortBy('featured');
    scrollToMenuGridTop();
  };

  const getProductCartEntry = (product: Product) => {
    const standardKey = `${product.id}__std__reg`;
    const exactMatch = cart.find((item) => item.cartKey === standardKey);
    const totalQty = cart
      .filter((item) => item.productId === product.id)
      .reduce((sum, item) => sum + item.quantity, 0);
    const firstMatch = exactMatch || cart.find((item) => item.productId === product.id);
    return { totalQty, targetCartKey: firstMatch?.cartKey ?? standardKey };
  };

  return (
    <div className="bg-[#FAF6EE] text-[#1C1B19] min-h-screen pb-16 overflow-x-clip">
      {/* Category-Matched Opening Reveal Overlay */}
      <MenuPizzaReveal
        category={selectedCategory}
        triggerKey={`${selectedCategory}-${revealCounter}`}
        mode={revealCounter === 0 ? 'initial' : 'category'}
      />

      {/* Hybrid Espresso Masthead with Live Category Artwork */}
      <section className="relative bg-[#120E0C] text-[#FAF6EE] pt-10 sm:pt-14 pb-8 sm:pb-12 overflow-hidden">
        <GentleSticker rotate={-14} className="hidden lg:block absolute top-8 left-12 w-20">
          <ArtisanSliceSVG />
        </GentleSticker>
        <GentleSticker rotate={16} className="hidden lg:block absolute top-10 right-12 w-18">
          <BasilAccentSVG />
        </GentleSticker>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          {/* Live Category-Matched Animated Dish Centerpiece */}
          <div className="mb-4 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/[0.06] border border-[#E0B45C]/35 p-2 flex items-center justify-center shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, scale: 0.72, rotate: -12 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.72, rotate: 12 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <CategoryAnimatedArtwork category={selectedCategory} />
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            key={`heading-${selectedCategory}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#E0B45C]">
              Waghodia Road · Brick Oven Kitchen
            </p>
            <h1 className="mt-2 font-serif italic text-4xl sm:text-6xl font-bold text-white leading-tight">
              {selectedCategory === 'All' ? 'Neopolitan Menu' : selectedCategory}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#FAF6EE]/80 max-w-2xl leading-relaxed">
              {selectedCategory === 'All'
                ? 'Hand-stretched pizzas, cheesy garlic breads, creamy pastas, warm soups, crisp salads, fries, Indian starters, desserts, mocktails, and student combos.'
                : `${getCategoryActionLabel(selectedCategory)} — prepared fresh to order in our brick-oven kitchen.`}
            </p>
          </motion.div>

          {/* Offer Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.35 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#E0B45C]/95 tabular-nums"
          >
            <span>Free Coke &gt; ₹299</span>
            <span aria-hidden="true">·</span>
            <span>Free Garlic Bread &amp; Delivery &gt; ₹499</span>
            <span aria-hidden="true">·</span>
            <span>Free Pizza &gt; ₹999</span>
            <span aria-hidden="true">·</span>
            <span className="text-white font-semibold">Students Extra 5% Off</span>
          </motion.div>
        </div>
      </section>

      <JellyWave fill="#120E0C" />

      {/* Burger Hood-Inspired Continuous Marquee Ribbon */}
      <div className="bg-[#E0B45C] text-[#120E0C] border-y border-[#120E0C]/15 overflow-hidden py-2.5 my-1">
        <div className="animate-marquee flex items-center gap-6 text-xs font-bold uppercase tracking-[0.18em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 whitespace-nowrap">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B82925]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Search, Animated Dietary Pills & Sort Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-4">
        <div className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-3.5 sm:p-4 flex flex-col xl:flex-row xl:items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[210px]">
            <Search
              className="w-4 h-4 text-[#1C1B19]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pizzas, pasta, combos, ingredients..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF6EE] border border-[#1C1B19]/15 text-sm text-[#1C1B19] placeholder:text-[#1C1B19]/45 focus:outline-none focus:border-[#B82925]"
            />
          </div>

          {/* Animated Segmented Dietary Bar */}
          <div className="flex items-center gap-1 p-1 bg-[#FAF6EE] border border-[#1C1B19]/10 rounded-full overflow-x-auto no-scrollbar">
            {(
              [
                ['all', 'All'],
                ['veg', 'Veg'],
                ['non-veg', 'Non-Veg'],
                ['jain', 'Jain Option'],
                ['spicy', 'Spicy'],
              ] as [DietFilter, string][]
            ).map(([val, label]) => {
              const active = dietFilter === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setDietFilter(val);
                    scrollToMenuGridTop();
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#E0B45C]' : 'text-[#1C1B19]/75 hover:text-[#1C1B19]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-diet-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#120E0C]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Spotlight & Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-[#FAF6EE] border border-[#1C1B19]/10 rounded-full overflow-x-auto no-scrollbar">
              {(
                [
                  ['all', 'All Dishes'],
                  ['bestseller', 'Bestsellers'],
                  ['newArrival', "Chef's Picks"],
                ] as [CollectionFilter, string][]
              ).map(([val, label]) => {
                const active = collectionFilter === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setCollectionFilter(val);
                      scrollToMenuGridTop();
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#1C1B19]/75 hover:text-[#1C1B19]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-collection-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#B82925]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex items-center flex-1 sm:flex-initial">
                <ArrowUpDown
                  className="w-3.5 h-3.5 text-[#1C1B19]/55 absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort menu items"
                  className="w-full sm:w-auto pl-8 pr-7 py-2.5 sm:py-2 rounded-full bg-white border border-[#1C1B19]/15 text-xs font-semibold text-[#1C1B19] focus:outline-none focus:border-[#B82925] cursor-pointer"
                >
                  <option value="featured">Category Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  title="Reset filters"
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 sm:py-2 rounded-full text-xs font-semibold text-[#B82925] hover:bg-[#B82925]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Anchor for Auto-Scrolling Upward When Switching Categories */}
      <div ref={categoryAnchorRef} aria-hidden="true" className="h-0" />

      {/* Animated Category Ribbon (Sticky Below Navbar on Mobile & Desktop) */}
      <div className="sticky top-16 md:top-[72px] z-30 bg-[#FAF6EE]/95 backdrop-blur-md border-y border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => handleSelectCategory('All')}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'text-white'
                    : 'bg-white text-[#1C1B19] border border-[#1C1B19]/15 hover:border-[#B82925]/40'
                }`}
              >
                {selectedCategory === 'All' && (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#B82925]"
                  />
                )}
                <span className="relative z-10">All Dishes</span>
              </button>
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#E0B45C]'
                        : 'bg-white text-[#1C1B19] border border-[#1C1B19]/15 hover:border-[#B82925]/40'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-category-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#120E0C]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <span className="hidden md:inline-block text-xs font-semibold text-[#1C1B19]/65 whitespace-nowrap shrink-0 tabular-nums">
                {filteredProducts.length} matching {filteredProducts.length === 1 ? 'dish' : 'dishes'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {hasActiveFilters && (
          <p className="md:hidden mb-4 text-xs font-semibold text-[#1C1B19]/65 tabular-nums">
            Showing {filteredProducts.length} matching {filteredProducts.length === 1 ? 'dish' : 'dishes'}
          </p>
        )}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-[#1C1B19]/12 shadow-sm p-10 sm:p-14 text-center"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1B19]">
              No Matching Dishes Found
            </h2>
            <p className="mt-2 text-sm text-[#1C1B19]/70">
              Try clearing your search term or switching category and dietary filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] transition-colors cursor-pointer"
            >
              Show Full Menu
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => {
                const { totalQty, targetCartKey } = getProductCartEntry(product);
                const isVeg = product.dietary === 'veg';

                return (
                  <motion.article
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    whileHover={{ y: -6 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(idx * 0.03, 0.18),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group bg-white rounded-2xl border border-[#1C1B19]/12 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-xl hover:border-[#E0B45C]/65 ${
                      !product.available ? 'opacity-65' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="aspect-[4/3] sm:aspect-[4/4] w-full overflow-hidden bg-[#EAE2D3] text-left focus:outline-none relative cursor-pointer"
                    >
                      <ProductVisual
                        src={product.image}
                        alt={product.imageAlt}
                        title={product.name}
                        focusClass={product.imageFocus}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium">
                        <span className="truncate text-[#1C1B19]/60">
                          {product.category}
                          {product.bestseller ? ' · Bestseller' : ''}
                        </span>

                        <span className="inline-flex items-center gap-2.5 shrink-0 font-semibold">
                          {product.spicy && (
                            <span className="text-[#B82925] inline-flex items-center gap-0.5">
                              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                              Spicy
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1.5 ${
                              isVeg ? 'text-[#59634A]' : 'text-[#B82925]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                                isVeg ? 'border-[#59634A]' : 'border-[#B82925]'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isVeg ? 'bg-[#59634A]' : 'bg-[#B82925]'
                                }`}
                              />
                            </span>
                            <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
                          </span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="mt-1.5 text-left font-serif text-xl font-bold leading-snug text-[#1C1B19] group-hover:text-[#B82925] transition-colors flex items-start justify-between gap-2 cursor-pointer"
                      >
                        <span>{product.name}</span>
                        {product.bestseller && (
                          <Star
                            className="w-4 h-4 text-[#E0B45C] fill-[#E0B45C] shrink-0 mt-1"
                            aria-label="Bestseller"
                          />
                        )}
                      </button>

                      <p className="mt-2 text-sm text-[#1C1B19]/75 line-clamp-3 leading-relaxed">
                        {product.description}
                      </p>

                      {product.comboContents && product.comboContents.length > 0 && (
                        <div className="mt-3 p-3.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B82925]">
                            Combo Includes
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-[#1C1B19]/85">
                            {product.comboContents.map((line, lineIdx) => (
                              <li key={lineIdx} className="flex items-start gap-1.5">
                                <span className="text-[#59634A] font-bold">•</span>
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex-1" />

                      <div className="mt-4 pt-3.5 border-t border-[#1C1B19]/10 flex items-center justify-between gap-3">
                        <div className="tabular-nums">
                          <span className="text-xl font-bold text-[#1C1B19]">₹{product.price}</span>
                          {product.jainAvailable && (
                            <span className="block text-[11px] font-medium text-[#59634A]">
                              Jain Option Available
                            </span>
                          )}
                        </div>

                        {product.available ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="px-3.5 py-2 rounded-full border border-[#1C1B19]/20 text-xs font-semibold text-[#1C1B19] hover:border-[#B82925] hover:text-[#B82925] transition-colors cursor-pointer"
                            >
                              Details
                            </button>

                            {totalQty > 0 ? (
                              <motion.div
                                initial={{ scale: 0.9 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                                className="inline-flex items-center rounded-full bg-[#120E0C] text-white"
                              >
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(targetCartKey, -1)}
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  className="w-9 h-9 flex items-center justify-center hover:bg-[#B82925] rounded-l-full transition-colors cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <motion.span
                                  key={totalQty}
                                  initial={{ scale: 0.75 }}
                                  animate={{ scale: 1 }}
                                  className="px-2 text-xs font-bold tabular-nums text-[#E0B45C]"
                                >
                                  {totalQty}
                                </motion.span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onAddToCart(product, product.variants?.[0], 1, false)
                                  }
                                  aria-label={`Increase quantity of ${product.name}`}
                                  className="w-9 h-9 flex items-center justify-center hover:bg-[#B82925] rounded-r-full transition-colors cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </motion.div>
                            ) : (
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.94 }}
                                type="button"
                                onClick={() => onAddToCart(product, product.variants?.[0], 1, false)}
                                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#B82925] text-white text-xs font-semibold hover:bg-[#991F1B] transition-colors shadow-sm cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Add</span>
                              </motion.button>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#B82925]">
                            Currently Unavailable
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
