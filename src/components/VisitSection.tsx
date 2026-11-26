import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin } from 'lucide-react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import type { Locale } from '../types/library';
import type { LibraryPlaceDetails } from '../hooks/useLibraryPlace';
import { GOOGLE_MAPS_URL, UI_COPY } from '../data/translations';

interface VisitSectionProps {
  locale: Locale;
  place: LibraryPlaceDetails | null;
  hasMapsKey: boolean;
}

const DEFAULT_COORDS = { lat: 36.7400663, lng: 3.0298059 };

function BookstoreInteractiveMap({
  locale,
  place,
}: {
  locale: Locale;
  place: LibraryPlaceDetails | null;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const position = place?.location ?? DEFAULT_COORDS;

  return (
    <div className="w-full h-[300px] sm:h-[340px] rounded-xl overflow-hidden border border-[#D8D0BE]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={position}
        center={position}
        defaultZoom={16}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={position}
          title={place?.displayName ?? UI_COPY.brand[locale]}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#143D2D"
            borderColor="#C69C4E"
            glyphColor="#FAF6EC"
            scale={1.25}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={240}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="text-[#191815] p-0.5 space-y-1">
              <p className="font-semibold text-sm">
                {place?.displayName ?? UI_COPY.brand[locale]}
              </p>
              <p className="text-xs text-[#57544D]">
                {place?.formattedAddress ?? UI_COPY.visit.addressValue[locale]}
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function VisitSection({ locale, place, hasMapsKey }: VisitSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !bookTitle.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setBookTitle('');
    setSubmitted(false);
  };

  return (
    <section id="visiter" className="py-14 sm:py-20 bg-parchment-grain scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-[13px] font-medium text-[#8C6D3F] mb-2">
            {UI_COPY.visit.eyebrow[locale]}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191815] text-balance">
            {UI_COPY.visit.title[locale]}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive Google Map + Location & Hours */}
          <div className="lg:col-span-6 bg-[#FFFDF9] rounded-xl border border-[#DFD7C5] p-6 sm:p-8 flex flex-col justify-between gap-6">
            {hasMapsKey && <BookstoreInteractiveMap locale={locale} place={place} />}

            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#143D2D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-medium text-[#5A554C] mb-1">
                    {UI_COPY.visit.addressLabel[locale]}
                  </h3>
                  <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#191815]">
                    {place?.formattedAddress ?? UI_COPY.visit.addressValue[locale]}
                  </p>
                  <p className="mt-1 text-xs text-[#5A554C]">
                    {UI_COPY.visit.coordinatesLabel[locale]}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFE9DC] flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#143D2D] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <h3 className="text-xs font-medium text-[#5A554C] mb-2.5">
                    {UI_COPY.visit.hoursLabel[locale]}
                  </h3>
                  <dl className="space-y-2 text-sm">
                    {UI_COPY.visit.hoursSchedule.map((row, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-4 pb-2 border-b border-[#EFE9DC] last:border-b-0 last:pb-0"
                      >
                        <dt className="text-[#5A554C]">{row.day[locale]}</dt>
                        <dd className="font-medium text-[#191815] tabular-nums">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={place?.googleMapsURI ?? GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 py-3 min-h-[44px] text-sm font-medium text-[#FAF6EC] bg-[#143D2D] rounded-lg hover:bg-[#0E241C] transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0 text-[#D7B674]" aria-hidden="true" />
                <span>{UI_COPY.visit.openMapsBtn[locale]}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Special Book Request Form */}
          <div className="lg:col-span-6 bg-[#EFE9DC] rounded-xl border border-[#DFD7C5] p-6 sm:p-8 flex flex-col justify-between">
            {submitted ? (
              <div className="my-auto py-8 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#143D2D] mx-auto" aria-hidden="true" />
                <h3 className="font-editorial text-2xl font-semibold text-[#191815]">
                  {UI_COPY.visit.formSuccessTitle[locale]}
                </h3>
                <p className="text-sm text-[#5A554C] max-w-md mx-auto leading-relaxed">
                  {UI_COPY.visit.formSuccessDesc[locale]}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 px-4 py-2 text-xs font-medium text-[#143D2D] border border-[#143D2D] rounded-lg hover:bg-[#143D2D] hover:text-[#FAF6EC] transition-colors cursor-pointer"
                >
                  {UI_COPY.visit.formReset[locale]}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 my-auto">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#191815]">
                    {UI_COPY.visit.requestTitle[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A554C] leading-relaxed">
                    {UI_COPY.visit.requestSubtitle[locale]}
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div>
                    <label htmlFor="req-name" className="block text-xs font-medium text-[#5A554C] mb-1">
                      {UI_COPY.visit.formName[locale]}
                    </label>
                    <input
                      id="req-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FFFDF9] border border-[#D4CCB8] rounded-lg text-[#191815] focus:outline-none focus:border-[#143D2D]"
                    />
                  </div>

                  <div>
                    <label htmlFor="req-contact" className="block text-xs font-medium text-[#5A554C] mb-1">
                      {UI_COPY.visit.formPhone[locale]}
                    </label>
                    <input
                      id="req-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FFFDF9] border border-[#D4CCB8] rounded-lg text-[#191815] focus:outline-none focus:border-[#143D2D]"
                    />
                  </div>

                  <div>
                    <label htmlFor="req-book" className="block text-xs font-medium text-[#5A554C] mb-1">
                      {UI_COPY.visit.formBook[locale]}
                    </label>
                    <input
                      id="req-book"
                      type="text"
                      required
                      value={bookTitle}
                      onChange={(e) => setBookTitle(e.target.value)}
                      className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FFFDF9] border border-[#D4CCB8] rounded-lg text-[#191815] focus:outline-none focus:border-[#143D2D]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 min-h-[44px] text-sm font-medium text-[#FAF6EC] bg-[#143D2D] rounded-lg hover:bg-[#0E241C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_COPY.visit.formSubmit[locale]}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
