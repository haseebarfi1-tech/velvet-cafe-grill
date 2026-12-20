import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#atmosphere', label: 'Atmosphere' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit Us' },
] as const;

interface VelvetNavbarProps {
  cartCount: number;
  isOrderPage: boolean;
  onNavigateSection: (hash: string) => void;
  onOpenOrder: () => void;
}

export function VelvetNavbar({
  cartCount,
  isOrderPage,
  onNavigateSection,
  onOpenOrder,
}: VelvetNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (hash: string) => {
    setMobileOpen(false);
    onNavigateSection(hash);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen || isOrderPage
          ? 'bg-[#0F0D0E]/95 backdrop-blur-md border-b border-[rgba(212,175,55,0.2)]'
          : 'bg-gradient-to-b from-[#0F0D0E]/85 to-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#top');
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#FFF4E0] hover:text-[#F2D06B] transition-colors whitespace-nowrap shrink-0"
        >
          Velvet Cafe &amp; Grill
        </a>

        {/* Zone 2: 4 concise single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E8DCC8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative py-1 hover:text-[#F2D06B] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenOrder();
            }}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all gold-glow-hover whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer ${
              isOrderPage
                ? 'burgundy-btn text-[#FFF4E0] border border-[#D4AF37]/60'
                : 'text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>
              Order Now{cartCount > 0 ? ` (${cartCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[rgba(212,175,55,0.28)] bg-[#1A1416]/80 text-[#FFF4E0] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[rgba(212,175,55,0.18)] bg-[#0F0D0E]/98 px-4 pb-6 pt-3">
          <nav
            className="flex flex-col divide-y divide-[rgba(212,175,55,0.12)]"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3.5 text-lg font-display font-semibold text-[#FFF4E0] hover:text-[#F2D06B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenOrder();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg text-base font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-colors min-h-[48px] cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>
              Order Now{cartCount > 0 ? ` (${cartCount})` : ''}
            </span>
          </button>
        </div>
      )}
    </header>
  );
}
