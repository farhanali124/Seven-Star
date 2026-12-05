import { GalleryPhoto, Testimonial } from '../types/restaurant';
import { MENU_IMAGES } from './menuData';

export const RESTAURANT_INFO = {
  name: 'SEVEN STAR',
  tagline: 'An Experience Beyond Dining',
  address: '77-C Gulberg III, MM Alam Road, Lahore',
  phone: '+92 42 3578 9000',
  whatsappNumber: '923001234567',
  email: 'concierge@sevenstar.pk',
  hours: 'Mon – Sun · 12:30 PM – 12:30 AM',
  coordinates: '31.5102° N, 74.3441° E',
  deliveryFee: 200,
  freeDeliveryThreshold: 3500,
};

export const STORY_STATS = [
  { value: 12, suffix: '+', label: 'Years of Culinary Mastery' },
  { value: 35, suffix: '+', label: 'Signature Curated Dishes' },
  { value: 10, suffix: 'K+', label: 'Distinguished Guests Served' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-dining-hall',
    title: 'The Candlelit Obsidian Room',
    category: 'Interior',
    caption: 'Brushed brass pendants, honed black marble, and intimate evening acoustics.',
    image: MENU_IMAGES.heroDining,
    imagePosition: '30% 50%',
    span: 'wide',
  },
  {
    id: 'gal-chef-pass',
    title: 'Precision at the Open Pass',
    category: 'Chef',
    caption: 'Executive Chef Tariq Mahmood finishing signature plates before evening service.',
    image: MENU_IMAGES.heroDining,
    imagePosition: '82% 35%',
    span: 'standard',
  },
  {
    id: 'gal-biryani-tikka',
    title: 'Sindhi Dum Biryani & Charcoal Tikka',
    category: 'Signature Dishes',
    caption: 'Saffron-layered Sindhi biryani in hammered copper beside smoky grilled chicken tikka.',
    image: MENU_IMAGES.biryaniTikka,
    imagePosition: '50% 50%',
    span: 'standard',
  },
  {
    id: 'gal-hearth-pizza',
    title: '480°C Brick Oven Craft',
    category: 'Preparation',
    caption: 'Hand-tossed sourdough blistered under live oak flames for our Malai Boti & Tikka pies.',
    image: MENU_IMAGES.pizza,
    imagePosition: '50% 50%',
    span: 'standard',
  },
  {
    id: 'gal-shawarma-rolls',
    title: 'Flaky Paratha Rolls & Shawarma',
    category: 'Signature Dishes',
    caption: 'Golden buttered paratha rolls and spiced shawarma paired with mint chutney and toum.',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '50% 50%',
    span: 'standard',
  },
  {
    id: 'gal-wok-chinese',
    title: 'High-Flame Wok & Alfredo Kitchen',
    category: 'Dining Experience',
    caption: 'Steaming Chicken Chow Mein, glossy Manchurian, and creamy Alfredo prepared fresh to order.',
    image: MENU_IMAGES.chinese,
    imagePosition: '50% 50%',
    span: 'wide',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Zainab Qureshi',
    role: 'Architectural Director, Studio Noor',
    visitContext: 'Family Dinner & Specials',
    rating: 5,
    quote:
      'From the saffron Sindhi Chicken Biryani in its copper handi to the crispy Malai Boti Pizza, SEVEN STAR elevates classic favorites into an unforgettable evening experience.',
    initials: 'ZQ',
  },
  {
    id: 'rev-2',
    name: 'Hamza Raza Malik',
    role: 'Managing Partner, Crescent Capital',
    visitContext: 'Executive Lunch',
    rating: 5,
    quote:
      'The Club Sandwich and Chicken Broast arrive piping hot with unmatched crispness, and the hospitality under the candlelit obsidian dining room is effortless.',
    initials: 'HM',
  },
  {
    id: 'rev-3',
    name: 'Ayesha & Bilal Tariq',
    role: 'Culinary Patrons',
    visitContext: 'Weekend Tasting',
    rating: 5,
    quote:
      'We ordered the Zinger Burger, Chicken Chow Mein, and Special Sindhi Masala Fries. Every dish had bold seasoning, crisp texture, and immaculate presentation.',
    initials: 'AB',
  },
  {
    id: 'rev-4',
    name: 'Dr. Omar Siddiqui',
    role: 'Chief Surgeon & Collector',
    visitContext: 'Late Evening Order & Dine-In',
    rating: 5,
    quote:
      'Whether dining in for Spicy Chicken Tikka and Alfredo Pasta or ordering Sindhi Style Chicken Rolls at home, the consistency and warmth never miss.',
    initials: 'OS',
  },
];
