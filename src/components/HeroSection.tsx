import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { Locale } from '../types/library';
import type { LibraryPlaceDetails } from '../hooks/useLibraryPlace';
import { GOOGLE_MAPS_URL, UI_COPY } from '../data/translations';
import { InteractiveLiteraryTree } from './TreeArt';

interface HeroSectionProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  place: LibraryPlaceDetails | null;
}

export function HeroSection({
  locale,
  onToggleLocale,
  place,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#0E241C] text-[#FAF6EC] pt-5 pb-14 sm:pb-18 overflow-hidden"
    >
      {/* Subtle radial atmospheric canopy light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-[-10%] w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(38,98,70,0.42)_0%,rgba(14,36,28,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Operational Utility Strip + Bilingual Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 border-b border-[#C69C4E]/25">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#DED6C6]">
            <span className="font-medium text-[#FAF6EC]">
              {place?.formattedAddress ?? UI_COPY.hero.ribbonLocation[locale]}
            </span>
            <span aria-hidden="true" className="text-[#C69C4E]">
              ·
            </span>
            <span>{UI_COPY.hero.ribbonHours[locale]}</span>
          </div>

          <div
            role="group"
            aria-label={locale === 'fr' ? 'Choix de la langue' : 'اختيار اللغة'}
            className="inline-flex items-center p-1 bg-[#16362A] rounded-lg border border-[#C69C4E]/30 shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLocale('fr')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                locale === 'fr'
                  ? 'bg-[#C69C4E] text-[#0E241C] shadow-xs'
                  : 'text-[#DED6C6] hover:text-[#FAF6EC]'
              }`}
            >
              Français
            </button>
            <button
              type="button"
              onClick={() => onToggleLocale('ar')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                locale === 'ar'
                  ? 'bg-[#C69C4E] text-[#0E241C] shadow-xs'
                  : 'text-[#DED6C6] hover:text-[#FAF6EC]'
              }`}
            >
              العربية
            </button>
          </div>
        </div>

        {/* Split Canopy Hero: Editorial Typography + Interactive Botanical Tree */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <motion.div
              key={locale}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <p className="text-xs sm:text-[13px] tracking-[0.08em] text-[#D7B674] font-medium">
                {UI_COPY.hero.kicker[locale]}
              </p>

              <h1 className="font-editorial text-[clamp(2.45rem,4.5vw,4.1rem)] leading-[1.06] font-semibold text-[#FAF6EC] text-balance max-w-2xl">
                {UI_COPY.hero.headline[locale]}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.75] text-[#DED6C6] max-w-[54ch]">
                {UI_COPY.hero.subheadline[locale]}
              </p>
            </motion.div>

            <div className="pt-8 lg:pt-10 flex flex-wrap items-center gap-5">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-medium text-[#0E241C] bg-[#C69C4E] rounded-lg hover:bg-[#D7B064] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6EC]"
              >
                <span>{UI_COPY.hero.primaryCta[locale]}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={place?.googleMapsURI ?? GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-sm font-medium text-[#FAF6EC] hover:text-[#D7B674] transition-colors duration-150 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#C69C4E]/60 hover:decoration-[#D7B674]"
              >
                <MapPin className="w-4 h-4 text-[#C69C4E] shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.secondaryCta[locale]}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Living Tree of Sayings */}
          <div className="lg:col-span-5">
            <InteractiveLiteraryTree locale={locale} />
          </div>
        </div>

        {/* 4-Column Operational Highlights Strip */}
        <div className="mt-12 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-7 border-t border-[#C69C4E]/25">
          {UI_COPY.hero.highlights.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-1 pe-4">
              <span className="font-editorial text-2xl sm:text-[1.75rem] font-semibold text-[#D7B674] tabular-nums">
                {item.value[locale]}
              </span>
              <span className="text-xs sm:text-[13px] text-[#DED6C6]">
                {item.label[locale]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
