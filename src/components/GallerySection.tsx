import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { GalleryPhoto } from '../types/restaurant';
import { ResilientImage } from './ResilientImage';

const GALLERY_FILTERS: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Interior',
  'Signature Dishes',
  'Preparation',
  'Chef',
  'Dining Experience',
];

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos =
    activeFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, photos.length]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#08080A] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-3">
              Atmosphere &amp; Craft
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F4EFE6]">
              Inside SEVEN STAR
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D4AF37] text-[#08080A] font-semibold'
                      : 'bg-[#121216] text-[#A19B91] border border-white/10 hover:text-[#F4EFE6]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setLightboxIndex(index)}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#121216] text-left aspect-[4/3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                photo.span === 'wide' && activeFilter === 'All' ? 'lg:col-span-2 lg:aspect-[16/9]' : ''
              }`}
            >
              <ResilientImage
                src={photo.image}
                alt={photo.title}
                objectPosition={photo.imagePosition}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackTitle={photo.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/60 backdrop-blur-sm border border-white/15 text-[#F4EFE6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-medium">
                  {photo.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F4EFE6] mt-1">
                  {photo.title}
                </h3>
                <p className="text-xs text-[#C7C1B7] mt-1 line-clamp-1 opacity-90">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-5xl rounded-2xl border border-white/15 bg-[#111115] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-black/75 border border-white/15 text-[#F4EFE6] hover:border-[#D4AF37] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#08080A]">
                <ResilientImage
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  objectPosition={activePhoto.imagePosition}
                  className="w-full h-full object-cover"
                  fallbackTitle={activePhoto.title}
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                      }
                      aria-label="Previous gallery photo"
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 border border-white/15 text-[#F4EFE6] hover:border-[#D4AF37] flex items-center justify-center"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                      aria-label="Next gallery photo"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 border border-white/15 text-[#F4EFE6] hover:border-[#D4AF37] flex items-center justify-center"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#F4EFE6] mt-0.5">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#A19B91] mt-1">{activePhoto.caption}</p>
                </div>
                <span className="text-xs text-[#A19B91] tabular-nums shrink-0">
                  {lightboxIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
