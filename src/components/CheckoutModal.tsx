import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Truck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CartItem, OrderRecord } from '../types/restaurant';
import { buildWhatsAppOrderUrl, calculateDeliveryFee, formatPKR } from '../utils/formatters';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderComplete: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  cardNumber?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  onClose,
  onOrderComplete,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Online Payment (Demo)'>(
    'Cash on Delivery'
  );
  const [demoCardLast4, setDemoCardLast4] = useState('4242 4242 4242 4242');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid phone number (10–15 digits).';
    }
    if (address.trim().length < 8) {
      nextErrors.address = 'Please enter your complete delivery street address.';
    }
    if (
      paymentMethod === 'Online Payment (Demo)' &&
      demoCardLast4.replace(/\s/g, '').length < 12
    ) {
      nextErrors.cardNumber = 'Enter a demo card number (12–16 digits).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;

    const orderNum = `SS-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: OrderRecord = {
      orderId: orderNum,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConfirmedOrder(record);
    onOrderComplete();
  };

  const handleCloseModal = () => {
    setConfirmedOrder(null);
    setErrors({});
    onClose();
  };

  const whatsappDirectUrl = confirmedOrder
    ? buildWhatsAppOrderUrl(
        confirmedOrder.items,
        confirmedOrder.subtotal,
        confirmedOrder.deliveryFee,
        confirmedOrder.total,
        {
          name: confirmedOrder.customerName,
          phone: confirmedOrder.phone,
          address: confirmedOrder.address,
          notes: confirmedOrder.notes,
        }
      )
    : buildWhatsAppOrderUrl(items, subtotal, deliveryFee, total, {
        name,
        phone,
        address,
        notes,
      });

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Checkout"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#121216] p-6 sm:p-10 shadow-2xl"
        >
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close checkout"
            className="absolute top-5 right-5 w-10 h-10 rounded-lg border border-white/15 bg-[#0B0B0E] text-[#F4EFE6] hover:border-[#D4AF37] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          {confirmedOrder ? (
            <div className="py-6 text-center max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <p className="text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
                Order Confirmed · {confirmedOrder.orderId}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6] mt-2">
                Thank You, {confirmedOrder.customerName}
              </h2>
              <p className="mt-3 text-sm text-[#B7B0A4] leading-relaxed">
                Our kitchen brigade has received your order at {confirmedOrder.createdAt}.
                Estimated white-glove arrival is 35–45 minutes to {confirmedOrder.address}.
              </p>

              <div className="mt-8 rounded-xl border border-white/10 bg-[#0B0B0E] p-6 text-left space-y-3">
                <div className="flex justify-between text-xs text-[#A19B91]">
                  <span>Payment Method</span>
                  <span className="text-[#F4EFE6] font-medium">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#A19B91]">
                  <span>Contact Phone</span>
                  <span className="text-[#F4EFE6] tabular-nums">{confirmedOrder.phone}</span>
                </div>
                <div className="pt-3 border-t border-white/10 space-y-2">
                  {confirmedOrder.items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex justify-between text-xs text-[#D8D2C8]"
                    >
                      <span>
                        {item.menuItem.name} ({item.portionLabel}) × {item.quantity}
                      </span>
                      <span className="tabular-nums">
                        {formatPKR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                  <span className="text-sm font-medium text-[#F4EFE6]">Total Settled</span>
                  <span className="font-serif text-2xl font-semibold text-[#D4AF37] tabular-nums">
                    {formatPKR(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4EFE6] text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Send Copy to WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-7 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Return to SEVEN STAR
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
                Private Delivery &amp; Checkout
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6] mt-1 mb-8">
                Complete Your Order
              </h2>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Fields */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ayesha Khan"
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +92 300 1234567"
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6] tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Delivery Address *
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Suite, Street, Sector / Phase, City"
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6]"
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Order &amp; Dietary Notes
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Allergies, gate instructions, or cutlery preference"
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6]"
                    />
                  </div>

                  {/* Payment Options */}
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2.5">
                      Payment Method
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('Cash on Delivery')}
                        className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-colors ${
                          paymentMethod === 'Cash on Delivery'
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#F4EFE6]'
                            : 'border-white/10 bg-[#0B0B0E] text-[#A19B91]'
                        }`}
                      >
                        <Truck className="w-5 h-5 text-[#D4AF37] shrink-0" />
                        <div>
                          <p className="text-xs font-semibold">Cash on Delivery</p>
                          <p className="text-[11px] text-[#A19B91]">Pay rider upon arrival</p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('Online Payment (Demo)')}
                        className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-colors ${
                          paymentMethod === 'Online Payment (Demo)'
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#F4EFE6]'
                            : 'border-white/10 bg-[#0B0B0E] text-[#A19B91]'
                        }`}
                      >
                        <CreditCard className="w-5 h-5 text-[#D4AF37] shrink-0" />
                        <div>
                          <p className="text-xs font-semibold">Online Payment</p>
                          <p className="text-[11px] text-[#A19B91]">Demo Card / RAAST Preview</p>
                        </div>
                      </button>
                    </div>

                    {paymentMethod === 'Online Payment (Demo)' && (
                      <div className="mt-3 p-4 rounded-xl border border-[#D4AF37]/30 bg-[#0B0B0E] space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-[#D4AF37]">
                          <span className="uppercase tracking-wider font-medium">
                            Demo Payment Gateway
                          </span>
                          <span>No real charge processed</span>
                        </div>
                        <input
                          type="text"
                          value={demoCardLast4}
                          onChange={(e) => setDemoCardLast4(e.target.value)}
                          placeholder="Demo Card Number"
                          aria-label="Demo card number"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-white/15 text-xs text-[#F4EFE6] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                        />
                        {errors.cardNumber && (
                          <p className="text-xs text-red-400">{errors.cardNumber}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-white/10 bg-[#0B0B0E] p-6 space-y-5">
                    <h3 className="font-serif text-xl font-semibold text-[#F4EFE6]">
                      Order Summary
                    </h3>

                    <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                      {items.map((item) => (
                        <div
                          key={item.cartKey}
                          className="flex justify-between gap-3 text-xs text-[#D8D2C8]"
                        >
                          <div>
                            <p className="font-medium text-[#F4EFE6]">
                              {item.menuItem.name} × {item.quantity}
                            </p>
                            <p className="text-[11px] text-[#A19B91]">{item.portionLabel}</p>
                          </div>
                          <span className="tabular-nums shrink-0">
                            {formatPKR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
                      <div className="flex justify-between text-[#A19B91]">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-[#F4EFE6]">{formatPKR(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#A19B91]">
                        <span>Delivery</span>
                        <span className="tabular-nums text-[#F4EFE6]">
                          {deliveryFee === 0 ? 'Complimentary' : formatPKR(deliveryFee)}
                        </span>
                      </div>
                      <div className="pt-2.5 border-t border-white/10 flex justify-between items-baseline">
                        <span className="text-sm font-semibold text-[#F4EFE6]">Total</span>
                        <span className="font-serif text-2xl font-semibold text-[#D4AF37] tabular-nums">
                          {formatPKR(total)}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors"
                      >
                        Place Order · {formatPKR(total)}
                      </button>

                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-5 rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4EFE6] text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-emerald-400" />
                        <span>Send Order via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
