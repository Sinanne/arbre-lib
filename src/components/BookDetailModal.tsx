import { useEffect, useState } from 'react';
import { BookOpen, Check, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Book, Locale } from '../types/library';
import { formatPrice, UI_COPY } from '../data/translations';
import { BookCover } from './BookCover';

interface BookDetailModalProps {
  book: Book | null;
  locale: Locale;
  onClose: () => void;
  onAddToCart: (book: Book) => void;
}

export function BookDetailModal({
  book,
  locale,
  onClose,
  onAddToCart,
}: BookDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'excerpt'>('overview');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setJustAdded(false);
  }, [book?.id]);

  useEffect(() => {
    if (!book) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [book, onClose]);

  const handleAdd = () => {
    if (!book) return;
    onAddToCart(book);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {book && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#191816]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF9F6] rounded-xl border border-[#E4E1D8] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_COPY.modal.close[locale]}
              className="absolute top-4 end-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FAF9F6]/90 border border-[#E4E1D8] text-[#191816] hover:bg-[#F1EFEA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-[#EFECE4] p-6 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-e border-[#E4E1D8]">
                <div className="w-full max-w-[260px] rounded-lg overflow-hidden shadow-md">
                  <BookCover book={book} locale={locale} />
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544D] mb-2 pe-10">
                    <span>{UI_COPY.catalog.categories[book.category][locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{UI_COPY.catalog.languages[book.language][locale]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{UI_COPY.catalog.conditionLabels[book.condition][locale]}</span>
                  </div>

                  <h2
                    id="book-detail-title"
                    className="font-editorial text-2xl sm:text-3xl font-semibold text-[#191816] leading-tight pe-8"
                  >
                    {book.title[locale]}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-[#57544D] font-medium">
                    {book.author[locale]}
                  </p>

                  <div className="mt-5 flex items-center gap-1 p-1 bg-[#F1EFEA] rounded-lg w-fit border border-[#E4E1D8]">
                    <button
                      type="button"
                      onClick={() => setActiveTab('overview')}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        activeTab === 'overview'
                          ? 'bg-white text-[#191816] shadow-xs'
                          : 'text-[#57544D] hover:text-[#191816]'
                      }`}
                    >
                      {UI_COPY.modal.overviewTab[locale]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('excerpt')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        activeTab === 'excerpt'
                          ? 'bg-white text-[#191816] shadow-xs'
                          : 'text-[#57544D] hover:text-[#191816]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_COPY.modal.excerptTab[locale]}</span>
                    </button>
                  </div>

                  <div className="mt-5 min-h-[120px]">
                    {activeTab === 'overview' ? (
                      <div className="space-y-5">
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#3B3833]">
                          {book.synopsis[locale]}
                        </p>

                        <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-[#E4E1D8] text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#57544D]">{UI_COPY.modal.publisher[locale]}</dt>
                            <dd className="font-medium text-[#191816] text-end">{book.publisher[locale]}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#57544D]">{UI_COPY.modal.year[locale]}</dt>
                            <dd className="font-medium text-[#191816] tabular-nums">{book.year}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#57544D]">{UI_COPY.modal.pages[locale]}</dt>
                            <dd className="font-medium text-[#191816] tabular-nums">
                              {book.pages} {UI_COPY.modal.pagesUnit[locale]}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#57544D]">{UI_COPY.modal.isbn[locale]}</dt>
                            <dd className="font-medium text-[#191816] tabular-nums">{book.isbn}</dd>
                          </div>
                        </dl>
                      </div>
                    ) : (
                      <blockquote className="p-5 rounded-lg bg-[#F1EFEA] border border-[#E4E1D8] font-editorial text-lg sm:text-xl leading-relaxed italic text-[#191816]">
                        {book.excerpt[locale]}
                      </blockquote>
                    )}
                  </div>
                </div>

                {/* Contiguous Purchase Module */}
                <div className="pt-5 border-t border-[#E4E1D8] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-editorial text-2xl font-semibold text-[#191816] tabular-nums block">
                      {formatPrice(book.priceDzd, locale)}
                    </span>
                    <span className="text-xs text-[#1B4332] font-medium">
                      {UI_COPY.modal.availability[locale]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#1B4332] rounded-lg hover:bg-[#143326] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{UI_COPY.catalog.addedBtn[locale]}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{UI_COPY.modal.addToCart[locale]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
