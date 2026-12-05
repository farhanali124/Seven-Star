/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ChefSpecialsSection } from './components/ChefSpecialsSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CartItem, DishCustomization, MenuItem } from './types/restaurant';

const CART_STORAGE_KEY = 'seven_star_cart_v2';

const SECTION_IDS = ['home', 'menu', 'about', 'gallery', 'reservations', 'contact'];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (
      item: MenuItem,
      portionLabel: string,
      unitPrice: number,
      customizations: DishCustomization[],
      quantity: number
    ) => {
      const customKey = customizations
        .map((c) => c.name)
        .sort()
        .join('|');
      const cartKey = `${item.id}::${portionLabel}::${customKey}`;

      setCartItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.cartKey === cartKey);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartKey,
            menuItem: item,
            portionLabel,
            unitPrice,
            customizations,
            quantity,
          },
        ];
      });

      setRecentlyAddedId(item.id);
      setTimeout(() => {
        setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
      }, 1200);

      showToast(`${item.name} added to your order`);
    },
    [showToast]
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      const defaultPortion =
        item.portions && item.portions.length > 0
          ? item.portions[0]
          : { label: 'Standard Serving', priceDelta: 0 };
      addToCart(
        item,
        defaultPortion.label,
        item.price + defaultPortion.priceDelta,
        [],
        1
      );
    },
    [addToCart]
  );

  const handleUpdateQuantity = useCallback((cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08080A] text-[#F4EFE6]">
        <LoadingScreen isVisible={isLoading} onComplete={() => setIsLoading(false)} />

        <Navbar
          cartCount={totalItemCount}
          onOpenCart={() => setIsCartOpen(true)}
          activeSection={activeSection}
        />

        <main>
          <HeroSection />
          <ChefSpecialsSection
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
          <MenuSection
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
            recentlyAddedId={recentlyAddedId}
          />
          <AboutSection />
          <GallerySection />
          <ReviewsSection />
          <ReservationSection />
        </main>

        <ContactFooterSection />

        {/* Product Detail Modal */}
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onSelectRelated={(item) => setSelectedProduct(item)}
          onAddToCart={addToCart}
        />

        {/* Slide-Over Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onProceedToCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />

        {/* Checkout Modal */}
        <CheckoutModal
          isOpen={isCheckoutOpen}
          items={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderComplete={handleClearCart}
        />

        {/* Non-blocking Cart Toast */}
        <AnimatePresence>
          {toastMessage && !isCartOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-xl border border-[#D4AF37]/40 bg-[#121216]/95 backdrop-blur-md shadow-2xl"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs font-medium text-[#F4EFE6]">{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setIsCartOpen(true);
                }}
                className="text-xs font-semibold text-[#D4AF37] hover:text-[#E6C86E] uppercase tracking-wider ml-2 whitespace-nowrap"
              >
                View Cart
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
