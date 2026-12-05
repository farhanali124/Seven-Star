import React from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { CartItem } from '../types/restaurant';
import { buildWhatsAppOrderUrl, calculateDeliveryFee, formatPKR } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, RESTAURANT_INFO.freeDeliveryThreshold - subtotal);

  const whatsappUrl = buildWhatsAppOrderUrl(items, subtotal, deliveryFee, total);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#0E0E12] border-l border-white/10 h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="font-serif text-2xl font-semibold text-[#F4EFE6]">
                  Your Order
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs text-[#A19B91] hover:text-red-400 transition-colors px-2 py-1"
                  >
                    Clear All
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cart drawer"
                  className="w-9 h-9 rounded-lg border border-white/10 hover:border-[#D4AF37] text-[#F4EFE6] flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full border border-white/10 bg-[#141418] flex items-center justify-center mb-5 text-[#D4AF37]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#F4EFE6]">Your table cart is empty</h3>
                  <p className="mt-2 text-sm text-[#A19B91] max-w-xs leading-relaxed">
                    Explore our crispy Zinger burgers, Sindhi Chicken Biryani, Malai Boti pizza,
                    and fresh paratha rolls to begin your order.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-7 px-6 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Browse Our Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Complimentary Delivery Indicator */}
                  <div className="p-3.5 rounded-xl bg-[#141418] border border-white/10 text-xs">
                    {remainingForFree > 0 ? (
                      <p className="text-[#B7B0A4]">
                        Add{' '}
                        <span className="text-[#D4AF37] font-semibold tabular-nums">
                          {formatPKR(remainingForFree)}
                        </span>{' '}
                        more for complimentary white-glove delivery.
                      </p>
                    ) : (
                      <p className="text-emerald-400 font-medium">
                        Complimentary white-glove delivery unlocked.
                      </p>
                    )}
                    <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#D4AF37] transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            100,
                            (subtotal / RESTAURANT_INFO.freeDeliveryThreshold) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  {items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex gap-4 p-3.5 rounded-xl border border-white/10 bg-[#141418]"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#0B0B0E]">
                        <ResilientImage
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          objectPosition={item.menuItem.imagePosition}
                          className="w-full h-full object-cover"
                          fallbackTitle={item.menuItem.name}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg font-semibold text-[#F4EFE6] leading-snug truncate">
                            {item.menuItem.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.menuItem.name}`}
                            className="text-[#78716C] hover:text-red-400 transition-colors p-0.5 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-[#A19B91] mt-0.5">{item.portionLabel}</p>
                        {item.customizations.length > 0 && (
                          <p className="text-[11px] text-[#D4AF37]/90 mt-1 leading-snug">
                            + {item.customizations.map((c) => c.name).join(', ')}
                          </p>
                        )}

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-md border border-white/15 bg-[#0B0B0E]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#F4EFE6] hover:text-[#D4AF37]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#F4EFE6]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#F4EFE6] hover:text-[#D4AF37]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#F4EFE6] tabular-nums">
                            {formatPKR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals & Actions */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0B0B0E] space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#A19B91]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#F4EFE6]">{formatPKR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#A19B91]">
                    <span>Delivery Fee</span>
                    <span className="tabular-nums text-[#F4EFE6]">
                      {deliveryFee === 0 ? 'Complimentary' : formatPKR(deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-white/10 flex justify-between items-baseline">
                    <span className="font-medium text-[#F4EFE6]">Total Bill</span>
                    <span className="font-serif text-2xl font-semibold text-[#D4AF37] tabular-nums">
                      {formatPKR(total)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={onProceedToCheckout}
                    className="w-full py-3.5 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Proceed to Checkout
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-5 rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4EFE6] hover:text-[#D4AF37] text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Order via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
