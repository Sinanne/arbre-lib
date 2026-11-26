/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { MotionConfig } from 'motion/react';
import type { Book, CartItem, Locale } from './types/library';
import { BOOKS } from './data/books';
import { LITERARY_EVENTS } from './data/events';
import { useLibraryPlace } from './hooks/useLibraryPlace';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RealPhotosGallery } from './components/RealPhotosGallery';
import { CatalogSection } from './components/CatalogSection';
import { EventsAndStorySection } from './components/EventsAndStorySection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';
import { BookDetailModal } from './components/BookDetailModal';
import { CartDrawer } from './components/CartDrawer';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

function BookstoreContent({
  locale,
  onToggleLocale,
  hasMapsKey,
  quotaExceeded,
}: {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  hasMapsKey: boolean;
  quotaExceeded: boolean;
}) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { place, loading } = useLibraryPlace(hasMapsKey);

  const handleAddToCart = (book: Book) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.book.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { book, quantity: 1 }];
    });
  };

  const handleUpdateQty = (bookId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.book.id === bookId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (bookId: string) => {
    setCartItems((prev) => prev.filter((item) => item.book.id !== bookId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#191815] font-body">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        locale={locale}
        onToggleLocale={onToggleLocale}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          locale={locale}
          onToggleLocale={onToggleLocale}
          place={place}
        />
        <RealPhotosGallery locale={locale} place={place} loading={loading} />
        <CatalogSection
          books={BOOKS}
          locale={locale}
          onSelectBook={setSelectedBook}
          onAddToCart={handleAddToCart}
        />
        <EventsAndStorySection events={LITERARY_EVENTS} locale={locale} />
        <VisitSection locale={locale} place={place} hasMapsKey={hasMapsKey} />
      </main>

      <Footer locale={locale} onToggleLocale={onToggleLocale} />

      <BookDetailModal
        book={selectedBook}
        locale={locale}
        onClose={() => setSelectedBook(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        locale={locale}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const hasMapsKey = Boolean(GOOGLE_MAPS_API_KEY);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {hasMapsKey ? (
        <APIProvider
          apiKey={GOOGLE_MAPS_API_KEY}
          libraries={['places', 'marker']}
          language={locale}
          region="DZ"
        >
          <BookstoreContent
            locale={locale}
            onToggleLocale={setLocale}
            hasMapsKey={hasMapsKey}
            quotaExceeded={quotaExceeded}
          />
        </APIProvider>
      ) : (
        <BookstoreContent
          locale={locale}
          onToggleLocale={setLocale}
          hasMapsKey={false}
          quotaExceeded={quotaExceeded}
        />
      )}
    </MotionConfig>
  );
}
