import { useState } from 'react';
import { Expand, ShoppingBag } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  formatRs,
} from './data';
import { OrnamentDivider } from './OrnamentDivider';

interface MenuSectionProps {
  cart: Record<string, number>;
  onOrderNow: (item: MenuItem) => void;
  onInspectPhoto: (item: MenuItem) => void;
}

export function MenuSection({
  cart,
  onOrderNow,
  onInspectPhoto,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const visibleItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const countFor = (cat: MenuCategory) =>
    cat === 'All'
      ? MENU_ITEMS.length
      : MENU_ITEMS.filter((item) => item.category === cat).length;

  return (
    <section
      id="menu"
      className="relative bg-[#0F0D0E] velvet-texture py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37] mb-3">
            Crafted Fresh to Order
          </p>
          <h2
            className="font-display font-bold text-[#FFF4E0] leading-tight"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', textWrap: 'balance' }}
          >
            Our Featured Menu
          </h2>
          <div className="my-5">
            <OrnamentDivider />
          </div>
          <p className="text-base sm:text-lg text-[#B8A992] leading-relaxed">
            Every signature shake and coated donut shown in our attached menu
            cards — listed with exact prices in Pakistani Rupees.
          </p>
        </div>

        {/* Category Filter Tabs (Functional Interactive Buttons) */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="mt-10 flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-1"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-5 sm:px-6 py-3 rounded-xl text-sm sm:text-base font-semibold transition-all whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                  active
                    ? 'burgundy-btn text-[#FFF4E0] border border-[#D4AF37]/60 shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    : 'bg-[#1A1416] text-[#E8DCC8] border border-[rgba(212,175,55,0.18)] hover:border-[rgba(212,175,55,0.45)] hover:text-[#FFF4E0]'
                }`}
              >
                {category}
                <span
                  className={`ml-2 text-xs tabular-nums ${
                    active ? 'text-[#F2D06B]' : 'text-[#B8A992]'
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleItems.map((item) => {
            const qty = cart[item.id] ?? 0;

            return (
              <article
                key={item.id}
                className="velvet-card rounded-2xl overflow-hidden flex flex-col group"
              >
                {/* Exact Attached Photo Frame */}
                <button
                  type="button"
                  onClick={() => onInspectPhoto(item)}
                  aria-label={`View full photo of ${item.name}`}
                  className="relative aspect-square w-full overflow-hidden bg-[#1A1416] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F2D06B]"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
                      item.imageClassName ?? 'object-center'
                    }`}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#221A1D]/90 via-[#221A1D]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0F0D0E]/75 border border-[rgba(212,175,55,0.3)] text-[#F2D06B] opacity-85 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>

                {/* Card Copy & Action */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium tracking-[0.04em] text-[#B8A992] mb-1.5">
                    {item.category}
                    {qty > 0 && (
                      <>
                        <span className="mx-1.5 text-[#D4AF37]/50" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#F2D06B] tabular-nums">
                          {qty} in order
                        </span>
                      </>
                    )}
                  </p>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-[#FFF4E0] leading-snug">
                      {item.name}
                    </h3>
                    <span className="font-display text-xl sm:text-2xl font-bold gold-text tabular-nums whitespace-nowrap shrink-0">
                      {formatRs(item.price)}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm sm:text-base text-[#E8DCC8]/85 leading-relaxed flex-1">
                    {item.note}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[rgba(212,175,55,0.14)]">
                    <button
                      type="button"
                      onClick={() => onOrderNow(item)}
                      className="w-full burgundy-btn inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-base font-semibold text-[#FFF4E0] border border-[rgba(212,175,55,0.38)] min-h-[48px] cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#F2D06B]" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
