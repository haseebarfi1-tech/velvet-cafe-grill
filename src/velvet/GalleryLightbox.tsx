import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

interface GalleryLightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  slides,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const isOpen = index !== null && slides.length > 0;
  const current = isOpen ? slides[index] : null;
  const canStep = slides.length > 1;

  useEffect(() => {
    if (!isOpen || index === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && canStep) {
        onNavigate((index + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' && canStep) {
        onNavigate((index - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, index, canStep, slides.length, onClose, onNavigate]);

  if (!isOpen || !current || index === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0D0E]/92 backdrop-blur-md p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#221A1D] border border-[rgba(212,175,55,0.35)] text-[#FFF4E0] hover:border-[#F2D06B] transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {canStep && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + slides.length) % slides.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#221A1D]/90 border border-[rgba(212,175,55,0.3)] text-[#FFF4E0] hover:border-[#F2D06B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % slides.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#221A1D]/90 border border-[rgba(212,175,55,0.3)] text-[#FFF4E0] hover:border-[#F2D06B] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <figure
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl w-full flex flex-col items-center gap-4"
      >
        <img
          src={current.src}
          alt={current.alt}
          referrerPolicy="no-referrer"
          className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-[rgba(212,175,55,0.28)] shadow-[0_24px_60px_rgba(0,0,0,0.75)] object-contain"
        />
        <figcaption className="text-center max-w-xl">
          <p className="font-display text-xl sm:text-2xl font-bold text-[#FFF4E0]">
            {current.title}
          </p>
          {current.caption && (
            <p className="mt-1 text-sm sm:text-base text-[#B8A992]">
              {current.caption}
            </p>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
