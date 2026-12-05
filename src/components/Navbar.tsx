import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Reservations', href: '#reservations', id: 'reservations' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08080A]/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-black/75 to-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-[#F4EFE6] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
          >
            <BrandMark className="w-6 h-6 text-[#D4AF37]" />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em]">
              SEVEN STAR
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F4EFE6]/80"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
                    isActive ? 'text-[#D4AF37]' : ''
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#D4AF37] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Cart & Primary Reserve Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:border-[#D4AF37]/60 hover:bg-white/[0.08] text-[#F4EFE6] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs font-medium tabular-nums">
                {cartCount > 0 ? cartCount : 'Cart'}
              </span>
            </button>

            <a
              href="#reservations"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EFE6]"
            >
              Reserve
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg border border-white/15 bg-white/[0.04] text-[#F4EFE6] hover:border-[#D4AF37]/60 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[62px] z-30 lg:hidden bg-[#0D0D11]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`py-3 px-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                    activeSection === item.id
                      ? 'text-[#D4AF37] bg-white/[0.04]'
                      : 'text-[#F4EFE6]/90 hover:text-[#F4EFE6] hover:bg-white/[0.03]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#D4AF37]/70">→</span>
                </a>
              ))}
            </nav>
            <div className="pt-4 mt-4 border-t border-white/10">
              <a
                href="#reservations"
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center py-3 px-5 rounded-lg bg-[#D4AF37] text-[#08080A] text-sm font-semibold tracking-wider uppercase"
              >
                Reserve a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
