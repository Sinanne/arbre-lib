import { useState } from 'react';
import { Calendar, Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { LiteraryEvent, Locale } from '../types/library';
import { UI_COPY } from '../data/translations';
import { BotanicalBranchDivider } from './TreeArt';

interface EventsAndStorySectionProps {
  events: LiteraryEvent[];
  locale: Locale;
}

const SALON_IMAGE = '/src/assets/images/bookstore_salon_events_1795710089002.jpg';

export function EventsAndStorySection({
  events,
  locale,
}: EventsAndStorySectionProps) {
  const [reservedIds, setReservedIds] = useState<Record<string, boolean>>({});
  const [imgFailed, setImgFailed] = useState(false);

  const toggleReserve = (id: string) => {
    setReservedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="librairie"
      className="py-14 sm:py-20 bg-[#112A21] text-[#FAF6EC] border-y border-[#C69C4E]/25 scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Story & Editorial Salon Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <p className="text-xs sm:text-[13px] font-medium text-[#D7B674] mb-2">
                {UI_COPY.events.eyebrow[locale]}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FAF6EC] text-balance leading-tight">
                {UI_COPY.events.title[locale]}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15.5px] leading-[1.75] text-[#DED6C6] max-w-[60ch]">
              <p>{UI_COPY.events.storyP1[locale]}</p>
              <p>{UI_COPY.events.storyP2[locale]}</p>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#C69C4E]/35 bg-[#18382C] aspect-[4/3] group">
              {!imgFailed ? (
                <img
                  src={SALON_IMAGE}
                  alt={UI_COPY.events.title[locale]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-editorial text-2xl text-[#D7B674]">
                    {UI_COPY.brand[locale]}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Upcoming Literary Encounters */}
          <div id="rencontres" className="lg:col-span-6 scroll-mt-24">
            <div className="flex items-center justify-between pb-4 border-b border-[#C69C4E]/30">
              <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold text-[#FAF6EC]">
                {UI_COPY.events.agendaTitle[locale]}
              </h3>
              <Calendar className="w-5 h-5 text-[#D7B674]" aria-hidden="true" />
            </div>

            <div className="divide-y divide-[#C69C4E]/20">
              {events.map((ev, idx) => {
                const isReserved = Boolean(reservedIds[ev.id]);
                const remaining = isReserved ? ev.seatsLeft - 1 : ev.seatsLeft;

                return (
                  <motion.div
                    key={ev.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="py-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#DED6C6]">
                      <span className="font-medium text-[#D7B674]">
                        {ev.dateLabel[locale]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{ev.time}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ev.type[locale]}</span>
                    </div>

                    <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-[#FAF6EC]">
                      {ev.title[locale]}
                    </h4>

                    <p className="text-xs sm:text-sm font-medium text-[#D7B674]">
                      {ev.guest[locale]}
                    </p>

                    <p className="text-sm text-[#DED6C6] leading-relaxed">
                      {ev.description[locale]}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#CFC7B7] tabular-nums">
                        {UI_COPY.events.seatsLeft[locale](remaining)}
                      </span>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleReserve(ev.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isReserved
                            ? 'bg-[#C69C4E] text-[#0E241C]'
                            : 'bg-[#193D2F] border border-[#C69C4E]/45 text-[#FAF6EC] hover:border-[#D7B674]'
                        }`}
                      >
                        {isReserved && (
                          <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                            className="inline-flex"
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </motion.span>
                        )}
                        <span>
                          {isReserved
                            ? UI_COPY.events.seatReserved[locale]
                            : UI_COPY.events.reserveSeat[locale]}
                        </span>
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6">
              <BotanicalBranchDivider dark />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
