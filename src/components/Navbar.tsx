import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import type { Locale } from '../types/library';
import { UI_COPY } from '../data/translations';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  locale,
  onToggleLocale,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { href: '#catalogue', label: UI_COPY.nav.catalogue[locale] },
    { href: '#rencontres', label: UI_COPY.nav.rencontres[locale] },
    { href: '#librairie', label: UI_COPY.nav.librairie[locale] },
    { href: '#visiter', label: UI_COPY.nav.visiter[locale] },
  ];

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0E241C]/95 backdrop-blur-md border-b border-[#C69C4E]/25 text-[#FAF6EC]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={scrollToTop}
          className="font-editorial text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-[#FAF6EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69C4E]"
        >
          {UI_COPY.brand[locale]}
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#DED6C6]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#FAF6EC] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#C69C4E] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69C4E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            key={cartCount}
            initial={cartCount > 0 ? { scale: 1.07 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-[#0E241C] bg-[#C69C4E] rounded-lg hover:bg-[#D7B064] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6EC]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.cart[locale]}</span>
            <span className="tabular-nums">({cartCount})</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF6EC] border border-[#C69C4E]/35 rounded-lg hover:bg-[#173A2D] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked reading progress line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-[#C69C4E] origin-left"
        aria-hidden="true"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#C69C4E]/25 bg-[#0E241C] px-5 py-5 space-y-4"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-2 text-base font-medium text-[#FAF6EC] hover:bg-[#173A2D] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#C69C4E]/25 flex items-center justify-between">
              <span className="text-xs text-[#DED6C6]">
                {locale === 'fr' ? 'Langue' : 'اللغة'}
              </span>
              <div className="inline-flex items-center p-1 bg-[#173A2D] rounded-lg border border-[#C69C4E]/30">
                <button
                  type="button"
                  onClick={() => {
                    onToggleLocale('fr');
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    locale === 'fr'
                      ? 'bg-[#C69C4E] text-[#0E241C]'
                      : 'text-[#DED6C6] hover:text-[#FAF6EC]'
                  }`}
                >
                  Français
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleLocale('ar');
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    locale === 'ar'
                      ? 'bg-[#C69C4E] text-[#0E241C]'
                      : 'text-[#DED6C6] hover:text-[#FAF6EC]'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
