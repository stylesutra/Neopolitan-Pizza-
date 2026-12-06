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
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0 bg-[#20201E]/70 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F7F1E7] rounded-2xl shadow-2xl border border-[#20201E]/15 grid grid-cols-1 md:grid-cols-2">
        {/* Image Left */}
        <div className="bg-[#EAE2D3] aspect-[4/3] md:aspect-auto md:h-full relative">
          <ProductVisual
            src={product.image}
            alt={product.imageAlt}
            title={product.name}
            focusClass={product.imageFocus}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Contiguous Purchase Module Right */}
        <div className="p-6 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-medium text-[#20201E]/60">
                {product.category}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#20201E]/70 hover:bg-[#F7F1E7]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#20201E]">
              {product.name}
            </h2>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs font-semibold">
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
                <span>{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
              </span>

              {product.bestseller && (
                <>
                  <span aria-hidden="true" className="text-[#20201E]/30">·</span>
                  <span className="text-[#8F6E35] inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#C5A36A] text-[#C5A36A]" aria-hidden="true" />
                    Bestseller
                  </span>
                </>
              )}

              {product.jainAvailable && (
                <>
                  <span aria-hidden="true" className="text-[#20201E]/30">·</span>
                  <span className="text-[#59634A]">Jain Option Available</span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm text-[#20201E]/80 leading-relaxed">{product.description}</p>

            {/* Separate Combo Contents Box */}
            {product.comboContents && product.comboContents.length > 0 && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#F7F1E7] border border-[#20201E]/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B83A2D] mb-2">
                  Combo Contents Included
                </p>
                <ul className="space-y-1.5 text-sm text-[#20201E]/85">
                  {product.comboContents.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#59634A] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ingredients (for non-combo or extra detail) */}
            {(!product.comboContents || product.comboContents.length === 0) &&
              product.ingredients.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#20201E]/55">
                    Key Ingredients
                  </p>
                  <p className="mt-1 text-sm text-[#20201E]/85">{product.ingredients.join(', ')}</p>
                </div>
              )}

            {/* Optional Variant Selection if added */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#20201E]/55 mb-2">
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
                        className={`p-2.5 rounded-xl border text-left transition-colors ${
                          active
                            ? 'bg-[#20201E] text-white border-[#20201E]'
                            : 'bg-[#F7F1E7]/50 text-[#20201E] border-[#20201E]/15 hover:border-[#20201E]/40'
                        }`}
                      >
                        <span className="block text-xs font-semibold truncate">
                          {variant.label}
                        </span>
                        <span className="block text-xs tabular-nums opacity-85 mt-0.5">
                          ₹{variant.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Jain Option */}
            {product.jainAvailable && (
              <label className="mt-4 flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F1E7]/70 border border-[#20201E]/10 cursor-pointer">
                <input
                  type="checkbox"
                  checked={jainPreparation}
                  onChange={(e) => setJainPreparation(e.target.checked)}
                  className="w-4 h-4 accent-[#59634A]"
                />
                <span className="text-xs font-semibold text-[#20201E]">
                  Prepare as Jain Option (No Onion / No Garlic)
                </span>
              </label>
            )}
          </div>

          {/* Quantity & Add CTA */}
          <div className="mt-6 pt-4 border-t border-[#20201E]/10 flex items-center justify-between gap-4">
            <div className="inline-flex items-center border border-[#20201E]/15 rounded-xl bg-[#F7F1E7]/60">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center text-[#20201E] hover:bg-white rounded-l-xl"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 text-sm font-bold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center text-[#20201E] hover:bg-white rounded-r-xl"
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
              className="flex-1 py-3 px-5 rounded-xl bg-[#B83A2D] text-white text-sm font-semibold hover:bg-[#9E2F23] disabled:opacity-50 transition-colors tabular-nums"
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
