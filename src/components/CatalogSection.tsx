import { useMemo, useState } from 'react';
import { Check, Eye, Leaf, Plus, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type {
  Book,
  BookCategory,
  BookLanguageFilter,
  Locale,
} from '../types/library';
import { formatPrice, UI_COPY } from '../data/translations';
import { BookCover } from './BookCover';
import { BotanicalBranchDivider } from './TreeArt';

interface CatalogSectionProps {
  books: Book[];
  locale: Locale;
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book) => void;
}

const CATEGORIES: BookCategory[] = [
  'all',
  'fiction',
  'poetry',
  'essays',
  'used_rare',
  'youth',
];

const LANGUAGES: BookLanguageFilter[] = ['all', 'fr', 'ar', 'bilingual'];

export function CatalogSection({
  books,
  locale,
  onSelectBook,
  onAddToCart,
}: CatalogSectionProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<BookCategory>('all');
  const [languageFilter, setLanguageFilter] = useState<BookLanguageFilter>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'priceAsc' | 'priceDesc'>('featured');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = books.filter((book) => {
      if (category !== 'all' && book.category !== category) return false;
      if (languageFilter !== 'all' && book.language !== languageFilter) return false;
      if (!query) return true;
      const searchable = [
        book.title.fr,
        book.title.ar,
        book.author.fr,
        book.author.ar,
        book.publisher.fr,
        book.publisher.ar,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });

    if (sortBy === 'priceAsc') {
      return [...list].sort((a, b) => a.priceDzd - b.priceDzd);
    }
    if (sortBy === 'priceDesc') {
      return [...list].sort((a, b) => b.priceDzd - a.priceDzd);
    }
    return [...list].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
    );
  }, [books, category, languageFilter, search, sortBy]);

  const handleQuickAdd = (book: Book) => {
    onAddToCart(book);
    setAddedIds((prev) => ({ ...prev, [book.id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [book.id]: false }));
    }, 1400);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setLanguageFilter('all');
    setSortBy('featured');
  };

  return (
    <section id="catalogue" className="py-14 sm:py-20 bg-parchment-grain scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <BotanicalBranchDivider />

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-6 mb-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium text-[#8C6D3F] mb-2">
              {UI_COPY.catalog.eyebrow[locale]}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191815] text-balance">
              {UI_COPY.catalog.title[locale]}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#57544D] leading-relaxed">
              {UI_COPY.catalog.subtitle[locale]}
            </p>
          </div>

          <motion.p
            key={`${locale}-${filteredBooks.length}`}
            initial={{ opacity: 0.4, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-sm font-medium text-[#143D2D] tabular-nums shrink-0"
          >
            {UI_COPY.catalog.resultsCount[locale](filteredBooks.length)}
          </motion.p>
        </motion.div>

        {/* Interactive Search & Tree-Branch Filter Toolbar */}
        <div className="space-y-4 pb-8 border-b border-[#DED6C6]">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#57544D] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={UI_COPY.catalog.searchPlaceholder[locale]}
                aria-label={UI_COPY.catalog.searchPlaceholder[locale]}
                className="w-full min-h-[42px] ps-10 pe-9 py-2 text-sm bg-[#FFFDF9] border border-[#D8D0BE] rounded-lg text-[#191815] placeholder:text-[#8A857B] focus:outline-none focus:border-[#143D2D] transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Effacer la recherche"
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#57544D] hover:text-[#191815] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value as BookLanguageFilter)}
                aria-label={locale === 'fr' ? 'Filtrer par langue' : 'تصفية حسب اللغة'}
                className="min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-[#FFFDF9] border border-[#D8D0BE] rounded-lg text-[#191815] focus:outline-none focus:border-[#143D2D] cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {UI_COPY.catalog.languages[lang][locale]}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'priceAsc' | 'priceDesc')}
                aria-label={locale === 'fr' ? 'Trier par' : 'ترتيب حسب'}
                className="min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-[#FFFDF9] border border-[#D8D0BE] rounded-lg text-[#191815] focus:outline-none focus:border-[#143D2D] cursor-pointer"
              >
                <option value="featured">{UI_COPY.catalog.sortOptions.featured[locale]}</option>
                <option value="priceAsc">{UI_COPY.catalog.sortOptions.priceAsc[locale]}</option>
                <option value="priceDesc">{UI_COPY.catalog.sortOptions.priceDesc[locale]}</option>
              </select>
            </div>
          </div>

          {/* Literary Branch Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCategory(cat)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#FAF6EC]'
                      : 'text-[#57544D] hover:text-[#191815] hover:bg-[#EAE3D4]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-category-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-[#143D2D] rounded-lg border border-[#C69C4E]/45 -z-0"
                    />
                  )}
                  <motion.span
                    animate={{
                      rotate: active ? -12 : 0,
                      scale: active ? 1.1 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="relative z-10 inline-flex"
                  >
                    <Leaf
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-[#D7B674]' : 'text-[#8C6D3F]/65'
                      }`}
                      aria-hidden="true"
                    />
                  </motion.span>
                  <span className="relative z-10">{UI_COPY.catalog.categories[cat][locale]}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Book Grid */}
        <AnimatePresence mode="wait">
          {filteredBooks.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="py-16 text-center space-y-4 border-b border-[#DED6C6]"
            >
              <p className="font-editorial text-2xl text-[#191815]">
                {UI_COPY.catalog.emptyTitle[locale]}
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={resetFilters}
                className="px-4 py-2 text-sm font-medium text-[#143D2D] border border-[#143D2D] rounded-lg hover:bg-[#143D2D] hover:text-[#FAF6EC] transition-colors cursor-pointer"
              >
                {UI_COPY.catalog.emptyReset[locale]}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              layout
              className="pt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredBooks.map((book, idx) => {
                  const isAdded = Boolean(addedIds[book.id]);
                  return (
                    <motion.article
                      key={book.id}
                      layout
                      initial={{ opacity: 0, y: 16, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        duration: 0.34,
                        delay: Math.min(idx * 0.04, 0.24),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group book-stage flex flex-col bg-[#FFFDF9] rounded-xl border border-[#DFD7C5] overflow-hidden transition-shadow duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(14,36,28,0.28)]"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="block w-full text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#143D2D]"
                      >
                        <BookCover book={book} locale={locale} />
                      </button>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5A554C]">
                            <span>{UI_COPY.catalog.categories[book.category][locale]}</span>
                            <span aria-hidden="true">·</span>
                            <span>{UI_COPY.catalog.languages[book.language][locale]}</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={
                                book.condition === 'used' ? 'text-[#8C6D3F] font-medium' : ''
                              }
                            >
                              {UI_COPY.catalog.conditionLabels[book.condition][locale]}
                            </span>
                          </div>

                          <h3 className="mt-2 font-editorial text-[1.35rem] leading-snug font-semibold text-[#191815]">
                            <button
                              type="button"
                              onClick={() => onSelectBook(book)}
                              className="text-start hover:text-[#143D2D] transition-colors cursor-pointer"
                            >
                              {book.title[locale]}
                            </button>
                          </h3>

                          <p className="mt-1 text-sm text-[#5A554C]">{book.author[locale]}</p>
                        </div>

                        <div className="pt-4 border-t border-[#EFE9DC] flex items-center justify-between gap-3">
                          <span className="text-[15px] font-semibold text-[#191815] tabular-nums">
                            {formatPrice(book.priceDzd, locale)}
                          </span>

                          <div className="flex items-center gap-2 shrink-0">
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => onSelectBook(book)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#191815] bg-[#F1ECE0] rounded-lg hover:bg-[#E4DEC9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{UI_COPY.catalog.previewBtn[locale]}</span>
                            </motion.button>

                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.94 }}
                              onClick={() => handleQuickAdd(book)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                                isAdded
                                  ? 'bg-[#256047] text-[#FAF6EC]'
                                  : 'bg-[#143D2D] text-[#FAF6EC] hover:bg-[#0E241C]'
                              }`}
                            >
                              {isAdded ? (
                                <motion.span
                                  initial={{ scale: 0.5, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{UI_COPY.catalog.addedBtn[locale]}</span>
                                </motion.span>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{UI_COPY.catalog.addBtn[locale]}</span>
                                </>
                              )}
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
