export type MenuCategory =
  | 'All'
  | 'Burgers'
  | 'Sandwiches'
  | 'Shawarma & Rolls'
  | 'Broast & Fried Chicken'
  | 'Pizza'
  | 'Fries & Snacks'
  | 'Pasta & Chinese'
  | 'BBQ & Specials';

export interface DishPortion {
  label: string;
  priceDelta: number;
}

export interface DishCustomization {
  name: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  price: number;
  rating: number;
  reviewCount: number;
  prepTime: string;
  image: string;
  imagePosition?: string;
  chefSignature?: boolean;
  dietaryNote?: string;
  portions?: DishPortion[];
  customizations?: DishCustomization[];
  relatedIds: string[];
}

export interface CartItem {
  cartKey: string;
  menuItem: MenuItem;
  portionLabel: string;
  unitPrice: number;
  customizations: DishCustomization[];
  quantity: number;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Interior' | 'Signature Dishes' | 'Preparation' | 'Chef' | 'Dining Experience';
  caption: string;
  image: string;
  imagePosition?: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  visitContext: string;
  rating: number;
  quote: string;
  initials: string;
}

export interface ReservationDetails {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  requests: string;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  notes: string;
  paymentMethod: 'Cash on Delivery' | 'Online Payment (Demo)';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}
