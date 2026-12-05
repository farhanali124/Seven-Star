import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';

interface LoadingScreenProps {
  isVisible: boolean;
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isVisible, onComplete }) => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = setTimeout(onComplete, prefersReduced ? 150 : 950);
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08080A] text-[#F4EFE6]"
          aria-label="Loading SEVEN STAR"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center px-6"
          >
            <BrandMark className="w-12 h-12 text-[#D4AF37] mb-5" />
            <span className="font-serif text-3xl sm:text-4xl tracking-[0.22em] text-[#F4EFE6] font-semibold">
              SEVEN STAR
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-28 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mt-4 origin-center"
            />
            <span className="text-xs tracking-[0.28em] text-[#A19B91] mt-3 uppercase">
              An Experience Beyond Dining
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
