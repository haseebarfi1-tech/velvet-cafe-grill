import { ArrowDown, Phone, ShoppingBag } from 'lucide-react';
import { ASSETS, BUSINESS } from './data';
import { OrnamentDivider } from './OrnamentDivider';

interface HeroSectionProps {
  onOpenOrder: () => void;
}

export function HeroSection({ onOpenOrder }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#0F0D0E]"
    >
      {/* Attached Night Storefront Background */}
      <img
        src={ASSETS.heroExterior}
        alt="Velvet Cafe & Grill glowing storefront illuminated with fairy lights at night on Chonawala Road, Hasilpur"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        referrerPolicy="no-referrer"
      />

      {/* Rich Burgundy-to-Black Gradient Overlay (65-75% opacity for crisp WCAG contrast) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,13,14,0.72) 0%, rgba(107,15,26,0.58) 48%, rgba(15,13,14,0.92) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(15,13,14,0.25) 0%, rgba(15,13,14,0.72) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Bottom Hairline */}
      <div className="absolute bottom-0 inset-x-0 gold-rule" aria-hidden="true" />

      {/* Centered Editorial Focal Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 pt-28 pb-20 text-center">
        <p className="text-sm sm:text-base font-medium tracking-[0.06em] text-[#F2D06B] mb-5">
          Chonawala Road, Hasilpur
          <span className="mx-2.5 text-[#D4AF37]/60" aria-hidden="true">
            ·
          </span>
          {BUSINESS.hoursShort}
        </p>

        <h1
          className="font-display font-bold leading-[1.06] tracking-tight gold-cream-text mx-auto max-w-3xl"
          style={{
            fontSize: 'clamp(2.75rem, 7vw, 5.25rem)',
            textWrap: 'balance',
          }}
        >
          Velvet Cafe &amp; Grill
        </h1>

        <div className="my-6">
          <OrnamentDivider />
        </div>

        <p className="mx-auto max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-[#E8DCC8] font-normal">
          Handcrafted signature shakes, freshly coated donuts, and warm late-night
          hospitality opposite Grid Station — serving Hasilpur 24 hours a day,
          7 days a week.
        </p>

        {/* Primary CTA Row */}
        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto">
          <a
            href="#menu"
            className="burgundy-btn inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base sm:text-lg font-semibold text-[#FFF4E0] border border-[rgba(212,175,55,0.4)] min-h-[52px] whitespace-nowrap"
          >
            <span>Explore Menu</span>
            <ArrowDown className="w-4 h-4 text-[#F2D06B]" />
          </a>

          <button
            type="button"
            onClick={onOpenOrder}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base sm:text-lg font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-all gold-glow-hover min-h-[52px] whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Order Now</span>
          </button>
        </div>

        {/* Quiet Inline Contact Metadata */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base text-[#E8DCC8]/90">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#F2D06B] transition-colors font-medium tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <span className="text-[#D4AF37]/50" aria-hidden="true">
            ·
          </span>
          <span className="text-[#B8A992]">{BUSINESS.hoursFull}</span>
        </div>
      </div>
    </section>
  );
}
