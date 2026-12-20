import { useCallback, useEffect, useState } from 'react';
import { GALLERY_PHOTOS, MenuItem, formatRs } from './velvet/data';
import { VelvetNavbar } from './velvet/VelvetNavbar';
import { HeroSection } from './velvet/HeroSection';
import { MenuSection } from './velvet/MenuSection';
import { AtmosphereSection } from './velvet/AtmosphereSection';
import { VisitSection } from './velvet/VisitSection';
import { Footer } from './velvet/Footer';
import { GalleryLightbox, LightboxSlide } from './velvet/GalleryLightbox';
import { OrderTray } from './velvet/OrderTray';
import { OrderPage } from './velvet/OrderPage';

const CART_STORAGE_KEY = 'velvet_cafe_order_cart_v1';

function readInitialCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
        clean[k] = Math.floor(v);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function App() {
  const [cart, setCart] = useState<Record<string, number>>(() => readInitialCart());
  const [isOrderPage, setIsOrderPage] = useState<boolean>(
    () => window.location.hash === '#order'
  );
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Persist cart in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Listen for hash route changes (#order vs landing sections)
  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash;
      const onOrder = hash === '#order';
      setIsOrderPage(onOrder);
      if (onOrder) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (hash && hash !== '#' && hash !== '#top') {
        const targetId = hash.replace(/^#/, '');
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        });
      }
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const openOrderPage = useCallback(() => {
    if (window.location.hash !== '#order') {
      window.location.hash = '#order';
    } else {
      setIsOrderPage(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateToSection = useCallback((hash: string) => {
    const targetId = hash.replace(/^#/, '');
    const scrollToTarget = () => {
      if (!targetId || targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    };

    if (window.location.hash === '#order') {
      window.location.hash = hash;
      setIsOrderPage(false);
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollToTarget, 60);
      });
    } else {
      if (window.location.hash !== hash) {
        window.history.replaceState(null, '', hash);
      }
      scrollToTarget();
    }
  }, []);

  const handleAdd = useCallback((item: MenuItem) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  }, []);

  const handleRemove = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const nextQty = (prev[item.id] ?? 0) - 1;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[item.id];
        return rest;
      }
      return { ...prev, [item.id]: nextQty };
    });
  }, []);

  const handleDeleteItem = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const rest = { ...prev };
      delete rest[item.id];
      return rest;
    });
  }, []);

  const handleOrderNowFromCard = useCallback(
    (item: MenuItem) => {
      setCart((prev) => ({
        ...prev,
        [item.id]: (prev[item.id] ?? 0) > 0 ? prev[item.id] : 1,
      }));
      openOrderPage();
    },
    [openOrderPage]
  );

  const handleClearCart = useCallback(() => {
    setCart({});
  }, []);

  const handleInspectMenuPhoto = useCallback((item: MenuItem) => {
    setLightboxSlides([
      {
        src: item.image,
        alt: item.imageAlt,
        title: `${item.name} — ${formatRs(item.price)}`,
        caption: item.note,
      },
    ]);
    setLightboxIndex(0);
  }, []);

  const handleOpenGallery = useCallback((index: number) => {
    setLightboxSlides(
      GALLERY_PHOTOS.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        title: photo.title,
        caption: photo.caption,
      }))
    );
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const cartCount = Object.keys(cart).reduce(
    (sum, id) => sum + (cart[id] ?? 0),
    0
  );
  const hasOrderItems = cartCount > 0;

  return (
    <div className="min-h-screen bg-[#0F0D0E] text-[#E8DCC8]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <VelvetNavbar
        cartCount={cartCount}
        isOrderPage={isOrderPage}
        onNavigateSection={navigateToSection}
        onOpenOrder={openOrderPage}
      />

      {isOrderPage ? (
        <main>
          <OrderPage
            cart={cart}
            onAdd={handleAdd}
            onRemove={handleRemove}
            onDeleteItem={handleDeleteItem}
            onClear={handleClearCart}
            onBackToMenu={() => navigateToSection('#menu')}
          />
        </main>
      ) : (
        <main className={hasOrderItems ? 'pb-24' : ''}>
          <HeroSection onOpenOrder={openOrderPage} />
          <MenuSection
            cart={cart}
            onOrderNow={handleOrderNowFromCard}
            onInspectPhoto={handleInspectMenuPhoto}
          />
          <AtmosphereSection onOpenGallery={handleOpenGallery} />
          <VisitSection />
        </main>
      )}

      <Footer />

      {!isOrderPage && (
        <OrderTray cart={cart} onOpenOrder={openOrderPage} />
      )}

      <GalleryLightbox
        slides={lightboxSlides}
        index={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

export default App;
