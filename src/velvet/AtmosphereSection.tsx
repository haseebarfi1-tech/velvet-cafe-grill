import { Clock, Expand, MapPin, Phone } from 'lucide-react';
import { ASSETS, BUSINESS, GALLERY_PHOTOS, GalleryPhoto } from './data';
import { OrnamentDivider } from './OrnamentDivider';

interface AtmosphereSectionProps {
  onOpenGallery: (index: number) => void;
}

export function AtmosphereSection({ onOpenGallery }: AtmosphereSectionProps) {
  return (
    <>
      {/* Atmosphere / About Split Section */}
      <section
        id="atmosphere"
        className="relative bg-[#1A1416] velvet-texture-alt py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-b border-[rgba(212,175,55,0.14)]"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Brick Sign + Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37] mb-3">
                  Hasilpur&apos;s Late-Night Lounge
                </p>
                <h2
                  className="font-display font-bold text-[#FFF4E0] leading-tight"
                  style={{
                    fontSize: 'clamp(2.15rem, 4.2vw, 3.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  Warm Brick, Lush Greenery &amp; 24-Hour Hospitality
                </h2>
                <div className="my-6 flex justify-start">
                  <div className="gold-rule w-32" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-lg text-[#E8DCC8] leading-relaxed">
                  Step off Chonawala Road into a calm, glowing retreat opposite
                  the Grid Station. Whether you&apos;re stopping by for a thick
                  Lotus or Nutella shake after midnight, grabbing freshly glazed
                  donuts with friends, or unwinding by the indoor fountain, our
                  doors stay open day and night.
                </p>
              </div>

              {/* Clean Fact List separated by hairlines (no badge clutter) */}
              <dl className="divide-y divide-[rgba(212,175,55,0.16)] border-t border-b border-[rgba(212,175,55,0.16)]">
                <div className="py-4 flex items-center gap-4">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-0.5">
                    <dt className="text-sm text-[#B8A992]">Opening Hours</dt>
                    <dd className="text-base font-semibold text-[#FFF4E0]">
                      {BUSINESS.hoursFull}
                    </dd>
                  </div>
                </div>
                <div className="py-4 flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-0.5">
                    <dt className="text-sm text-[#B8A992]">Location</dt>
                    <dd className="text-base font-semibold text-[#FFF4E0]">
                      Opposite Grid Station, Hasilpur
                    </dd>
                  </div>
                </div>
                <div className="py-4 flex items-center gap-4">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-0.5">
                    <dt className="text-sm text-[#B8A992]">Call or WhatsApp</dt>
                    <dd>
                      <a
                        href={BUSINESS.phoneHref}
                        className="text-base font-semibold text-[#F2D06B] hover:text-[#FFF4E0] transition-colors tabular-nums"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Backlit Brick Sign Image */}
              <button
                type="button"
                onClick={() => onOpenGallery(0)}
                aria-label="Enlarge Velvet Cafe & Grill brick wall logo"
                className="relative overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.22)] velvet-card group cursor-pointer text-left"
              >
                <img
                  src={ASSETS.brickWallLogo}
                  alt="Warm backlit Velvet Cafe | Grill logo on exposed brick wall"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[21/9] object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            {/* Tall Interior Nature Feature Photo */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => onOpenGallery(1)}
                aria-label="Enlarge Velvet Cafe & Grill indoor seating photo"
                className="relative w-full h-full min-h-[380px] lg:min-h-full overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.22)] velvet-card group cursor-pointer block text-left"
              >
                <img
                  src={ASSETS.interiorNature}
                  alt="Velvet Cafe & Grill indoor seating surrounded by green plants, waterfall feature, and woven pendant lights"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0F0D0E]/92 via-[#0F0D0E]/55 to-transparent"
                >
                  <p className="font-display text-2xl font-bold text-[#FFF4E0]">
                    Surrounded by Nature
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-[#E8DCC8]">
                    Comfortable indoor lounge seating with warm pendant lighting
                    and greenery.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="relative bg-[#0F0D0E] velvet-texture py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37] mb-3">
              Inside Velvet
            </p>
            <h2
              className="font-display font-bold text-[#FFF4E0] leading-tight"
              style={{
                fontSize: 'clamp(2.15rem, 4.2vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Gallery
            </h2>
            <div className="my-5">
              <OrnamentDivider />
            </div>
            <p className="text-base sm:text-lg text-[#B8A992]">
              Real photos from our Chonawala Road cafe in Hasilpur. Tap any photo
              to view it full screen.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_PHOTOS.map((photo: GalleryPhoto, index: number) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenGallery(index)}
                className="velvet-card rounded-2xl overflow-hidden group text-left cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1416]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                  <span
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0F0D0E]/75 border border-[rgba(212,175,55,0.3)] text-[#F2D06B]"
                    aria-hidden="true"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-bold text-[#FFF4E0]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B8A992] leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
