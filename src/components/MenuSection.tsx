import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Check, Eye, Search, ShoppingBag, Star, X } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { MenuCategory, MenuItem } from '../types/restaurant';
import { formatPKR } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

interface MenuSectionProps {
  onSelectProduct: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  recentlyAddedId: string | null;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectProduct,
  onQuickAdd,
  recentlyAddedId,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section
      id="menu"
      className="py-24 sm:py-32 bg-[#0B0B0E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-3">
              Culinary Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F4EFE6]">
              Explore Our Menu
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A19B91] max-w-md leading-relaxed">
            Prepared fresh to order across eight distinct kitchens. Select any dish for portion
            sizing, bespoke customizations, and immediate delivery or pickup.
          </p>
        </div>

        {/* Filter, Search & Sort Controls */}
        <div className="space-y-5 mb-12">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-medium tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#08080A] font-semibold shadow-[0_4px_20px_rgba(212,175,55,0.22)]'
                      : 'bg-[#121216] text-[#B7B0A4] border border-white/10 hover:border-[#D4AF37]/50 hover:text-[#F4EFE6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#A19B91] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Zinger, Biryani, Shawarma, Pizza, Alfredo..."
                aria-label="Search menu items"
                className="w-full pl-11 pr-10 py-3 rounded-lg bg-[#121216] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F4EFE6] placeholder:text-[#78716C] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A19B91] hover:text-[#F4EFE6] p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="text-xs text-[#A19B91] tabular-nums whitespace-nowrap">
                {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              </span>

              <div className="relative flex items-center">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#D4AF37] absolute left-3.5 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort menu dishes"
                  className="pl-9 pr-8 py-3 rounded-lg bg-[#121216] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-xs font-medium text-[#F4EFE6] appearance-none cursor-pointer"
                >
                  <option value="featured">Sort: Chef Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Rating: Top Reviewed</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#121216] py-16 px-6 text-center">
            <p className="font-serif text-2xl text-[#F4EFE6]">No matching dishes found</p>
            <p className="mt-2 text-sm text-[#A19B91]">
              Try adjusting your search keyword or switch back to all menu categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-2.5 rounded-lg bg-[#D4AF37] text-[#08080A] text-xs font-semibold uppercase tracking-wider hover:bg-[#E6C86E] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item, idx) => {
              const isJustAdded = recentlyAddedId === item.id;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[#121216] overflow-hidden hover:border-[#D4AF37]/45 transition-all duration-300 hover:-translate-y-0.5"
                >
                  {/* Image Container */}
                  <div
                    onClick={() => onSelectProduct(item)}
                    className="relative aspect-[4/3] overflow-hidden bg-[#0E0E11] cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      fallbackTitle={item.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121216]/85 via-transparent to-transparent" />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(item);
                      }}
                      aria-label={`Quick view ${item.name}`}
                      className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#F4EFE6] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-200"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Unboxed Metadata Row */}
                      <div className="flex items-center gap-2 text-xs text-[#A19B91] mb-2.5">
                        <span className="text-[#D4AF37] font-medium uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#F4EFE6] tabular-nums">
                          <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                          {item.rating.toFixed(1)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.prepTime}</span>
                      </div>

                      <h3
                        onClick={() => onSelectProduct(item)}
                        className="font-serif text-2xl font-semibold text-[#F4EFE6] group-hover:text-[#D4AF37] transition-colors cursor-pointer leading-snug"
                      >
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#A19B91] leading-relaxed line-clamp-2">
                        {item.shortDescription}
                      </p>
                    </div>

                    {/* Price & Add Action */}
                    <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between gap-4">
                      <span className="font-serif text-xl font-semibold text-[#F4EFE6] tabular-nums whitespace-nowrap">
                        {formatPKR(item.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
                          isJustAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
