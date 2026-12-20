import { BUSINESS, buildWhatsAppUrl } from './data';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${BUSINESS.name}, I would like to connect with you.`
  );

  return (
    <footer className="bg-[#0F0D0E] border-t border-[rgba(212,175,55,0.18)] px-4 sm:px-6 lg:px-8 pt-14 pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[rgba(212,175,55,0.12)]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl sm:text-3xl font-bold gold-cream-text inline-block"
            >
              Velvet Cafe &amp; Grill
            </a>
            <p className="mt-3 text-sm sm:text-base text-[#B8A992] leading-relaxed max-w-sm">
              {BUSINESS.address}
            </p>
            <p className="mt-2 text-sm text-[#E8DCC8]">{BUSINESS.hoursFull}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#FFF4E0] mb-3">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8A992]">
              <li>
                <a href="#menu" className="hover:text-[#F2D06B] transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#atmosphere" className="hover:text-[#F2D06B] transition-colors">
                  Atmosphere
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F2D06B] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#F2D06B] transition-colors">
                  Visit Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#FFF4E0] mb-3">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E8DCC8]">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#F2D06B] transition-colors tabular-nums"
                >
                  Phone: {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  WhatsApp: {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2D06B] transition-colors"
                >
                  Get Directions on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B8A992]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}, Hasilpur. All
            rights reserved.
          </p>
          <p>
            Maps powered by Google Maps &middot;{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#F2D06B] transition-colors"
            >
              Google Maps End User Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
