import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS } from '../data/restaurantData';

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const review = TESTIMONIALS[currentIndex];

  const prev = () => {
    setCurrentIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    setCurrentIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 sm:py-28 bg-[#0B0B0E] border-t border-white/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-3">
            Guest Perspectives
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F4EFE6]">
            Voices from the Table
          </h2>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-[#121216] p-8 sm:p-12 lg:p-14">
          <Quote className="w-9 h-9 text-[#D4AF37]/30 mb-6" />

          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-1 mb-5" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              <blockquote className="font-serif text-2xl sm:text-3xl text-[#F4EFE6] leading-snug font-medium">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-[#D4AF37]/40 bg-[#1B1812] text-[#D4AF37] font-serif text-lg font-semibold flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F4EFE6]">{review.name}</p>
                    <p className="text-xs text-[#A19B91]">
                      {review.role} · {review.visitContext}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous customer review"
                    className="w-10 h-10 rounded-lg border border-white/15 bg-[#0B0B0E] hover:border-[#D4AF37] text-[#F4EFE6] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next customer review"
                    className="w-10 h-10 rounded-lg border border-white/15 bg-[#0B0B0E] hover:border-[#D4AF37] text-[#F4EFE6] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
