import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from './data';
import { OrnamentDivider } from './OrnamentDivider';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export function VisitSection() {
  const whatsappHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS.name}, could you confirm seating availability?`
  );

  // Google Maps Embed API (place mode) with required aistudio usage attribution ID
  const embedSrc = MAPS_API_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        MAPS_API_KEY
      )}&q=${encodeURIComponent(
        BUSINESS.mapsQuery
      )}&zoom=15&region=PK&language=en&solution_id=gmp_mcp_codeassist_v1_aistudio`
    : null;

  return (
    <section
      id="visit"
      className="relative bg-[#1A1416] velvet-texture-alt py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[rgba(212,175,55,0.16)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37] mb-3">
            Find Us in Hasilpur
          </p>
          <h2
            className="font-display font-bold text-[#FFF4E0] leading-tight"
            style={{
              fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)',
              textWrap: 'balance',
            }}
          >
            Visit Velvet Cafe &amp; Grill
          </h2>
          <div className="my-5">
            <OrnamentDivider />
          </div>
          <p className="text-base sm:text-lg text-[#B8A992]">
            Conveniently located on Chonawala Road, directly opposite the Grid
            Station.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Contact Card */}
          <div className="lg:col-span-5 velvet-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="mt-1 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#6B0F1A]/45 border border-[rgba(212,175,55,0.28)] text-[#F2D06B] shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FFF4E0]">
                    Address
                  </h3>
                  <p className="mt-1 text-base text-[#E8DCC8] leading-relaxed">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[rgba(212,175,55,0.14)]" aria-hidden="true" />

              <div className="flex items-start gap-4">
                <span className="mt-1 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#6B0F1A]/45 border border-[rgba(212,175,55,0.28)] text-[#F2D06B] shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FFF4E0]">
                    Hours
                  </h3>
                  <p className="mt-1 text-base font-semibold text-[#F2D06B]">
                    {BUSINESS.hoursShort}
                  </p>
                  <p className="text-sm text-[#B8A992]">
                    Open 7 days a week — dine-in &amp; takeaway
                  </p>
                </div>
              </div>

              <div className="h-px bg-[rgba(212,175,55,0.14)]" aria-hidden="true" />

              <div className="flex items-start gap-4">
                <span className="mt-1 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#6B0F1A]/45 border border-[rgba(212,175,55,0.28)] text-[#F2D06B] shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FFF4E0]">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 inline-block text-xl font-bold text-[#F2D06B] hover:text-[#FFF4E0] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Stack */}
            <div className="flex flex-col gap-3">
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="burgundy-btn w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-semibold text-[#FFF4E0] border border-[rgba(212,175,55,0.42)] min-h-[50px]"
              >
                <Navigation className="w-4 h-4 text-[#F2D06B]" />
                <span>Get Directions</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#FFF4E0] bg-[#0F0D0E] border border-[rgba(212,175,55,0.28)] hover:border-[#D4AF37] transition-colors min-h-[48px] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-colors min-h-[48px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps Frame */}
          <div className="lg:col-span-7 velvet-card rounded-2xl overflow-hidden flex flex-col min-h-[360px] md:min-h-[440px]">
            {embedSrc ? (
              <iframe
                title="Google Map showing Velvet Cafe & Grill on Chonawala Road, Hasilpur"
                src={embedSrc}
                width="600"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full flex-1 min-h-[340px] md:min-h-[420px] bg-[#221A1D]"
              />
            ) : (
              <div className="flex-1 min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-[#221A1D]">
                <MapPin className="w-10 h-10 text-[#D4AF37] mb-4" />
                <h3 className="font-display text-2xl font-bold text-[#FFF4E0]">
                  Velvet Cafe &amp; Grill
                </h3>
                <p className="mt-2 max-w-md text-base text-[#E8DCC8]">
                  {BUSINESS.address}
                </p>
                <a
                  href={BUSINESS.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 burgundy-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#FFF4E0] border border-[rgba(212,175,55,0.4)]"
                >
                  <Navigation className="w-4 h-4 text-[#F2D06B]" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            )}

            <div className="px-5 py-3.5 bg-[#0F0D0E]/90 border-t border-[rgba(212,175,55,0.16)] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#B8A992]">
              <span>Chonawala Road, opposite Grid Station, Hasilpur</span>
              <a
                href={BUSINESS.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F2D06B] hover:text-[#FFF4E0] underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                Open larger map
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
