import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Star, X } from 'lucide-react';
import type { Product, ProductVariant } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number,
    jain?: boolean
  ) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [jainPreparation, setJainPreparation] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0]);
      setQuantity(1);
      setJainPreparation(false);
    }
  }, [product]);

  if (!product) return null;

  const activePrice = selectedVariant ? selectedVariant.price : product.price;
  const isVeg = product.dietary === 'veg';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0 bg-[#120E0C]/75 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white text-[#1C1B19] rounded-2xl shadow-2xl border border-[#1C1B19]/12 grid grid-cols-1 md:grid-cols-2">
        <div className="bg-[#EAE2D3] aspect-[16/10] md:aspect-auto md:h-full relative">
          <ProductVisual
            src={product.image}
            alt={product.imageAlt}
            title={product.name}
            focusClass={product.imageFocus}
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-5 sm:p-6 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B82925]">
                {product.category}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FAF6EE] text-[#1C1B19] hover:bg-[#120E0C] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#1C1B19]">
              {product.name}
            </h2>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase">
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
                <span>{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
              </span>

              {product.bestseller && (
                <>
                  <span aria-hidden="true" className="text-[#1C1B19]/30">
                    ·
                  </span>
                  <span className="text-[#9E7524] inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#E0B45C] text-[#E0B45C]" aria-hidden="true" />
                    Bestseller
                  </span>
                </>
              )}

              {product.jainAvailable && (
                <>
                  <span aria-hidden="true" className="text-[#1C1B19]/30">
                    ·
                  </span>
                  <span className="text-[#59634A]">Jain Option Available</span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm text-[#1C1B19]/80 leading-relaxed">{product.description}</p>

            {product.comboContents && product.comboContents.length > 0 && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B82925] mb-1.5">
                  Combo Contents Included
                </p>
                <ul className="space-y-1.5 text-sm text-[#1C1B19]/85">
                  {product.comboContents.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#59634A] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(!product.comboContents || product.comboContents.length === 0) &&
              product.ingredients.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1C1B19]/55">
                    Key Ingredients
                  </p>
                  <p className="mt-1 text-sm text-[#1C1B19]/85">
                    {product.ingredients.join(', ')}
                  </p>
                </div>
              )}

            {product.variants && product.variants.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1C1B19]/55 mb-2">
                  Select Option
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#120E0C] text-[#E0B45C] border-[#120E0C]'
                            : 'bg-[#FAF6EE] text-[#1C1B19] border-[#1C1B19]/12 hover:border-[#1C1B19]/35'
                        }`}
                      >
                        <span className="block text-xs font-semibold truncate">{variant.label}</span>
                        <span className="block text-xs tabular-nums opacity-90 mt-0.5">
                          ₹{variant.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {product.jainAvailable && (
              <label className="mt-4 flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF6EE] border border-[#1C1B19]/12 cursor-pointer">
                <input
                  type="checkbox"
                  checked={jainPreparation}
                  onChange={(e) => setJainPreparation(e.target.checked)}
                  className="w-4 h-4 accent-[#59634A]"
                />
                <span className="text-xs font-semibold text-[#1C1B19]">
                  Prepare as Jain Option (No Onion / No Garlic)
                </span>
              </label>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[#1C1B19]/10 flex items-center justify-between gap-3">
            <div className="inline-flex items-center border border-[#1C1B19]/15 rounded-full bg-[#FAF6EE]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center text-[#1C1B19] hover:bg-[#E0B45C]/40 rounded-l-full cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 text-sm font-bold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center text-[#1C1B19] hover:bg-[#E0B45C]/40 rounded-r-full cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.available}
              onClick={() => {
                onAddToCart(product, selectedVariant, quantity, jainPreparation);
                onClose();
              }}
              className="flex-1 py-3 px-5 rounded-full bg-[#B82925] text-white text-sm font-semibold hover:bg-[#991F1B] disabled:opacity-50 transition-colors tabular-nums cursor-pointer"
            >
              {product.available
                ? `Add to Bag · ₹${activePrice * quantity}`
                : 'Currently Unavailable'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
