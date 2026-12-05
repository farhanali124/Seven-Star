import React, { useRef } from 'react';
import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MENU_IMAGES } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#08080A]"
    >
      {/* Parallax Background Media */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-8 -bottom-8 pointer-events-none"
      >
        <ResilientImage
          src={MENU_IMAGES.heroDining}
          alt="SEVEN STAR candlelit fine dining hall and open kitchen pass"
          className="w-full h-full object-cover scale-105"
          objectPosition="50% 48%"
          fallbackTitle="SEVEN STAR Fine Dining"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/55 to-[#08080A]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/80 via-transparent to-[#08080A]/55" />
      </motion.div>

      {/* Subtle architectural hairline frame */}
      <div className="absolute inset-6 sm:inset-10 border border-[#D4AF37]/15 pointer-events-none hidden md:block" />

      {/* Hero Foreground Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pt-24 pb-20 text-center flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm tracking-[0.32em] uppercase text-[#D4AF37] font-medium mb-6"
        >
          Lahore · Fine Culinary House · Est. 2014
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.06] font-semibold tracking-tight text-[#F4EFE6] max-w-4xl"
        >
          AN EXPERIENCE BEYOND DINING
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg text-[#D8D2C8] max-w-2xl leading-relaxed font-normal"
        >
          Where 45-day salt-aged cuts, white-oak hearth craftsmanship, and artisanal hospitality
          converge inside a candlelit obsidian dining room.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#menu"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-sm font-semibold tracking-wider uppercase transition-all duration-200 shadow-[0_8px_30px_rgba(212,175,55,0.28)] whitespace-nowrap"
          >
            <span>Explore Our Menu</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <a
            href="#reservations"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg border border-[#F4EFE6]/30 bg-black/40 backdrop-blur-sm hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#F4EFE6] text-sm font-medium tracking-wider uppercase transition-all duration-200 whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" />
            <span>Reserve a Table</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#specials"
        aria-label="Scroll to Chef's Specials"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#A19B91] hover:text-[#D4AF37] transition-colors"
      >
        <span className="text-[11px] tracking-[0.26em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
        </motion.div>
      </motion.a>
    </section>
  );
};
