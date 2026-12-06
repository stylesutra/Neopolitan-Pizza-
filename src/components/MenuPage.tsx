import { useMemo, useState } from 'react';
import { ArrowUpDown, Flame, Minus, Plus, RotateCcw, Search, Star } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import type { CartItem, MenuCategory, Product, ProductVariant } from '../types';
import { ProductVisual } from './ProductVisual';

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
    setSelectedCategory('All');
    setSearchQuery('');
    setDietFilter('all');
    setCollectionFilter('all');
    setSortBy('featured');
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
    <div className="bg-[#FAF6EE] min-h-screen pb-16">
      {/* Editorial Menu Masthead */}
      <section className="pt-10 sm:pt-12 pb-8 bg-white border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83A2D]">
              Official Café Menu · Crafted Fresh to Order
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-[#1C1B19] leading-tight">
              Our Casual Dining Menu
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#1C1B19]/75 leading-relaxed">
              Artisan Veg & Non-Veg pizzas, stuffed garlic breads, pastas, warm soups, salads,
              fries, Indian starters, desserts, mocktails, and student combos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#1C1B19]/70 tabular-nums">
            <span>Free Coke &gt; ₹299</span>
            <span aria-hidden="true">·</span>
            <span>Free Garlic Bread &amp; Delivery &gt; ₹499</span>
            <span aria-hidden="true">·</span>
            <span>Free Pizza &gt; ₹999</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#59634A]">Students Extra 5% Off</span>
          </div>
        </div>
      </section>

      {/* Menu Search, Dietary Controls & Sort Bar */}
      <div className="bg-[#FAF6EE] border-b border-[#1C1B19]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3.5 pb-2.5">
          {/* Row 1: Compact Search + Dietary Segmented Control + Sort + Reset */}
          <div className="flex flex-col xl:flex-row xl:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[220px]">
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
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#1C1B19]/15 text-sm text-[#1C1B19] placeholder:text-[#1C1B19]/45 focus:outline-none focus:border-[#B83A2D]"
              />
            </div>

            {/* Segmented Dietary Bar */}
            <div className="flex items-center gap-1 p-1 bg-white border border-[#1C1B19]/10 rounded-xl overflow-x-auto no-scrollbar">
              {(
                [
                  ['all', 'All'],
                  ['veg', 'Veg'],
                  ['non-veg', 'Non-Veg'],
                  ['jain', 'Jain Option'],
                  ['spicy', 'Spicy'],
                ] as [DietFilter, string][]
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setDietFilter(val)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    dietFilter === val
                      ? 'bg-[#1C1B19] text-white'
                      : 'text-[#1C1B19]/70 hover:text-[#1C1B19] hover:bg-[#FAF6EE]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Quick Spotlight + Sort + Count */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <div className="flex items-center gap-1 p-1 bg-white border border-[#1C1B19]/10 rounded-xl">
                {(
                  [
                    ['all', 'All Dishes'],
                    ['bestseller', 'Bestsellers'],
                    ['newArrival', "Chef's Picks"],
                  ] as [CollectionFilter, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setCollectionFilter(val)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      collectionFilter === val
                        ? 'bg-[#B83A2D] text-white'
                        : 'text-[#1C1B19]/70 hover:text-[#1C1B19]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative flex items-center">
                <ArrowUpDown
                  className="w-3.5 h-3.5 text-[#1C1B19]/50 absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort menu items"
                  className="pl-8 pr-7 py-2 rounded-xl bg-white border border-[#1C1B19]/15 text-xs font-semibold text-[#1C1B19] focus:outline-none focus:border-[#B83A2D] cursor-pointer"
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
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#B83A2D] hover:bg-[#B83A2D]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Sticky Compact Category Ribbon across Mobile & Desktop */}
      <div className="sticky top-[72px] z-30 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#1C1B19]/10 shadow-xs">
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
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-[#B83A2D] text-white shadow-xs'
                    : 'text-[#1C1B19]/75 hover:text-[#1C1B19] hover:bg-white'
                }`}
              >
                All Dishes
              </button>
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#1C1B19] text-white shadow-xs'
                        : 'text-[#1C1B19]/75 hover:text-[#1C1B19] hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <span className="hidden md:inline-block text-xs font-medium text-[#1C1B19]/60 whitespace-nowrap shrink-0 tabular-nums">
                {filteredProducts.length} matching {filteredProducts.length === 1 ? 'dish' : 'dishes'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#1C1B19]/10 p-12 text-center">
            <h2 className="font-serif text-2xl font-bold text-[#1C1B19]">
              No matching menu items found
            </h2>
            <p className="mt-2 text-sm text-[#1C1B19]/70">
              Try clearing your search term or switching category and dietary filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#B83A2D] text-white text-sm font-semibold hover:bg-[#9E2F23] transition-colors"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredProducts.map((product) => {
              const { totalQty, targetCartKey } = getProductCartEntry(product);
              const isVeg = product.dietary === 'veg';

              return (
                <article
                  key={product.id}
                  className={`group bg-white rounded-2xl border border-[#1C1B19]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                    !product.available ? 'opacity-65' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden bg-[#EAE2D3] text-left focus:outline-none relative"
                  >
                    <ProductVisual
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      focusClass={product.imageFocus}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col">
                    {/* Unboxed Clean Metadata Line */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-[#1C1B19]/55">
                        {product.category}
                        {product.bestseller ? ' · Bestseller' : ''}
                      </span>

                      <span className="inline-flex items-center gap-2.5 shrink-0 font-semibold">
                        {product.spicy && (
                          <span className="text-[#B83A2D] inline-flex items-center gap-0.5">
                            <Flame className="w-3 h-3" aria-hidden="true" />
                            Spicy
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1.5 ${
                            isVeg ? 'text-[#59634A]' : 'text-[#B83A2D]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                              isVeg ? 'border-[#59634A]' : 'border-[#B83A2D]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isVeg ? 'bg-[#59634A]' : 'bg-[#B83A2D]'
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
                      className="mt-1.5 text-left font-serif text-xl font-bold text-[#1C1B19] group-hover:text-[#B83A2D] transition-colors leading-snug flex items-start justify-between gap-2"
                    >
                      <span>{product.name}</span>
                      {product.bestseller && (
                        <Star
                          className="w-4 h-4 text-[#C5A36A] fill-[#C5A36A] shrink-0 mt-1"
                          aria-label="Bestseller"
                        />
                      )}
                    </button>

                    <p className="mt-2 text-sm text-[#1C1B19]/75 line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Separate Combo Contents Display */}
                    {product.comboContents && product.comboContents.length > 0 && (
                      <div className="mt-3 p-3.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#B83A2D]">
                          Combo Includes
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-[#1C1B19]/85">
                          {product.comboContents.map((line, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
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
                        <span className="text-lg font-bold text-[#1C1B19]">
                          ₹{product.price}
                        </span>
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
                            className="px-3 py-2 rounded-xl border border-[#1C1B19]/15 text-xs font-semibold text-[#1C1B19] hover:border-[#1C1B19]/40 transition-colors"
                          >
                            Details
                          </button>

                          {totalQty > 0 ? (
                            <div className="inline-flex items-center rounded-xl bg-[#1C1B19] text-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(targetCartKey, -1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="w-8 h-8 flex items-center justify-center hover:bg-[#B83A2D] rounded-l-xl transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2 text-xs font-bold tabular-nums">
                                {totalQty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onAddToCart(product, product.variants?.[0], 1, false)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="w-8 h-8 flex items-center justify-center hover:bg-[#B83A2D] rounded-r-xl transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onAddToCart(product, product.variants?.[0], 1, false)}
                              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#B83A2D] text-white text-xs font-semibold hover:bg-[#9E2F23] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs font-semibold text-[#B83A2D]">
                          Currently Unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
