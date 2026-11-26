import type { Locale } from '../types/library';
import { GOOGLE_MAPS_URL, UI_COPY } from '../data/translations';

interface FooterProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
}

export function Footer({ locale, onToggleLocale }: FooterProps) {
  return (
    <footer className="border-t border-[#C69C4E]/25 bg-[#0E241C] text-[#FAF6EC] py-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#C69C4E]/20">
          <div className="max-w-md space-y-2">
            <p className="font-editorial text-2xl font-semibold text-[#FAF6EC]">
              {UI_COPY.brand[locale]}
            </p>
            <p className="text-sm text-[#DED6C6] leading-relaxed">
              {UI_COPY.footer.tagline[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#DED6C6]">
            <a href="#catalogue" className="hover:text-[#D7B674] transition-colors whitespace-nowrap">
              {UI_COPY.nav.catalogue[locale]}
            </a>
            <a href="#rencontres" className="hover:text-[#D7B674] transition-colors whitespace-nowrap">
              {UI_COPY.nav.rencontres[locale]}
            </a>
            <a href="#librairie" className="hover:text-[#D7B674] transition-colors whitespace-nowrap">
              {UI_COPY.nav.librairie[locale]}
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D7B674] transition-colors whitespace-nowrap"
            >
              Google Maps
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#CFC7B7]">
          <p>{UI_COPY.footer.rights[locale]}</p>

          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLocale('fr')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                locale === 'fr' ? 'font-semibold text-[#D7B674]' : 'hover:text-[#FAF6EC]'
              }`}
            >
              Français
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onToggleLocale('ar')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                locale === 'ar' ? 'font-semibold text-[#D7B674]' : 'hover:text-[#FAF6EC]'
              }`}
            >
              العربية
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
