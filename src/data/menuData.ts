import { MenuCategory, MenuItem } from '../types/restaurant';

export const MENU_IMAGES = {
  heroDining: '/src/assets/images/hero_seven_star_dining_1796477079214.jpg',
  burger: '/src/assets/images/dish_wagyu_burger_1796477081521.jpg',
  sandwich: '/src/assets/images/dish_club_bbq_sandwich_1796478149775.jpg',
  shawarmaRoll: '/src/assets/images/dish_shawarma_paratha_roll_1796478149860.jpg',
  broastFried: '/src/assets/images/dish_broast_fried_chicken_1796478150136.jpg',
  pizza: '/src/assets/images/dish_woodfired_pizza_1796477079650.jpg',
  friesSnacks: '/src/assets/images/dish_fries_samosa_pakora_1796478151844.jpg',
  pasta: '/src/assets/images/dish_truffle_pasta_1796477082763.jpg',
  chinese: '/src/assets/images/dish_chowmein_manchurian_1796478151220.jpg',
  biryaniTikka: '/src/assets/images/dish_sindhi_biryani_tikka_1796478151677.jpg',
  bbqSteak: '/src/assets/images/dish_bbq_steak_grill_1796477080981.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Burgers',
  'Sandwiches',
  'Shawarma & Rolls',
  'Broast & Fried Chicken',
  'Pizza',
  'Fries & Snacks',
  'Pasta & Chinese',
  'BBQ & Specials',
];

export const MENU_ITEMS: MenuItem[] = [
  // ==========================================
  // 1. BURGERS (5)
  // ==========================================
  {
    id: 'zinger-burger',
    name: 'Zinger Burger',
    category: 'Burgers',
    shortDescription: 'Crispy golden-fried chicken thigh fillet, cheddar slice, crisp iceberg, and signature mayo.',
    fullDescription:
      'Marinated 12 hours in aromatic spices and buttermilk, hand-breaded for an ultra-crunchy golden crust, stacked inside a toasted brioche bun with aged cheddar, crisp lettuce, and creamy house garlic sauce.',
    price: 790,
    rating: 4.9,
    reviewCount: 412,
    prepTime: '15 min',
    image: MENU_IMAGES.burger,
    imagePosition: '42% 52%',
    chefSignature: true,
    portions: [
      { label: 'Single Burger', priceDelta: 0 },
      { label: 'Combo (Fries + Drink)', priceDelta: 350 },
    ],
    customizations: [
      { name: 'Extra Cheddar Cheese Slice', priceDelta: 140 },
      { name: 'Extra Spicy Dynamite Sauce', priceDelta: 100 },
      { name: 'Jalapeño & Pickles', priceDelta: 90 },
    ],
    relatedIds: ['chicken-cheese-burger', 'loaded-fries', 'chicken-wings'],
  },
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    category: 'Burgers',
    shortDescription: 'Tender char-seared chicken patty with smoky herb mayo, tomato, and toasted sesame bun.',
    fullDescription:
      'Juicy minced chicken patty seasoned with roasted garlic and white pepper, seared on a flat-top grill and paired with crisp garden greens, vine tomatoes, and classic house burger dressing.',
    price: 620,
    rating: 4.7,
    reviewCount: 198,
    prepTime: '14 min',
    image: MENU_IMAGES.burger,
    imagePosition: '48% 56%',
    portions: [
      { label: 'Single Burger', priceDelta: 0 },
      { label: 'Double Patty', priceDelta: 280 },
      { label: 'Combo (Fries + Drink)', priceDelta: 350 },
    ],
    customizations: [
      { name: 'Add Cheddar Cheese', priceDelta: 140 },
      { name: 'Caramelized Onions', priceDelta: 90 },
    ],
    relatedIds: ['zinger-burger', 'french-fries', 'club-sandwich'],
  },
  {
    id: 'beef-burger',
    name: 'Beef Burger',
    category: 'Burgers',
    shortDescription: 'Flame-seared prime beef smash patty, melted cheddar, caramelized onions, and truffle aioli.',
    fullDescription:
      'Coarse-ground prime beef smashed to lock in rich juices, layered with melted aged cheddar, sweet caramelized onions, and black peppercorn aioli on a warm black-sesame brioche bun.',
    price: 980,
    rating: 4.9,
    reviewCount: 326,
    prepTime: '16 min',
    image: MENU_IMAGES.burger,
    imagePosition: '40% 54%',
    portions: [
      { label: 'Single Smash Patty', priceDelta: 0 },
      { label: 'Double Beef Stack', priceDelta: 450 },
      { label: 'Combo (Fries + Drink)', priceDelta: 350 },
    ],
    customizations: [
      { name: 'Extra Aged Cheddar', priceDelta: 160 },
      { name: 'Smoked Beef Strips', priceDelta: 250 },
      { name: 'Truffle Garlic Dip', priceDelta: 120 },
    ],
    relatedIds: ['chicken-cheese-burger', 'chicken-cheese-fries', 'bbq-sandwich'],
  },
  {
    id: 'chicken-cheese-burger',
    name: 'Chicken Cheese Burger',
    category: 'Burgers',
    shortDescription: 'Golden chicken fillet smothered in double melted cheddar and creamy garlic sauce.',
    fullDescription:
      'Seasoned chicken breast seared until juicy and crowned with two velvety slices of melted cheddar and mozzarella cheese, crisp lettuce, and signature SEVEN STAR sauce.',
    price: 740,
    rating: 4.8,
    reviewCount: 254,
    prepTime: '15 min',
    image: MENU_IMAGES.burger,
    imagePosition: '44% 58%',
    portions: [
      { label: 'Single Burger', priceDelta: 0 },
      { label: 'Combo (Fries + Drink)', priceDelta: 350 },
    ],
    customizations: [
      { name: 'Extra Cheese Sauce Pour', priceDelta: 150 },
      { name: 'Pickled Jalapeños', priceDelta: 90 },
    ],
    relatedIds: ['zinger-burger', 'chicken-cheese-fries', 'alfredo-pasta'],
  },
  {
    id: 'green-chutney-chicken-burger',
    name: 'Green Chutney Chicken Burger',
    category: 'Burgers',
    shortDescription: 'Spiced grilled chicken fillet topped with fresh mint-coriander chutney and red onions.',
    fullDescription:
      'Our Pakistani fusion signature: charcoal-spiced chicken breast layered with vibrant stone-ground green mint & coriander chutney, crisp cucumber, pickled red onions, and cooling yogurt mayo.',
    price: 760,
    rating: 4.9,
    reviewCount: 215,
    prepTime: '15 min',
    image: MENU_IMAGES.burger,
    imagePosition: '38% 50%',
    portions: [
      { label: 'Single Burger', priceDelta: 0 },
      { label: 'Combo (Fries + Drink)', priceDelta: 350 },
    ],
    customizations: [
      { name: 'Extra Green Mint Chutney', priceDelta: 70 },
      { name: 'Add Melted Cheddar', priceDelta: 140 },
    ],
    relatedIds: ['sindhi-style-chicken-roll', 'special-sindhi-masala-fries', 'spicy-chicken-tikka'],
  },

  // ==========================================
  // 2. SANDWICHES (2)
  // ==========================================
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    category: 'Sandwiches',
    shortDescription: 'Triple-decker toasted artisan bread layered with grilled chicken, egg, cheddar, and fries.',
    fullDescription:
      'Three golden-toasted slices stacked with herb-grilled chicken breast, fluffy folded omelette, melted cheddar, smoked strips, crisp iceberg, tomatoes, and seasoned shoestring fries.',
    price: 950,
    rating: 4.8,
    reviewCount: 289,
    prepTime: '15 min',
    image: MENU_IMAGES.sandwich,
    imagePosition: '30% 50%',
    portions: [
      { label: 'Classic 4-Piece + Fries', priceDelta: 0 },
      { label: 'Jumbo Sharing Platter', priceDelta: 550 },
    ],
    customizations: [
      { name: 'Extra Melted Cheddar', priceDelta: 140 },
      { name: 'Garlic Herb Mayo Side', priceDelta: 80 },
      { name: 'Upgrade to Loaded Fries', priceDelta: 280 },
    ],
    relatedIds: ['bbq-sandwich', 'french-fries', 'chicken-pasta'],
  },
  {
    id: 'bbq-sandwich',
    name: 'BBQ Sandwich',
    category: 'Sandwiches',
    shortDescription: 'Charcoal-smoked pulled BBQ chicken with tangy glaze, cheddar, and crisp slaw.',
    fullDescription:
      'Slow-pulled chicken tossed in smoky hickory BBQ reduction, nestled inside butter-toasted brioche with melted sharp cheddar, crunchy garden slaw, and golden seasoned fries.',
    price: 890,
    rating: 4.8,
    reviewCount: 174,
    prepTime: '15 min',
    image: MENU_IMAGES.sandwich,
    imagePosition: '74% 58%',
    portions: [
      { label: 'Standard + Fries', priceDelta: 0 },
      { label: 'Double Meat + Fries', priceDelta: 340 },
    ],
    customizations: [
      { name: 'Extra Smoky BBQ Glaze', priceDelta: 80 },
      { name: 'Jalapeño Crunch', priceDelta: 90 },
    ],
    relatedIds: ['club-sandwich', 'beef-burger', 'chicken-wings'],
  },

  // ==========================================
  // 3. SHAWARMA & ROLLS (6)
  // ==========================================
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    category: 'Shawarma & Rolls',
    shortDescription: 'Spit-roasted marinated chicken wrapped in warm pita with garlic toum and pickled veggies.',
    fullDescription:
      'Thinly shaved Levantine-spiced chicken wrapped tightly in flame-kissed flatbread with whipped garlic toum, tahini drizzle, crunchy pickled turnips, cucumber, and crisp lettuce.',
    price: 580,
    rating: 4.8,
    reviewCount: 365,
    prepTime: '12 min',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '78% 55%',
    portions: [
      { label: 'Regular Wrap', priceDelta: 0 },
      { label: 'Large Jumbo Shawarma', priceDelta: 220 },
      { label: 'Open Platter + 2 Pitas', priceDelta: 480 },
    ],
    customizations: [
      { name: 'Extra Garlic Toum Sauce', priceDelta: 80 },
      { name: 'Melted Mozzarella Inside', priceDelta: 150 },
      { name: 'Spicy Chili Oil', priceDelta: 70 },
    ],
    relatedIds: ['chicken-mayo-roll', 'chicken-tikka-roll', 'french-fries'],
  },
  {
    id: 'chicken-tikka-roll',
    name: 'Chicken Tikka Roll',
    category: 'Shawarma & Rolls',
    shortDescription: 'Charcoal-grilled smoky tikka cubes with onion rings and mint chutney in soft wrap.',
    fullDescription:
      'Succulent chicken tikka morsels kissed by live charcoal embers, rolled into warm flatbread with crisp red onion rings, fresh cilantro, and house-made tamarind-mint chutney.',
    price: 540,
    rating: 4.8,
    reviewCount: 242,
    prepTime: '12 min',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '74% 58%',
    portions: [
      { label: 'Single Roll', priceDelta: 0 },
      { label: 'Twin Roll Value Pack', priceDelta: 480 },
    ],
    customizations: [
      { name: 'Switch to Flaky Paratha', priceDelta: 100 },
      { name: 'Extra Mint Chutney', priceDelta: 60 },
    ],
    relatedIds: ['chicken-paratha-roll', 'spicy-chicken-tikka', 'tikka-pizza'],
  },
  {
    id: 'chicken-mayo-roll',
    name: 'Chicken Mayo Roll',
    category: 'Shawarma & Rolls',
    shortDescription: 'Creamy garlic-herb mayo and tender pulled chicken rolled in warm golden bread.',
    fullDescription:
      'Juicy roasted chicken strips folded generously with velvety roasted-garlic mayonnaise, subtle black pepper, crisp cabbage, and warm flatbread.',
    price: 520,
    rating: 4.7,
    reviewCount: 190,
    prepTime: '10 min',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '68% 52%',
    portions: [
      { label: 'Single Roll', priceDelta: 0 },
      { label: 'Twin Roll Pack', priceDelta: 460 },
    ],
    customizations: [
      { name: 'Extra Garlic Mayo', priceDelta: 70 },
      { name: 'Add Cheddar Cheese', priceDelta: 140 },
    ],
    relatedIds: ['chicken-shawarma', 'chicken-paratha-roll', 'samosa'],
  },
  {
    id: 'chicken-paratha-roll',
    name: 'Chicken Paratha Roll',
    category: 'Shawarma & Rolls',
    shortDescription: 'Flaky, golden butter-layered paratha stuffed with spiced chicken, onions, and chutney.',
    fullDescription:
      'Hand-stretched laccha paratha griddled to crisp golden layers, filled with juicy charcoal-seared chicken, pickled red onions, and vibrant green chutney.',
    price: 590,
    rating: 4.9,
    reviewCount: 380,
    prepTime: '14 min',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '24% 52%',
    portions: [
      { label: 'Single Paratha Roll', priceDelta: 0 },
      { label: 'Double Meat Jumbo Roll', priceDelta: 260 },
    ],
    customizations: [
      { name: 'Garlic Mayo + Chutney Duo', priceDelta: 80 },
      { name: 'Melted Mozzarella Melt', priceDelta: 150 },
    ],
    relatedIds: ['chicken-boti-roll', 'sindhi-style-chicken-roll', 'special-sindhi-masala-fries'],
  },
  {
    id: 'chicken-boti-roll',
    name: 'Chicken Boti Roll',
    category: 'Shawarma & Rolls',
    shortDescription: 'Creamy malai-spiced boneless chicken boti wrapped in crisp paratha with herb sauce.',
    fullDescription:
      'Boneless chicken thighs marinated in cream, green cardamom, and white pepper, grilled over embers and wrapped in a flaky paratha with cooling mint-yogurt drizzle.',
    price: 640,
    rating: 4.9,
    reviewCount: 229,
    prepTime: '14 min',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '30% 56%',
    portions: [
      { label: 'Single Paratha Roll', priceDelta: 0 },
      { label: 'Twin Boti Rolls', priceDelta: 560 },
    ],
    customizations: [
      { name: 'Extra Malai Cream Drizzle', priceDelta: 80 },
      { name: 'Green Chili Crunch', priceDelta: 50 },
    ],
    relatedIds: ['malai-boti-pizza', 'chicken-paratha-roll', 'sindhi-chicken-biryani'],
  },
  {
    id: 'sindhi-style-chicken-roll',
    name: 'Sindhi Style Chicken Roll',
    category: 'Shawarma & Rolls',
    shortDescription: 'Bold Sindhi-spiced chicken, caramelized onions, green chili, and tangy tamarind glaze.',
    fullDescription:
      'Inspired by authentic Sindhi street craftsmanship: zesty coriander-chili chicken tossed with crispy fried onions, fresh mint, green chilies, and tangy imli-mint chutney in golden paratha.',
    price: 650,
    rating: 4.9,
    reviewCount: 268,
    prepTime: '14 min',
    image: MENU_IMAGES.shawarmaRoll,
    imagePosition: '22% 48%',
    portions: [
      { label: 'Single Roll', priceDelta: 0 },
      { label: 'Jumbo Sindhi Roll', priceDelta: 240 },
    ],
    customizations: [
      { name: 'Extra Tangy Imli Chutney', priceDelta: 60 },
      { name: 'Extra Green Chilies', priceDelta: 40 },
    ],
    relatedIds: ['sindhi-chicken-biryani', 'special-sindhi-masala-fries', 'green-chutney-chicken-burger'],
  },

  // ==========================================
  // 4. BROAST & FRIED CHICKEN (4)
  // ==========================================
  {
    id: 'chicken-broast',
    name: 'Chicken Broast',
    category: 'Broast & Fried Chicken',
    shortDescription: 'Pressure-fried golden crispy chicken quarters served with garlic dip, bun, and fries.',
    fullDescription:
      'Our hallmark Pakistani broast: tender juicy bone-in chicken pressure-cooked to lock in moisture inside a shatteringly crisp golden crust, accompanied by garlic sauce, warm bun, and seasoned fries.',
    price: 1150,
    rating: 4.9,
    reviewCount: 445,
    prepTime: '20 min',
    image: MENU_IMAGES.broastFried,
    imagePosition: '32% 52%',
    chefSignature: true,
    portions: [
      { label: 'Quarter (Leg/Chest) + Fries', priceDelta: 0 },
      { label: 'Half Broast (4 Pcs) + Fries', priceDelta: 950 },
      { label: 'Full Family Broast (8 Pcs)', priceDelta: 2450 },
    ],
    customizations: [
      { name: 'Spicy Masala Dusting', priceDelta: 0 },
      { name: 'Extra Garlic Mayo Tub', priceDelta: 90 },
      { name: 'Extra Dinner Bun', priceDelta: 80 },
    ],
    relatedIds: ['crispy-fried-chicken', 'chicken-wings', 'french-fries'],
  },
  {
    id: 'crispy-fried-chicken',
    name: 'Crispy Fried Chicken',
    category: 'Broast & Fried Chicken',
    shortDescription: 'Double-dredged crunchy southern-spiced fried chicken pieces with honey-mustard dip.',
    fullDescription:
      'Buttermilk-brined chicken cuts coated in seasoned flour for dramatic flaky crunch, fried to golden perfection and served piping hot with signature honey-mustard and smoky chipotle dips.',
    price: 990,
    rating: 4.8,
    reviewCount: 276,
    prepTime: '18 min',
    image: MENU_IMAGES.broastFried,
    imagePosition: '35% 58%',
    portions: [
      { label: '2 Pieces + Fries', priceDelta: 0 },
      { label: '4 Pieces Feast', priceDelta: 850 },
      { label: '8 Pieces Sharing Bucket', priceDelta: 2150 },
    ],
    customizations: [
      { name: 'Hot Nashville Chili Glaze', priceDelta: 120 },
      { name: 'Coleslaw Cup', priceDelta: 140 },
    ],
    relatedIds: ['chicken-broast', 'chicken-nuggets', 'zinger-burger'],
  },
  {
    id: 'chicken-nuggets',
    name: 'Chicken Nuggets',
    category: 'Broast & Fried Chicken',
    shortDescription: 'Tender 100% breast-meat golden crunchy nuggets served with creamy ranch and BBQ dips.',
    fullDescription:
      'Hand-cut pure chicken breast bites coated in seasoned panko-crumb batter, fried golden and served crisp with chilled ranch and smoky honey-BBQ dipping sauces.',
    price: 680,
    rating: 4.7,
    reviewCount: 184,
    prepTime: '12 min',
    image: MENU_IMAGES.broastFried,
    imagePosition: '68% 78%',
    portions: [
      { label: '6 Pieces', priceDelta: 0 },
      { label: '12 Pieces', priceDelta: 520 },
      { label: '20 Pieces Party Box', priceDelta: 1180 },
    ],
    customizations: [
      { name: 'Extra Cheese Dip', priceDelta: 120 },
      { name: 'Side of Regular Fries', priceDelta: 250 },
    ],
    relatedIds: ['chicken-wings', 'french-fries', 'mac-and-cheese'],
  },
  {
    id: 'chicken-wings',
    name: 'Chicken Wings',
    category: 'Broast & Fried Chicken',
    shortDescription: 'Crispy glazed chicken wings tossed in smoky honey-BBQ or spicy peri-peri sauce.',
    fullDescription:
      'Plump double-fried chicken wings coated in a glossy sesame honey-BBQ or fiery peri-peri glaze, garnished with toasted sesame seeds and fresh chives beside cooling ranch dip.',
    price: 790,
    rating: 4.9,
    reviewCount: 308,
    prepTime: '14 min',
    image: MENU_IMAGES.broastFried,
    imagePosition: '66% 45%',
    portions: [
      { label: '6 Pieces', priceDelta: 0 },
      { label: '12 Pieces', priceDelta: 650 },
    ],
    customizations: [
      { name: 'Honey-Sesame BBQ Glaze', priceDelta: 0 },
      { name: 'Fiery Peri-Peri Glaze', priceDelta: 0 },
      { name: 'Garlic Parmesan Crust', priceDelta: 140 },
    ],
    relatedIds: ['chicken-broast', 'loaded-fries', 'bbq-sandwich'],
  },

  // ==========================================
  // 5. PIZZA (4)
  // ==========================================
  {
    id: 'chicken-pizza',
    name: 'Chicken Pizza',
    category: 'Pizza',
    shortDescription: 'Wood-fired sourdough crust, herb-roasted chicken, crushed tomato, and stretchy mozzarella.',
    fullDescription:
      'Hand-tossed 48-hour fermented dough topped with slow-simmered San Marzano style tomato sauce, herb-seasoned roast chicken, sweet bell peppers, black olives, and molten mozzarella.',
    price: 1350,
    rating: 4.8,
    reviewCount: 234,
    prepTime: '18 min',
    image: MENU_IMAGES.pizza,
    imagePosition: '50% 50%',
    portions: [
      { label: 'Small (8")', priceDelta: 0 },
      { label: 'Medium (11")', priceDelta: 500 },
      { label: 'Large (14")', priceDelta: 1050 },
    ],
    customizations: [
      { name: 'Cheese-Stuffed Crust', priceDelta: 350 },
      { name: 'Extra Mozzarella Pull', priceDelta: 250 },
      { name: 'Garlic Ranch Drizzle', priceDelta: 100 },
    ],
    relatedIds: ['fajita-pizza', 'tikka-pizza', 'alfredo-pasta'],
  },
  {
    id: 'fajita-pizza',
    name: 'Fajita Pizza',
    category: 'Pizza',
    shortDescription: 'Zesty Mexican-spiced chicken strips, charred bell peppers, onions, and molten cheddar-mozzarella.',
    fullDescription:
      'Smoky cumin-lime fajita chicken paired with blistered red and green bell peppers, caramelized onions, jalapeños, and a golden blend of mozzarella and aged cheddar.',
    price: 1450,
    rating: 4.8,
    reviewCount: 267,
    prepTime: '18 min',
    image: MENU_IMAGES.pizza,
    imagePosition: '46% 48%',
    portions: [
      { label: 'Small (8")', priceDelta: 0 },
      { label: 'Medium (11")', priceDelta: 550 },
      { label: 'Large (14")', priceDelta: 1100 },
    ],
    customizations: [
      { name: 'Cheese-Stuffed Crust', priceDelta: 350 },
      { name: 'Extra Jalapeños & Olives', priceDelta: 120 },
    ],
    relatedIds: ['tikka-pizza', 'chicken-pizza', 'chicken-cheese-fries'],
  },
  {
    id: 'tikka-pizza',
    name: 'Tikka Pizza',
    category: 'Pizza',
    shortDescription: 'Charcoal-smoked chicken tikka chunks, red onions, oregano, and tangy spiced sauce.',
    fullDescription:
      'Lahore meets Naples: blistered sourdough crust baked with smoky tandoori-charred chicken tikka, sweet red onions, crushed oregano, and rich mozzarella cheese.',
    price: 1490,
    rating: 4.9,
    reviewCount: 341,
    prepTime: '18 min',
    image: MENU_IMAGES.pizza,
    imagePosition: '54% 52%',
    portions: [
      { label: 'Small (8")', priceDelta: 0 },
      { label: 'Medium (11")', priceDelta: 550 },
      { label: 'Large (14")', priceDelta: 1150 },
    ],
    customizations: [
      { name: 'Cheese-Stuffed Crust', priceDelta: 350 },
      { name: 'Mint Mayo Swirl', priceDelta: 90 },
    ],
    relatedIds: ['malai-boti-pizza', 'spicy-chicken-tikka', 'chicken-tikka-roll'],
  },
  {
    id: 'malai-boti-pizza',
    name: 'Malai Boti Pizza',
    category: 'Pizza',
    shortDescription: 'Velvety creamy malai chicken boti, burrata-style cream swirl, fresh basil, and mozzarella.',
    fullDescription:
      'Our highest-rated specialty pie: white garlic cream base topped with tender cardamom-kissed chicken malai boti, silky mozzarella, fresh basil leaves, and smoky olive oil drizzle.',
    price: 1650,
    rating: 5.0,
    reviewCount: 398,
    prepTime: '20 min',
    image: MENU_IMAGES.pizza,
    imagePosition: '50% 46%',
    chefSignature: true,
    portions: [
      { label: 'Small (8")', priceDelta: 0 },
      { label: 'Medium (11")', priceDelta: 600 },
      { label: 'Large (14")', priceDelta: 1250 },
    ],
    customizations: [
      { name: 'Cheese-Stuffed Crust', priceDelta: 350 },
      { name: 'Extra Malai Chicken Topping', priceDelta: 320 },
      { name: 'Extra Cream Swirl', priceDelta: 120 },
    ],
    relatedIds: ['tikka-pizza', 'chicken-boti-roll', 'alfredo-pasta'],
  },

  // ==========================================
  // 6. FRIES & SNACKS (6)
  // ==========================================
  {
    id: 'french-fries',
    name: 'French Fries',
    category: 'Fries & Snacks',
    shortDescription: 'Double-fried golden potato batons tossed in flaky sea salt and house seasoning.',
    fullDescription:
      'Hand-cut skin-on potatoes blanched and double-fried for a glassy crisp exterior and fluffy center, served piping hot with classic tomato ketchup and garlic dip.',
    price: 450,
    rating: 4.7,
    reviewCount: 310,
    prepTime: '10 min',
    image: MENU_IMAGES.friesSnacks,
    imagePosition: '50% 40%',
    dietaryNote: 'Vegetarian',
    portions: [
      { label: 'Regular Basket', priceDelta: 0 },
      { label: 'Large Sharing Basket', priceDelta: 220 },
    ],
    customizations: [
      { name: 'Garlic Mayo Dip', priceDelta: 80 },
      { name: 'Cheddar Cheese Dip', priceDelta: 140 },
    ],
    relatedIds: ['loaded-fries', 'special-sindhi-masala-fries', 'zinger-burger'],
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'Fries & Snacks',
    shortDescription: 'Cast-iron skillet fries piled with spiced chicken, molten cheese, jalapeños, and ranch.',
    fullDescription:
      'Crisp golden fries baked in a hot skillet beneath pulled tikka chicken, rich aged cheddar sauce, mozzarella, diced red onions, jalapeños, and cooling herb ranch.',
    price: 890,
    rating: 4.9,
    reviewCount: 352,
    prepTime: '14 min',
    image: MENU_IMAGES.friesSnacks,
    imagePosition: '50% 44%',
    portions: [
      { label: 'Regular Skillet', priceDelta: 0 },
      { label: 'Grand Party Skillet', priceDelta: 520 },
    ],
    customizations: [
      { name: 'Extra Spiced Chicken', priceDelta: 220 },
      { name: 'Extra Molten Cheddar', priceDelta: 180 },
    ],
    relatedIds: ['chicken-cheese-fries', 'special-sindhi-masala-fries', 'chicken-wings'],
  },
  {
    id: 'chicken-cheese-fries',
    name: 'Chicken Cheese Fries',
    category: 'Fries & Snacks',
    shortDescription: 'Seasoned fries topped with tender grilled chicken cubes and warm velvety cheese sauce.',
    fullDescription:
      'Generous golden fries layered with char-grilled diced chicken breast, warm cheddar-parmesan fondue, cracked black pepper, and fresh parsley.',
    price: 850,
    rating: 4.8,
    reviewCount: 245,
    prepTime: '14 min',
    image: MENU_IMAGES.friesSnacks,
    imagePosition: '52% 48%',
    portions: [
      { label: 'Regular Bowl', priceDelta: 0 },
      { label: 'Large Bowl', priceDelta: 450 },
    ],
    customizations: [
      { name: 'Smoky Chipotle Drizzle', priceDelta: 90 },
      { name: 'Extra Mozzarella Gratin', priceDelta: 160 },
    ],
    relatedIds: ['loaded-fries', 'chicken-cheese-burger', 'mac-and-cheese'],
  },
  {
    id: 'special-sindhi-masala-fries',
    name: 'Special Sindhi Masala Fries',
    category: 'Fries & Snacks',
    shortDescription: 'Crisp fries tossed in house-roasted Sindhi spice blend, fresh cilantro, lime, and mint chutney.',
    fullDescription:
      'A bold house specialty: hot double-fried potatoes dusted in roasted cumin, chaat masala, crushed chili flakes, and black salt, finished with fresh lime juice and green mint chutney.',
    price: 620,
    rating: 4.9,
    reviewCount: 294,
    prepTime: '12 min',
    image: MENU_IMAGES.friesSnacks,
    imagePosition: '48% 42%',
    dietaryNote: 'House Special',
    portions: [
      { label: 'Regular Skillet', priceDelta: 0 },
      { label: 'Large Skillet', priceDelta: 280 },
    ],
    customizations: [
      { name: 'Extra Mint & Imli Chutney', priceDelta: 70 },
      { name: 'Add Tikka Chicken Topping', priceDelta: 240 },
    ],
    relatedIds: ['sindhi-style-chicken-roll', 'sindhi-chicken-biryani', 'samosa'],
  },
  {
    id: 'samosa',
    name: 'Samosa',
    category: 'Fries & Snacks',
    shortDescription: 'Flaky golden hand-folded pastry filled with spiced potatoes, green peas, and mint chutney.',
    fullDescription:
      'Crisp artisanal pastry triangles stuffed with cumin-tempered potatoes, roasted coriander seeds, sweet green peas, and fresh herbs, served warm with tamarind and mint chutneys.',
    price: 320,
    rating: 4.8,
    reviewCount: 210,
    prepTime: '10 min',
    image: MENU_IMAGES.friesSnacks,
    imagePosition: '18% 78%',
    dietaryNote: 'Vegetarian',
    portions: [
      { label: '2 Pieces + Chutneys', priceDelta: 0 },
      { label: '4 Pieces Box', priceDelta: 280 },
      { label: '6 Pieces Platter', priceDelta: 520 },
    ],
    customizations: [
      { name: 'Switch to Spiced Chicken Filling', priceDelta: 120 },
      { name: 'Extra Mint Chutney', priceDelta: 50 },
    ],
    relatedIds: ['chicken-pakora', 'special-sindhi-masala-fries', 'chicken-paratha-roll'],
  },
  {
    id: 'chicken-pakora',
    name: 'Chicken Pakora',
    category: 'Fries & Snacks',
    shortDescription: 'Crisp gram-flour battered boneless chicken bites spiced with crushed coriander and ajwain.',
    fullDescription:
      'Tender boneless chicken morsels marinated in ginger, garlic, and roasted whole spices, dipped in light spiced besan batter and fried golden. Served with fresh lime and mint chutney.',
    price: 690,
    rating: 4.8,
    reviewCount: 196,
    prepTime: '14 min',
    image: MENU_IMAGES.friesSnacks,
    imagePosition: '82% 72%',
    portions: [
      { label: '250g Portion', priceDelta: 0 },
      { label: '500g Family Plate', priceDelta: 580 },
    ],
    customizations: [
      { name: 'Extra Chaat Masala & Lime', priceDelta: 0 },
      { name: 'Garlic Yogurt Raita', priceDelta: 90 },
    ],
    relatedIds: ['samosa', 'special-sindhi-masala-fries', 'chicken-broast'],
  },

  // ==========================================
  // 7. PASTA & CHINESE (5)
  // ==========================================
  {
    id: 'chicken-pasta',
    name: 'Chicken Pasta',
    category: 'Pasta & Chinese',
    shortDescription: 'Penne & ribbon pasta tossed with herb-seared chicken, sun-dried tomato blush sauce, and basil.',
    fullDescription:
      'Al-dente pasta folded into a rich roasted garlic and herb tomato-cream emulsion with tender grilled chicken strips, parmesan shavings, and cracked black pepper.',
    price: 1180,
    rating: 4.8,
    reviewCount: 214,
    prepTime: '18 min',
    image: MENU_IMAGES.pasta,
    imagePosition: '46% 50%',
    portions: [
      { label: 'Classic Bowl', priceDelta: 0 },
      { label: 'Sharing Platter', priceDelta: 750 },
    ],
    customizations: [
      { name: 'Extra Grilled Chicken', priceDelta: 260 },
      { name: 'Baked Mozzarella Top', priceDelta: 220 },
      { name: '2 Garlic Bread Slices', priceDelta: 180 },
    ],
    relatedIds: ['alfredo-pasta', 'mac-and-cheese', 'chicken-pizza'],
  },
  {
    id: 'alfredo-pasta',
    name: 'Alfredo Pasta',
    category: 'Pasta & Chinese',
    shortDescription: 'Silky fettuccine coated in aged Parmigiano-cream sauce with char-grilled chicken and mushrooms.',
    fullDescription:
      'Fettuccine ribbons enveloped in velvety slow-reduced cream, roasted garlic, and aged Parmigiano Reggiano, crowned with sliced herb-grilled chicken and sautéed button mushrooms.',
    price: 1350,
    rating: 4.9,
    reviewCount: 318,
    prepTime: '18 min',
    image: MENU_IMAGES.pasta,
    imagePosition: '36% 48%',
    portions: [
      { label: 'Classic Bowl', priceDelta: 0 },
      { label: 'Extra Chicken & Mushroom', priceDelta: 320 },
    ],
    customizations: [
      { name: 'Extra Aged Parmigiano', priceDelta: 180 },
      { name: 'Garlic Herb Bread', priceDelta: 180 },
    ],
    relatedIds: ['chicken-pasta', 'mac-and-cheese', 'malai-boti-pizza'],
  },
  {
    id: 'mac-and-cheese',
    name: 'Mac and Cheese',
    category: 'Pasta & Chinese',
    shortDescription: 'Oven-baked elbow macaroni in three-cheese cheddar-parmesan sauce with toasted herb crust.',
    fullDescription:
      'Comfort elevated: tender macaroni folded into a rich sharp cheddar, mozzarella, and parmesan béchamel, finished under the salamander for a bubbling golden crust.',
    price: 1090,
    rating: 4.8,
    reviewCount: 192,
    prepTime: '16 min',
    image: MENU_IMAGES.pasta,
    imagePosition: '30% 54%',
    dietaryNote: 'Vegetarian',
    portions: [
      { label: 'Classic Skillet', priceDelta: 0 },
      { label: 'With Crispy Chicken Tenders', priceDelta: 350 },
    ],
    customizations: [
      { name: 'Jalapeño & Chili Flake Kick', priceDelta: 80 },
      { name: 'Extra Cheddar Gratin', priceDelta: 180 },
    ],
    relatedIds: ['alfredo-pasta', 'chicken-cheese-fries', 'chicken-nuggets'],
  },
  {
    id: 'chicken-chow-mein',
    name: 'Chicken Chow Mein',
    category: 'Pasta & Chinese',
    shortDescription: 'High-flame wok-tossed egg noodles with tender chicken, julienne vegetables, and soy-sesame glaze.',
    fullDescription:
      'Authentic wok-hei perfection: springy egg noodles seared over roaring flame with velveted chicken strips, crisp carrots, cabbage, bell peppers, spring onions, and toasted sesame oil.',
    price: 1150,
    rating: 4.9,
    reviewCount: 287,
    prepTime: '16 min',
    image: MENU_IMAGES.chinese,
    imagePosition: '32% 58%',
    portions: [
      { label: 'Single Bowl', priceDelta: 0 },
      { label: 'Family Wok Platter', priceDelta: 780 },
    ],
    customizations: [
      { name: 'Chili Garlic Oil Side', priceDelta: 90 },
      { name: 'Extra Chicken Strips', priceDelta: 240 },
    ],
    relatedIds: ['chicken-manchurian', 'chicken-wings', 'chicken-pasta'],
  },
  {
    id: 'chicken-manchurian',
    name: 'Chicken Manchurian',
    category: 'Pasta & Chinese',
    shortDescription: 'Crispy golden chicken glazed in glossy ginger-garlic chili tomato sauce with egg fried rice.',
    fullDescription:
      'Tender battered chicken morsels simmered in a savory-tangy ginger, garlic, and red-chili reduction, finished with fresh scallions and paired with fragrant egg fried rice.',
    price: 1290,
    rating: 4.9,
    reviewCount: 304,
    prepTime: '18 min',
    image: MENU_IMAGES.chinese,
    imagePosition: '74% 48%',
    portions: [
      { label: 'With Egg Fried Rice', priceDelta: 0 },
      { label: 'Gravy Bowl Only (Sharing)', priceDelta: 250 },
    ],
    customizations: [
      { name: 'Extra Spicy Chili Garlic Style', priceDelta: 0 },
      { name: 'Pair with Half Chow Mein', priceDelta: 480 },
    ],
    relatedIds: ['chicken-chow-mein', 'chicken-wings', 'spicy-chicken-tikka'],
  },

  // ==========================================
  // 8. BBQ & SPECIALS (3)
  // ==========================================
  {
    id: 'sindhi-chicken-biryani',
    name: 'Sindhi Chicken Biryani',
    category: 'BBQ & Specials',
    shortDescription: 'Aromatic long-grain saffron basmati layered with spiced chicken, aloo, plums, and mint.',
    fullDescription:
      'Slow-steamed dum biryani crafted in the true Sindhi tradition: saffron-infused aged basmati rice layered over tender bone-in chicken, spiced potatoes, dried aloo bukhara, fried onions, and fresh mint. Served with cooling raita.',
    price: 1250,
    rating: 5.0,
    reviewCount: 486,
    prepTime: '22 min',
    image: MENU_IMAGES.biryaniTikka,
    imagePosition: '68% 58%',
    chefSignature: true,
    portions: [
      { label: 'Single Handi + Raita', priceDelta: 0 },
      { label: 'Double Sharing Handi', priceDelta: 980 },
    ],
    customizations: [
      { name: 'Extra Chicken Piece', priceDelta: 280 },
      { name: 'Extra Mint Raita & Salad', priceDelta: 100 },
      { name: 'Extra Boiled Egg', priceDelta: 90 },
    ],
    relatedIds: ['spicy-chicken-tikka', 'sindhi-style-chicken-roll', 'special-sindhi-masala-fries'],
  },
  {
    id: 'spicy-chicken-tikka',
    name: 'Spicy Chicken Tikka',
    category: 'BBQ & Specials',
    shortDescription: 'Charcoal-grilled leg or chest quarter marinated in fiery red chili, yogurt, and lemon.',
    fullDescription:
      'Deeply scored chicken quarter marinated 24 hours in roasted cumin, Kashmiri red chili, ginger-garlic, and lemon juice, grilled over glowing charcoal embers and brushed with herb butter.',
    price: 780,
    rating: 4.9,
    reviewCount: 332,
    prepTime: '20 min',
    image: MENU_IMAGES.biryaniTikka,
    imagePosition: '24% 62%',
    portions: [
      { label: 'Leg Quarter + Chutney', priceDelta: 0 },
      { label: 'Chest Quarter + Chutney', priceDelta: 60 },
      { label: 'Full Chicken (4 Quarters)', priceDelta: 2100 },
    ],
    customizations: [
      { name: 'Garlic Naan', priceDelta: 140 },
      { name: 'Flaky Paratha', priceDelta: 130 },
      { name: 'Extra Green Mint Raita', priceDelta: 90 },
    ],
    relatedIds: ['sindhi-chicken-biryani', 'chicken-tikka-roll', 'tikka-pizza'],
  },
  {
    id: 'fish-and-chips',
    name: 'Fish and Chips',
    category: 'BBQ & Specials',
    shortDescription: 'Crispy golden-battered white fish fillet served with thick-cut fries, tartar sauce, and lemon.',
    fullDescription:
      'Flaky fresh white fish fillets dipped in an airy herb-infused golden batter, fried crisp and served beside thick-cut seasoned fries, house caper tartar sauce, and charred lemon.',
    price: 1490,
    rating: 4.8,
    reviewCount: 195,
    prepTime: '18 min',
    image: MENU_IMAGES.broastFried,
    imagePosition: '26% 62%',
    dietaryNote: 'Seafood Special',
    portions: [
      { label: 'Single Fillet + Fries', priceDelta: 0 },
      { label: 'Double Fillet Feast', priceDelta: 750 },
    ],
    customizations: [
      { name: 'Extra Caper Tartar Sauce', priceDelta: 90 },
      { name: 'Spicy Cajun Dusting', priceDelta: 60 },
    ],
    relatedIds: ['french-fries', 'chicken-broast', 'club-sandwich'],
  },
];
