import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Star, Heart, ShoppingBag, ChevronDown, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { KurtiProduct, KurtiSize } from '../data/catalog';
import { storeService } from '../services/storeService';

interface ProductDetailModalProps {
  product: KurtiProduct | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: KurtiProduct, size: KurtiSize) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<KurtiSize>('M');
  const [zoomed, setZoomed] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'story' | 'care' | null>('story');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setZoomed(false);
      setOpenAccordion('story');
    }
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#08232A]/60 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6"
        >
          <motion.div
            key={product.id}
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className="relative w-full md:max-w-4xl max-h-[92svh] overflow-y-auto bg-[#FAF6EE] rounded-t-[30px] md:rounded-[30px] border border-[#C69C4D]/40 shadow-[0_30px_80px_rgba(8,35,42,0.35)] grid grid-cols-1 md:grid-cols-12"
          >
            {/* Mobile Drag Indicator */}
            <div className="md:hidden pt-3 pb-1 flex justify-center col-span-full">
              <span className="w-12 h-1.5 rounded-full bg-[#C69C4D]/40" />
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full silk-glass flex items-center justify-center text-[#08232A] hover:bg-[#0E4B53] hover:text-[#FAF6EE] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Visual Showcase */}
            <div className="md:col-span-6 p-4 sm:p-6 bg-[#EFE6D5]/60 flex flex-col justify-center">
              <div className="relative aspect-[3/4] w-full jharokha-arch overflow-hidden silk-card p-1.5">
                <div className="relative w-full h-full jharokha-arch overflow-hidden">
                  <motion.img
                    animate={{ scale: zoomed ? 1.45 : 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-top cursor-zoom-in"
                    onClick={() => setZoomed((z) => !z)}
                  />

                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full silk-glass text-[10px] tracking-[0.14em] uppercase font-semibold text-[#08232A] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="w-3.5 h-3.5 text-[#0E4B53]" />
                        <span>Reset</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="w-3.5 h-3.5 text-[#0E4B53]" />
                        <span>Inspect Weave</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Royal Details */}
            <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pr-10">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#0E4B53] font-semibold">
                    {product.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#08232A] font-medium">
                    <Star className="w-3.5 h-3.5 fill-[#C69C4D] text-[#C69C4D]" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-[#616768]">({product.reviewsCount})</span>
                  </span>
                </div>

                <h2 className="mt-2 font-serif-royal text-3xl sm:text-4xl text-[#08232A] leading-tight">
                  {product.name}
                </h2>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-[#08232A] tabular-nums">
                    {storeService.formatInr(product.priceInr)}
                  </span>
                  {product.originalPriceInr && (
                    <span className="text-sm text-[#616768] line-through tabular-nums">
                      {storeService.formatInr(product.originalPriceInr)}
                    </span>
                  )}
                  <span className="text-[11px] text-[#0E4B53] bg-[#F7E5E7] px-2.5 py-0.5 rounded-full font-medium">
                    Incl. all taxes
                  </span>
                </div>

                <p className="mt-4 text-sm text-[#1D2426]/85 leading-relaxed">
                  {product.shortNote}
                </p>

                {/* Craft Specs Pill Grid */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl silk-card-recessed px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#616768]">
                      Fabric
                    </p>
                    <p className="text-xs font-semibold text-[#08232A] mt-0.5">
                      {product.fabric}
                    </p>
                  </div>
                  <div className="rounded-xl silk-card-recessed px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#616768]">
                      Technique
                    </p>
                    <p className="text-xs font-semibold text-[#08232A] mt-0.5">
                      {product.craftTechnique}
                    </p>
                  </div>
                </div>

                {/* Size Selector with Sliding layoutId Pill */}
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#08232A]">
                      Select Size
                    </span>
                    <span className="text-[11px] text-[#0E4B53]">
                      Tailored Indian Comfort Fit
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`relative min-w-[46px] h-10 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'text-[#FAF6EE]'
                              : 'text-[#08232A] silk-card-recessed hover:border-[#C69C4D]/60'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="detailSizePill"
                              transition={{ type: 'spring', stiffness: 330, damping: 26 }}
                              className="absolute inset-0 rounded-xl bg-[#0E4B53] border border-[#C69C4D]/60 shadow"
                            />
                          )}
                          <span className="relative z-10">{size}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Artisan Story & Care Accordions */}
                <div className="mt-6 divide-y divide-[#C69C4D]/25 border-y border-[#C69C4D]/25">
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion((prev) => (prev === 'story' ? null : 'story'))
                      }
                      className="w-full py-3 flex items-center justify-between text-xs uppercase tracking-[0.15em] font-semibold text-[#08232A] cursor-pointer"
                    >
                      <span>Artisan Story • {product.artisanVillage}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openAccordion === 'story' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openAccordion === 'story' && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden pb-3 text-xs leading-relaxed text-[#616768]"
                        >
                          {product.story}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion((prev) => (prev === 'care' ? null : 'care'))
                      }
                      className="w-full py-3 flex items-center justify-between text-xs uppercase tracking-[0.15em] font-semibold text-[#08232A] cursor-pointer"
                    >
                      <span>Silk &amp; Block Care Ritual</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openAccordion === 'care' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openAccordion === 'care' && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden pb-3 text-xs leading-relaxed text-[#616768]"
                        >
                          {product.careNote}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Sticky Action Footer */}
              <div className="mt-6 flex items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle Wishlist"
                  className="w-12 h-12 rounded-full silk-card flex items-center justify-center cursor-pointer flex-shrink-0"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? 'fill-[#D46A7E] text-[#D46A7E]' : 'text-[#08232A]'
                    }`}
                  />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    onAddToCart(product, selectedSize);
                    onClose();
                  }}
                  className="flex-1 silk-pill-btn h-12 rounded-full text-xs tracking-[0.18em] uppercase font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#DFC07D]" />
                  <span>Add Size {selectedSize} to Trunk</span>
                </motion.button>
              </div>

              <p className="mt-3 text-[11px] text-[#616768] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0E4B53]" />
                <span>Complimentary pan-India insured dispatch from Jaipur.</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
