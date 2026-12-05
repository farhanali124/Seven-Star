import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { MENU_IMAGES } from '../data/menuData';
import { STORY_STATS } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface AnimatedCounterProps {
  target: number;
  suffix: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const startTime = performance.now();

    let frameId = 0;
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#08080A] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 min-h-[380px] lg:min-h-[540px]"
          >
            <ResilientImage
              src={MENU_IMAGES.heroDining}
              alt="Executive Chef plating at SEVEN STAR open kitchen"
              objectPosition="82% 38%"
              className="w-full h-full object-cover"
              fallbackTitle="SEVEN STAR Culinary Craft"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-[#08080A]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
                Executive Kitchen
              </p>
              <p className="font-serif text-xl sm:text-2xl text-[#F4EFE6] mt-1">
                Live White-Oak Hearth &amp; Dry-Aging Atelier
              </p>
            </div>
          </motion.div>

          {/* Storytelling Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-4">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
                Crafted with Discipline, Served with Quiet Grace
              </h2>

              <div className="mt-6 space-y-4 text-sm sm:text-base text-[#B7B0A4] leading-relaxed">
                <p>
                  Founded in 2014, SEVEN STAR was conceived around a singular conviction: fine
                  dining should feel effortless, unhurried, and unforgettable from the first aroma
                  of toasted saffron to the final spoonful of dark Valrhona cocoa.
                </p>
                <p>
                  Every cut is dry-aged in-house inside Himalayan salt chambers, our sourdough rests
                  for 72 hours before meeting a 480°C brick hearth, and our sauces are reduced over
                  slow embers using single-origin spices and imported black truffles.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-serif text-xl text-[#F4EFE6] font-semibold">
                    Uncompromising Provenance
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A19B91] leading-relaxed">
                    Prime marbled beef, wild Arabian Sea prawns, and hand-harvested Kashmiri
                    saffron delivered fresh daily.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#F4EFE6] font-semibold">
                    Brigade Excellence
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A19B91] leading-relaxed">
                    Led by Michelin-trained chefs uniting classical European precision with bold
                    charcoal heritage.
                  </p>
                </div>
              </div>
            </div>

            {/* Animated Statistics Row */}
            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-8">
              {STORY_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#D4AF37]">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#A19B91] leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
