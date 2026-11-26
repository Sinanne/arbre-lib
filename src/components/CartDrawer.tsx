import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CartItem, Locale } from '../types/library';
import { formatPrice, UI_COPY } from '../data/translations';

interface CartDrawerProps {
  isOpen: boolean;
  locale: Locale;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (bookId: string, delta: number) => void;
  onRemoveItem: (bookId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  locale,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [confirmedOrderRef, setConfirmedOrderRef] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.book.priceDzd * item.quantity, 0);
  const deliveryFee =
    fulfillment === 'pickup' || subtotal === 0 || subtotal >= 5000 ? 0 : 400;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    if (fulfillment === 'delivery' && !customerAddress.trim()) return;

    const refCode = `LAD-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderRef(refCode);
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrderRef(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY.cart.title[locale]}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#191816]/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: locale === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: locale === 'ar' ? '-100%' : '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-s border-[#E4E1D8] shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E4E1D8] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
                <h2 className="font-editorial text-2xl font-semibold text-[#191816]">
                  {UI_COPY.cart.title[locale]}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={UI_COPY.modal.close[locale]}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E1D8] text-[#191816] hover:bg-[#F1EFEA] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedOrderRef ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#1B4332] mx-auto" aria-hidden="true" />
                  <p className="text-xs font-medium text-[#8C6D3F] tabular-nums">
                    {confirmedOrderRef}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#191816]">
                    {UI_COPY.cart.orderSuccessTitle[locale]}
                  </h3>
                  <p className="text-sm text-[#57544D] leading-relaxed">
                    {UI_COPY.cart.orderSuccessDesc[locale]}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 px-5 py-2.5 text-sm font-medium text-[#FAF9F6] bg-[#1B4332] rounded-lg hover:bg-[#143326] transition-colors cursor-pointer"
                  >
                    {UI_COPY.cart.continueShopping[locale]}
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <p className="font-editorial text-2xl text-[#191816]">
                    {UI_COPY.cart.emptyTitle[locale]}
                  </p>
                  <p className="text-sm text-[#57544D] leading-relaxed">
                    {UI_COPY.cart.emptyDesc[locale]}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-2 px-5 py-2.5 text-sm font-medium text-[#FAF9F6] bg-[#1B4332] rounded-lg hover:bg-[#143326] transition-colors cursor-pointer"
                  >
                    {UI_COPY.cart.browseBtn[locale]}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#E4E1D8]">
                    {items.map(({ book, quantity }) => (
                      <li key={book.id} className="py-4 first:pt-0 flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-editorial text-lg font-semibold text-[#191816] leading-snug">
                            {book.title[locale]}
                          </h3>
                          <p className="text-xs text-[#57544D] mt-0.5">{book.author[locale]}</p>
                          <p className="text-sm font-medium text-[#191816] tabular-nums mt-2">
                            {formatPrice(book.priceDzd * quantity, locale)}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="inline-flex items-center border border-[#E4E1D8] rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(book.id, -1)}
                              aria-label="Diminuer la quantité"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#57544D] hover:text-[#191816] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums text-[#191816]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(book.id, 1)}
                              aria-label="Augmenter la quantité"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#57544D] hover:text-[#191816] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(book.id)}
                            className="inline-flex items-center gap-1 text-[11px] text-[#57544D] hover:text-[#9A3412] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" aria-hidden="true" />
                            <span>{UI_COPY.cart.remove[locale]}</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Fulfillment & Order Form */}
                  <form id="cart-checkout-form" onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[#E4E1D8]">
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() => setFulfillment('pickup')}
                        className={`px-3.5 py-2.5 text-start text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          fulfillment === 'pickup'
                            ? 'bg-white border-[#1B4332] text-[#191816]'
                            : 'bg-[#F1EFEA] border-[#E4E1D8] text-[#57544D]'
                        }`}
                      >
                        {UI_COPY.cart.pickupOption[locale]}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillment('delivery')}
                        className={`px-3.5 py-2.5 text-start text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          fulfillment === 'delivery'
                            ? 'bg-white border-[#1B4332] text-[#191816]'
                            : 'bg-[#F1EFEA] border-[#E4E1D8] text-[#57544D]'
                        }`}
                      >
                        {UI_COPY.cart.deliveryOption[locale]}
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={UI_COPY.cart.checkoutName[locale]}
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-lg text-[#191816] focus:outline-none focus:border-[#1B4332]"
                      />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder={UI_COPY.cart.checkoutPhone[locale]}
                        className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-lg text-[#191816] focus:outline-none focus:border-[#1B4332]"
                      />
                      {fulfillment === 'delivery' && (
                        <input
                          type="text"
                          required
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder={UI_COPY.cart.checkoutAddress[locale]}
                          className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#E4E1D8] rounded-lg text-[#191816] focus:outline-none focus:border-[#1B4332]"
                        />
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && !confirmedOrderRef && (
              <div className="px-6 py-5 border-t border-[#E4E1D8] bg-white space-y-4">
                <p className="text-[11px] text-[#57544D] leading-relaxed">
                  {UI_COPY.cart.deliveryNote[locale]}
                </p>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#57544D]">
                    <span>{UI_COPY.cart.subtotal[locale]}</span>
                    <span className="tabular-nums">{formatPrice(subtotal, locale)}</span>
                  </div>
                  <div className="flex justify-between text-[#57544D]">
                    <span>{UI_COPY.cart.deliveryFeeLabel[locale]}</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0
                        ? UI_COPY.cart.freeLabel[locale]
                        : formatPrice(deliveryFee, locale)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#F1EFEA] font-semibold text-[#191816] text-base">
                    <span>{UI_COPY.cart.totalLabel[locale]}</span>
                    <span className="tabular-nums">{formatPrice(total, locale)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="cart-checkout-form"
                  className="w-full py-3 min-h-[44px] text-sm font-medium text-[#FAF9F6] bg-[#1B4332] rounded-lg hover:bg-[#143326] transition-colors cursor-pointer"
                >
                  {UI_COPY.cart.confirmOrder[locale]}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
