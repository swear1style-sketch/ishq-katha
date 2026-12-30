import { motion } from 'framer-motion';
import { Heart, Plus, Check, Eye } from 'lucide-react';
import { useState } from 'react';
import type { KurtiProduct, KurtiSize } from '../data/catalog';
import { storeService } from '../services/storeService';

interface ProductCardProps {
  product: KurtiProduct;
  index: number;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: KurtiProduct) => void;
  onQuickAdd: (product: KurtiProduct, size: KurtiSize) => void;
}

export function ProductCard({
  product,
  index,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: ProductCardProps) {
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize: KurtiSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    onQuickAdd(product, defaultSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.96, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.93, y: 12, filter: 'blur(4px)' }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.06, 0.35),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6 }}
      onClick={() => onQuickView(product)}
      className="group silk-card rounded-[26px] p-2.5 sm:p-3 flex flex-col cursor-pointer"
    >
      {/* Image Frame with Soft Jharokha Top + CSS Silk Sheen Sweep */}
      <div className="kurti-image-wrap relative aspect-[3/4] w-full jharokha-arch-soft overflow-hidden bg-[#EFE6D5]">
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />

        {/* Subtle Top & Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08232A]/40 via-transparent to-[#08232A]/10 opacity-75 group-hover:opacity-90 transition-opacity pointer-events-none" />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-full bg-[#FAF6EE]/92 backdrop-blur-md border border-[#C69C4D]/45 text-[10px] tracking-[0.15em] uppercase text-[#08232A] font-semibold shadow-sm pointer-events-none">
            {product.badge}
          </span>
        )}

        {/* Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.78 }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF6EE]/92 backdrop-blur-md border border-[#C69C4D]/45 flex items-center justify-center shadow-sm cursor-pointer hover:bg-[#FAF6EE] transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#D46A7E] text-[#D46A7E]' : 'text-[#08232A]'
            }`}
          />
        </motion.button>

        {/* Bottom Hover/Mobile Action Pill */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF6EE]/88 backdrop-blur-md text-[10px] tracking-[0.14em] uppercase font-semibold text-[#08232A] border border-[#C69C4D]/35 hover:bg-[#FAF6EE] transition-colors cursor-pointer"
          >
            <Eye className="w-3 h-3 text-[#0E4B53]" />
            <span>View</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] tracking-[0.14em] uppercase font-semibold transition-all cursor-pointer ${
              addedFeedback
                ? 'bg-[#E6B0B6] text-[#08232A] border border-[#08232A]/20'
                : 'bg-[#0E4B53] text-[#FAF6EE] border border-[#DFC07D]/45 hover:bg-[#08232A]'
            }`}
          >
            {addedFeedback ? (
              <>
                <Check className="w-3 h-3" />
                <span>In Trunk</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3 text-[#DFC07D]" />
                <span>Add M</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="px-2 pt-3.5 pb-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] tracking-[0.18em] uppercase text-[#0E4B53] font-semibold">
              {product.categoryLabel}
            </span>
            {/* Dual Dye Swatch */}
            <span className="inline-flex items-center -space-x-1" title={product.paletteName}>
              <span
                className="w-3 h-3 rounded-full border border-[#C69C4D]/60"
                style={{ backgroundColor: product.swatchHex }}
              />
              <span
                className="w-3 h-3 rounded-full border border-[#C69C4D]/60"
                style={{ backgroundColor: product.secondarySwatchHex }}
              />
            </span>
          </div>

          <h3 className="mt-1 font-serif-royal text-xl sm:text-[22px] leading-snug text-[#08232A] group-hover:text-[#0E4B53] transition-colors">
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-[#616768] line-clamp-2 leading-relaxed">
            {product.shortNote}
          </p>
        </div>

        <div className="mt-3.5 pt-2.5 border-t border-[#C69C4D]/20 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#08232A] tabular-nums">
              {storeService.formatInr(product.priceInr)}
            </span>
            {product.originalPriceInr && (
              <span className="text-xs text-[#616768] line-through tabular-nums">
                {storeService.formatInr(product.originalPriceInr)}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-[0.12em] uppercase text-[#C69C4D] font-medium">
            {product.sizes.length} Sizes
          </span>
        </div>
      </div>
    </motion.article>
  );
}
