import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Minus,
  Plus,
  Trash2,
  Gift,
  Sparkles,
  CheckCircle2,
  ShoppingBag,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import type { KurtiProduct, KurtiSize } from '../data/catalog';
import { storeService } from '../services/storeService';

export interface CartItem {
  product: KurtiProduct;
  size: KurtiSize;
  quantity: number;
}

interface RoyalTrunkDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: KurtiSize, delta: number) => void;
  onRemoveItem: (productId: string, size: KurtiSize) => void;
  onClearCart: () => void;
}

export function RoyalTrunkDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: RoyalTrunkDrawerProps) {
  const [giftWrap, setGiftWrap] = useState(true);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceInr * item.quantity,
    0
  );
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'JAIPUR10') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    const id = `IK-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlacedId(id);
    onClearCart();
  };

  const handleClose = () => {
    setOrderPlacedId(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="trunk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#08232A]/55 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Royal Trunk Shopping Bag"
            className="w-full max-w-md h-full bg-[#FAF6EE] border-l border-[#C69C4D]/40 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#C69C4D]/25 flex items-center justify-between bg-[#08232A] text-[#FAF6EE]">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#DFC07D]">
                  Ishq Katha Atelier
                </p>
                <h2 className="font-serif-royal text-2xl">Your Royal Trunk</h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Royal Trunk"
                className="w-9 h-9 rounded-full bg-[#FAF6EE]/10 border border-[#FAF6EE]/20 flex items-center justify-center hover:bg-[#FAF6EE]/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {orderPlacedId ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center px-4 py-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-20 h-20 rounded-full bg-[#0E4B53] text-[#DFC07D] flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <p className="mt-5 font-devanagari text-sm text-[#0E4B53]">
                    खम्मा घणी • धन्यवाद
                  </p>
                  <h3 className="mt-1 font-serif-royal text-3xl text-[#08232A]">
                    Royal Reservation Confirmed
                  </h3>
                  <p className="mt-2 text-xs text-[#616768] leading-relaxed max-w-xs">
                    Your handcrafted pieces are being prepared in our Jaipur atelier with
                    complimentary muslin potli wrap.
                  </p>
                  <div className="mt-5 px-4 py-2 rounded-full silk-card-recessed text-xs font-semibold text-[#08232A] tracking-widest">
                    ORDER #{orderPlacedId}
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-7 silk-pill-btn px-7 py-3 rounded-full text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-20 jharokha-arch silk-card-recessed flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-[#0E4B53]/70" />
                  </div>
                  <h3 className="mt-5 font-serif-royal text-2xl text-[#08232A]">
                    Your Trunk Awaits
                  </h3>
                  <p className="mt-2 text-xs text-[#616768] max-w-xs leading-relaxed">
                    Explore our Sanganeri ivory, Bagru teal, and dusty gulabi kurtis to
                    curate your royal wardrobe.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 silk-pill-btn px-6 py-3 rounded-full text-xs tracking-[0.16em] uppercase font-semibold cursor-pointer"
                  >
                    Browse Kurtis
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="silk-card rounded-2xl p-3 flex gap-3.5"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-26 object-cover object-top jharokha-arch flex-shrink-0 border border-[#C69C4D]/30"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-serif-royal text-lg text-[#08232A] leading-snug truncate">
                                {item.product.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.product.id, item.size)}
                                aria-label={`Remove ${item.product.name}`}
                                className="text-[#616768] hover:text-[#B43D4B] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-[11px] text-[#0E4B53] font-medium">
                              Size {item.size} • {item.product.categoryLabel}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full silk-card-recessed px-1.5 py-0.5 gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(item.product.id, item.size, -1)
                                }
                                aria-label="Decrease quantity"
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#08232A] hover:bg-[#FAF6EE] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-semibold tabular-nums min-w-[14px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(item.product.id, item.size, 1)
                                }
                                aria-label="Increase quantity"
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#08232A] hover:bg-[#FAF6EE] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-[#08232A] tabular-nums">
                              {storeService.formatInr(
                                item.product.priceInr * item.quantity
                              )}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Complimentary Jaipur Potli Wrap */}
                  <button
                    type="button"
                    onClick={() => setGiftWrap((g) => !g)}
                    className="w-full rounded-2xl px-4 py-3 bg-[#F7E5E7]/75 border border-[#E6B0B6] flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Gift className="w-4 h-4 text-[#0E4B53]" />
                      <div>
                        <p className="text-xs font-semibold text-[#08232A]">
                          Jaipur Muslin Potli Gift Wrap
                        </p>
                        <p className="text-[11px] text-[#616768]">
                          Hand-stamped keepsake bag (Complimentary)
                        </p>
                      </div>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] ${
                        giftWrap
                          ? 'bg-[#0E4B53] border-[#0E4B53] text-[#FAF6EE]'
                          : 'border-[#08232A]/40'
                      }`}
                    >
                      {giftWrap ? '✓' : ''}
                    </span>
                  </button>

                  {/* Privilege / Patron Code */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Patron Privilege Code (Optional)"
                      className="flex-1 rounded-full silk-card-recessed px-4 py-2.5 text-xs text-[#08232A] placeholder:text-[#616768] focus:outline-none focus:ring-1 focus:ring-[#0E4B53]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-full bg-[#08232A] text-[#FAF6EE] text-[11px] tracking-[0.14em] uppercase font-semibold cursor-pointer"
                    >
                      {promoApplied ? 'Applied' : 'Apply'}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && !orderPlacedId && (
              <div className="p-5 border-t border-[#C69C4D]/30 bg-[#F3EBDC]/95 space-y-3">
                {/* Indian Buyer Delivery & Payment Clarity */}
                <div className="rounded-xl bg-[#FAF6EE]/80 border border-[#C69C4D]/25 px-3.5 py-2.5 space-y-1.5 text-[11px] text-[#08232A]">
                  <div className="flex items-center gap-2 font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#0E4B53]" />
                    <span>Dispatches in 48 hrs • Est. Delivery 3–5 Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#616768]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0E4B53]" />
                    <span>UPI (GPay/PhonePe) • COD • 14-Day Return &amp; Exchange</span>
                  </div>
                </div>

                <div className="flex justify-between text-xs text-[#616768]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{storeService.formatInr(subtotal)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-xs text-[#0E4B53] font-medium">
                    <span>Royal Privilege (JAIPUR10)</span>
                    <span className="tabular-nums">-{storeService.formatInr(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#616768]">
                  <span>Jaipur Insured Express Shipping</span>
                  <span className="text-[#0E4B53] font-medium">Complimentary</span>
                </div>
                <div className="pt-2 border-t border-[#C69C4D]/25 flex justify-between items-baseline">
                  <span className="font-serif-royal text-xl text-[#08232A]">Total</span>
                  <span className="text-lg font-bold text-[#08232A] tabular-nums">
                    {storeService.formatInr(total)}
                  </span>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full silk-pill-btn py-3.5 rounded-full text-xs tracking-[0.2em] uppercase font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#DFC07D]" />
                  <span>Reserve Order</span>
                </motion.button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
