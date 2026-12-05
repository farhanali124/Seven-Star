import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU_ITEMS } from '../data/menuData';
import { DishCustomization, MenuItem } from '../types/restaurant';
import { formatPKR } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: MenuItem | null;
  onClose: () => void;
  onSelectRelated: (item: MenuItem) => void;
  onAddToCart: (
    item: MenuItem,
    portionLabel: string,
    unitPrice: number,
    customizations: DishCustomization[],
    quantity: number
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onSelectRelated,
  onAddToCart,
}) => {
  const [selectedPortionIdx, setSelectedPortionIdx] = useState(0);
  const [selectedCustoms, setSelectedCustoms] = useState<DishCustomization[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedPortionIdx(0);
    setSelectedCustoms([]);
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const portions = product.portions && product.portions.length > 0
    ? product.portions
    : [{ label: 'Standard Serving', priceDelta: 0 }];
  const activePortion = portions[selectedPortionIdx] || portions[0];

  const customizationsTotal = selectedCustoms.reduce((sum, c) => sum + c.priceDelta, 0);
  const unitPrice = product.price + activePortion.priceDelta + customizationsTotal;
  const totalPrice = unitPrice * quantity;

  const relatedDishes = MENU_ITEMS.filter((item) => product.relatedIds.includes(item.id));

  const toggleCustomization = (custom: DishCustomization) => {
    setSelectedCustoms((prev) => {
      const exists = prev.some((c) => c.name === custom.name);
      if (exists) return prev.filter((c) => c.name !== custom.name);
      return [...prev, custom];
    });
  };

  const handleConfirmAdd = () => {
    onAddToCart(product, activePortion.label, unitPrice, selectedCustoms, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Surface */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#121216] shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[#F4EFE6] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image Showcase */}
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] bg-[#0B0B0E]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                objectPosition={product.imagePosition}
                className="w-full h-full object-cover"
                fallbackTitle={product.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216]/70 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Purchase Module */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#A19B91] mb-3 pr-10">
                  <span className="text-[#D4AF37] font-medium uppercase tracking-wider">
                    {product.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#F4EFE6] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    {product.rating.toFixed(1)} ({product.reviewCount})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.prepTime}</span>
                </div>

                <h2
                  id="product-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6] leading-tight"
                >
                  {product.name}
                </h2>

                <p className="mt-3 text-sm sm:text-base text-[#B7B0A4] leading-relaxed">
                  {product.fullDescription}
                </p>

                {/* Portion Selection */}
                <div className="mt-6">
                  <span className="block text-xs uppercase tracking-[0.2em] text-[#A19B91] mb-2.5">
                    Select Size / Portion
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {portions.map((portion, idx) => {
                      const active = idx === selectedPortionIdx;
                      return (
                        <button
                          key={portion.label}
                          type="button"
                          onClick={() => setSelectedPortionIdx(idx)}
                          className={`flex items-center justify-between px-4 py-3 rounded-lg border text-left text-xs transition-all ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#F4EFE6]'
                              : 'border-white/10 bg-[#0B0B0E] text-[#A19B91] hover:border-white/25'
                          }`}
                        >
                          <span className="font-medium">{portion.label}</span>
                          <span className="tabular-nums text-[#D4AF37]">
                            {portion.priceDelta > 0 ? `+${formatPKR(portion.priceDelta)}` : 'Base'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Customizations */}
                {product.customizations && product.customizations.length > 0 && (
                  <div className="mt-6">
                    <span className="block text-xs uppercase tracking-[0.2em] text-[#A19B91] mb-2.5">
                      Culinary Customizations
                    </span>
                    <div className="space-y-2">
                      {product.customizations.map((custom) => {
                        const checked = selectedCustoms.some((c) => c.name === custom.name);
                        return (
                          <button
                            key={custom.name}
                            type="button"
                            onClick={() => toggleCustomization(custom)}
                            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg border text-xs transition-all ${
                              checked
                                ? 'border-[#D4AF37]/80 bg-[#D4AF37]/10 text-[#F4EFE6]'
                                : 'border-white/10 bg-[#0B0B0E] text-[#B7B0A4] hover:border-white/25'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border ${
                                  checked
                                    ? 'bg-[#D4AF37] border-[#D4AF37] text-[#08080A]'
                                    : 'border-white/30'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" />}
                              </span>
                              <span>{custom.name}</span>
                            </span>
                            <span className="tabular-nums text-[#D4AF37]">
                              {custom.priceDelta > 0
                                ? `+${formatPKR(custom.priceDelta)}`
                                : 'Complimentary'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity & Add to Cart Bar */}
              <div className="pt-6 mt-7 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex items-center justify-between sm:justify-start rounded-lg border border-white/15 bg-[#0B0B0E] px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded flex items-center justify-center text-[#F4EFE6] hover:text-[#D4AF37]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#F4EFE6]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded flex items-center justify-center text-[#F4EFE6] hover:text-[#D4AF37]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="tabular-nums">Add to Cart · {formatPKR(totalPrice)}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Related Food Recommendations */}
          {relatedDishes.length > 0 && (
            <div className="border-t border-white/10 bg-[#0D0D10] p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
                Pairs Effortlessly With
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedDishes.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectRelated(rel)}
                    className="flex items-center gap-3.5 p-3 rounded-xl border border-white/10 bg-[#141418] hover:border-[#D4AF37]/50 text-left transition-colors"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#0B0B0E]">
                      <ResilientImage
                        src={rel.image}
                        alt={rel.name}
                        objectPosition={rel.imagePosition}
                        className="w-full h-full object-cover"
                        fallbackTitle={rel.name}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#A19B91]">{rel.category}</p>
                      <p className="font-serif text-base font-semibold text-[#F4EFE6] truncate">
                        {rel.name}
                      </p>
                      <p className="text-xs text-[#D4AF37] font-medium tabular-nums mt-0.5">
                        {formatPKR(rel.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
