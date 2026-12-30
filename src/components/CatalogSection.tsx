import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CATEGORIES, type CategoryId, type KurtiProduct, type KurtiSize } from '../data/catalog';
import { storeService } from '../services/storeService';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  activeCategory: CategoryId | 'all';
  onChangeCategory: (category: CategoryId | 'all') => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: KurtiProduct) => void;
  onQuickAdd: (product: KurtiProduct, size: KurtiSize) => void;
}

export function CatalogSection({
  activeCategory,
  onChangeCategory,
  wishlist,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: CatalogSectionProps) {
  const products = storeService.getProducts(activeCategory);
  const currentCategoryMeta =
    activeCategory === 'all' ? null : CATEGORIES.find((c) => c.id === activeCategory);

  const filterTabs: { id: CategoryId | 'all'; label: string; shortLabel: string; count: number }[] = [
    { id: 'all', label: 'All Royals', shortLabel: 'All Royals', count: storeService.getProducts('all').length },
    { id: 'sanganeri', label: 'Sanganeri Royals', shortLabel: 'Sanganeri', count: storeService.getProducts('sanganeri').length },
    { id: 'bagru', label: 'Bagru Indigo & Teal', shortLabel: 'Bagru Teal', count: storeService.getProducts('bagru').length },
    { id: 'gulabi', label: 'Mehfil Gulabi', shortLabel: 'Mehfil Gulabi', count: storeService.getProducts('gulabi').length },
  ];

  return (
    <section id="catalog" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5"
        >
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#0E4B53] font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C69C4D]" />
              <span>Curated Capsule • 3 Categories</span>
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[#08232A]">
              The Royal <span className="italic font-normal text-[#0E4B53]">Kurti Edit</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#616768] leading-relaxed">
            Nine small-batch silhouettes spanning Sanganeri daily mulmul, Bagru peacock-teal
            dabu, and rose-tinted Chanderi. Tap any piece for fabric craft details.
          </p>
        </motion.div>

        {/* Responsive All-Visible Category Matrix (2x2 on mobile, inline pill bar on sm+) */}
        <div className="mt-8 grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-2 p-1.5 rounded-2xl sm:rounded-full silk-card-recessed">
          {filterTabs.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeCategory(tab.id)}
                className={`relative px-3.5 sm:px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs tracking-[0.12em] uppercase font-semibold whitespace-nowrap transition-colors duration-300 cursor-pointer flex items-center justify-center ${
                  isSelected ? 'text-[#FAF6EE]' : 'text-[#1D2426]/75 hover:text-[#08232A]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="catalogFilterPill"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    className="absolute inset-0 rounded-xl sm:rounded-full bg-[#0E4B53] border border-[#C69C4D]/50 shadow-md"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2">
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-[#FAF6EE]/20 text-[#DFC07D]'
                        : 'bg-[#FAF6EE]/70 text-[#616768]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Editorial Banner */}
        <AnimatePresence mode="wait">
          {currentCategoryMeta && (
            <motion.div
              key={currentCategoryMeta.id}
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-2xl px-5 py-4 bg-[#F7E5E7]/65 border border-[#E6B0B6]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-devanagari text-xs text-[#0E4B53]">
                    {currentCategoryMeta.hindiTag}
                  </span>
                  <h3 className="font-serif-royal text-2xl text-[#08232A]">
                    {currentCategoryMeta.name} —{' '}
                    <span className="italic font-normal text-[#0E4B53]">
                      {currentCategoryMeta.subtitle}
                    </span>
                  </h3>
                </div>
                <p className="text-xs text-[#1D2426]/80 max-w-md">
                  {currentCategoryMeta.description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Staggered Responsive Product Grid with Silk Unfurl Transition */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
