import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, ShoppingBag, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem } from '../types/restaurant';
import { formatPKR } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface ChefSpecialsSectionProps {
  onSelectProduct: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export const ChefSpecialsSection: React.FC<ChefSpecialsSectionProps> = ({
  onSelectProduct,
  onQuickAdd,
}) => {
  const signatureDishes = MENU_ITEMS.filter((item) => item.chefSignature);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const currentDish = signatureDishes[activeIndex];

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % signatureDishes.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + signatureDishes.length) % signatureDishes.length);
  };

  const goToSlide = (idx: number) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section
      id="specials"
      className="relative py-24 sm:py-32 bg-[#0B0B0E] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-3">
              Chef&apos;s Signature Curation
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F4EFE6] tracking-tight">
              The Tasting Highlights
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous signature dish"
              className="w-11 h-11 rounded-lg border border-white/15 bg-[#121216] hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#F4EFE6] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next signature dish"
              className="w-11 h-11 rounded-lg border border-white/15 bg-[#121216] hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#F4EFE6] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Carousel Frame */}
        <div className="relative rounded-2xl border border-white/10 bg-[#121216] overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentDish.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Image Column */}
              <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[470px] overflow-hidden bg-[#0E0E11]">
                <ResilientImage
                  src={currentDish.image}
                  alt={currentDish.name}
                  objectPosition={currentDish.imagePosition}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  fallbackTitle={currentDish.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#121216]/90" />
              </div>

              {/* Right Narrative & Purchase Column */}
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A19B91] mb-4">
                    <span className="text-[#D4AF37] font-medium uppercase tracking-wider">
                      {currentDish.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#F4EFE6] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                      {currentDish.rating.toFixed(1)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentDish.prepTime}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6] leading-tight">
                    {currentDish.name}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[#B7B0A4] leading-relaxed">
                    {currentDish.fullDescription}
                  </p>
                </div>

                <div className="pt-8 mt-8 border-t border-white/10">
                  <div className="flex items-baseline justify-between mb-6">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#A19B91]">
                      Tasting Price
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#D4AF37] tabular-nums">
                      {formatPKR(currentDish.price)}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(currentDish)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#F4EFE6] text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(currentDish)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Order</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Bar */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {signatureDishes.map((dish, idx) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`View ${dish.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-10 bg-[#D4AF37]'
                    : 'w-3 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-[#A19B91] tabular-nums">
            0{activeIndex + 1} / 0{signatureDishes.length}
          </span>
        </div>
      </div>
    </section>
  );
};
