import React, { useState } from 'react';
import { CalendarCheck, Clock, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ReservationDetails } from '../types/restaurant';

interface ReservationErrors {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
}

const TIME_SLOTS = [
  '12:30 PM',
  '01:30 PM',
  '03:00 PM',
  '07:00 PM',
  '08:00 PM',
  '09:00 PM',
  '10:15 PM',
  '11:15 PM',
];

const SEATING_OPTIONS = [
  'Main Obsidian Dining Room',
  'Chef’s Open Kitchen Counter',
  'Private Candlelit Alcove',
  'Garden Courtyard Terrace',
];

export const ReservationSection: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<ReservationDetails>({
    name: '',
    phone: '',
    date: todayStr,
    time: '08:00 PM',
    guests: '2 Guests',
    seating: SEATING_OPTIONS[0],
    requests: '',
  });

  const [errors, setErrors] = useState<ReservationErrors>({});
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: ReservationErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter the primary guest name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid phone number (10–15 digits).';
    }
    if (!form.date) {
      nextErrors.date = 'Select a reservation date.';
    }
    if (!form.time) {
      nextErrors.time = 'Select a dining time.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setBookingCode(`RES-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section
      id="reservations"
      className="py-24 sm:py-32 bg-[#08080A] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-3">
              Private Hospitality
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
              Reserve Your Table
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#B7B0A4] leading-relaxed">
              Every evening service at SEVEN STAR is paced for quiet conversation and unhurried
              tasting. Reserve your table in advance for preferred marble alcove seating,
              celebration tastings, or chef-counter views.
            </p>

            <div className="mt-8 pt-8 border-t border-white/10 space-y-4 text-sm text-[#D8D2C8]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F4EFE6]">Dining Hours</p>
                  <p className="text-xs text-[#A19B91] mt-0.5">
                    Monday – Sunday · 12:30 PM to 12:30 AM (Kitchen closes 11:45 PM)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F4EFE6]">Private Dining &amp; Events</p>
                  <p className="text-xs text-[#A19B91] mt-0.5">
                    Parties of 8 or more receive a dedicated sommelier and bespoke set menu option.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-10"
          >
            {bookingCode ? (
              <div className="py-6 text-center max-w-md mx-auto">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-5">
                  <CalendarCheck className="w-7 h-7" />
                </div>
                <p className="text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
                  Reservation Confirmed · {bookingCode}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#F4EFE6] mt-2">
                  We Await Your Arrival, {form.name}
                </h3>
                <p className="mt-3 text-sm text-[#B7B0A4]">
                  Your table for {form.guests} has been reserved in the {form.seating}.
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0B0E] p-5 text-left text-xs space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-[#A19B91]">Date &amp; Time</span>
                    <span className="text-[#F4EFE6] font-medium tabular-nums">
                      {form.date} · {form.time}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A19B91]">Guest Contact</span>
                    <span className="text-[#F4EFE6] tabular-nums">{form.phone}</span>
                  </div>
                  {form.requests && (
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-[#A19B91] block mb-1">Special Requests</span>
                      <span className="text-[#D8D2C8]">{form.requests}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setBookingCode(null)}
                  className="mt-7 px-6 py-3 rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4EFE6] text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  Modify or Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Guest Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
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
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+92 300 1234567"
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6] tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      min={todayStr}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6] tabular-nums"
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Time Slot *
                    </label>
                    <select
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6] tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                      Guests
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6]"
                    >
                      {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8+ Private Table'].map(
                        (g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                    Preferred Seating Area
                  </label>
                  <select
                    value={form.seating}
                    onChange={(e) => setForm({ ...form, seating: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6]"
                  >
                    {SEATING_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A19B91] mb-2">
                    Special Requests &amp; Occasions
                  </label>
                  <textarea
                    rows={3}
                    value={form.requests}
                    onChange={(e) => setForm({ ...form, requests: e.target.value })}
                    placeholder="Anniversary candlelit table, dietary allergies, or celebration dessert note..."
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0B0E] border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Confirm Table Reservation
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
