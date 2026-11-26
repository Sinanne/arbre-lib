import { useState } from 'react';
import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Locale } from '../types/library';
import type { LibraryPlaceDetails } from '../hooks/useLibraryPlace';
import { GOOGLE_MAPS_URL, UI_COPY } from '../data/translations';

interface RealPhotosGalleryProps {
  locale: Locale;
  place: LibraryPlaceDetails | null;
  loading: boolean;
}

const ARCHIVAL_FALLBACKS = [
  {
    url: '/src/assets/images/hero_bookstore_interior_1795710087809.jpg',
    attributionName: "Librairie L'Arbre à Dires",
  },
  {
    url: '/src/assets/images/bookstore_salon_events_1795710089002.jpg',
    attributionName: "Librairie L'Arbre à Dires",
  },
];

export function RealPhotosGallery({
  locale,
  place,
  loading,
}: RealPhotosGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState(1);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const livePhotos = (place?.photos ?? []).filter((p) => !failedUrls[p.url]);
  const photosToShow = livePhotos.length > 0 ? livePhotos : ARCHIVAL_FALLBACKS;
  const isLiveGooglePhotos = livePhotos.length > 0;

  const openPhoto = (idx: number) => {
    setSlideDirection(1);
    setLightboxIdx(idx);
  };

  const navigatePhoto = (step: number) => {
    if (lightboxIdx === null) return;
    setSlideDirection(step);
    setLightboxIdx((lightboxIdx + step + photosToShow.length) % photosToShow.length);
  };

  const dirMultiplier = locale === 'ar' ? -1 : 1;

  return (
    <section className="py-12 sm:py-16 bg-[#EFE9DC] border-b border-[#DFD7C5]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium text-[#8C6D3F]">
              {UI_COPY.gallery.eyebrow[locale]}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191815] text-balance">
              {UI_COPY.gallery.title[locale]}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#4A463E]">
            {place?.rating && (
              <div className="inline-flex items-center gap-1.5 font-medium text-[#191815] tabular-nums">
                <Star className="w-4 h-4 fill-[#C69C4E] text-[#C69C4E]" aria-hidden="true" />
                <span>{place.rating.toFixed(1)}</span>
                {place.userRatingCount && (
                  <span className="text-[#5A554C] font-normal">
                    ({place.userRatingCount} {UI_COPY.gallery.reviewsSuffix[locale]})
                  </span>
                )}
              </div>
            )}

            <a
              href={place?.googleMapsURI ?? GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#143D2D] hover:text-[#0E241C] underline underline-offset-4 decoration-[#C69C4E] whitespace-nowrap"
            >
              <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.gallery.viewAllMaps[locale]}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {loading && livePhotos.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="aspect-[4/3] rounded-xl bg-[#E3DCCB] animate-pulse border border-[#D4CCB8]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {photosToShow.slice(0, 8).map((photo, idx) => (
              <motion.button
                key={photo.url}
                type="button"
                onClick={() => openPhoto(idx)}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative overflow-hidden rounded-xl border border-[#D5CCB9] hover:border-[#C69C4E]/70 bg-[#E5DEC9] text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#143D2D] transition-colors ${
                  idx === 0 && photosToShow.length >= 3
                    ? 'sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[340px]'
                    : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.url}
                  alt={`${place?.displayName ?? UI_COPY.brand[locale]} — ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedUrls((prev) => ({ ...prev, [photo.url]: true }))
                  }
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />
                {photo.attributionName && (
                  <span className="absolute bottom-2.5 inset-x-3 text-[11px] text-[#FAF6EC]/90 truncate transition-transform duration-300 translate-y-0.5 group-hover:translate-y-0">
                    {isLiveGooglePhotos ? `${UI_COPY.gallery.photoCredit[locale]} ` : ''}
                    {photo.attributionName}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && photosToShow[lightboxIdx] && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIdx(null)}
              className="fixed inset-0 bg-[#0B1B15]/85 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative z-10 max-w-4xl w-full bg-[#122B21] rounded-xl overflow-hidden border border-[#C69C4E]/35 shadow-2xl"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setLightboxIdx(null)}
                aria-label={UI_COPY.modal.close[locale]}
                className="absolute top-3 end-3 z-20 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#0E241C]/85 text-[#FAF6EC] hover:bg-[#193D2F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>

              <div className="relative aspect-[16/10] bg-black/30 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={photosToShow[lightboxIdx].url}
                    src={photosToShow[lightboxIdx].url}
                    alt={place?.displayName ?? UI_COPY.brand[locale]}
                    referrerPolicy="no-referrer"
                    initial={{
                      opacity: 0,
                      x: slideDirection * dirMultiplier * 36,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{
                      opacity: 0,
                      x: -slideDirection * dirMultiplier * 36,
                    }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-contain"
                  />
                </AnimatePresence>

                {photosToShow.length > 1 && (
                  <>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => navigatePhoto(-1)}
                      aria-label="Photo précédente"
                      className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#0E241C]/80 text-[#FAF6EC] hover:bg-[#193D2F] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => navigatePhoto(1)}
                      aria-label="Photo suivante"
                      className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#0E241C]/80 text-[#FAF6EC] hover:bg-[#193D2F] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  </>
                )}
              </div>

              <div className="px-5 py-3.5 flex items-center justify-between text-xs text-[#E5DEC9]">
                <span>
                  {photosToShow[lightboxIdx].attributionName
                    ? `${UI_COPY.gallery.photoCredit[locale]} ${photosToShow[lightboxIdx].attributionName}`
                    : UI_COPY.brand[locale]}
                </span>
                <span className="tabular-nums">
                  {lightboxIdx + 1} / {photosToShow.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
