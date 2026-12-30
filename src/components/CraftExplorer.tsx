import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, KURTI_CATALOG, type CategoryId } from '../data/catalog';

interface CraftExplorerProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CraftExplorer({ onSelectCategory }: CraftExplorerProps) {
  const [activeId, setActiveId] = useState<CategoryId>('sanganeri');
  const activeMeta = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const showcaseProduct =
    KURTI_CATALOG.find((p) => p.categoryId === activeId) ?? KURTI_CATALOG[0];

  const handleExplore = () => {
    onSelectCategory(activeId);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="craft" className="relative py-16 sm:py-24 px-4 sm:px-6 jaipur-grain">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#0E4B53] font-semibold">
            Three Royal Editions • Nine Heirlooms
          </p>
          <h2 className="mt-2 font-serif-royal text-3xl sm:text-5xl text-[#08232A]">
            The Royal Heritage of{' '}
            <span className="italic text-[#0E4B53]">Jaipur Craft</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#616768]">
            Select a craft lineage below to preview the carved block philosophy and palette
            behind our three signature collections.
          </p>
        </motion.div>

        {/* Interactive Craft Switcher */}
        <div className="mt-10 sm:mt-14 silk-card rounded-[28px] p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Craft Tabs + Editorial Story */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap gap-2 sm:gap-2.5 p-1.5 rounded-2xl silk-card-recessed">
              {CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`relative flex-1 min-w-[115px] px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected ? 'text-[#FAF6EE]' : 'text-[#1D2426]/75 hover:text-[#08232A]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="craftSwitcherPill"
                        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                        className="absolute inset-0 rounded-xl bg-[#0E4B53] border border-[#C69C4D]/45 shadow-md"
                      />
                    )}
                    <span className="relative z-10 block font-devanagari text-[10px] opacity-80">
                      {cat.hindiTag}
                    </span>
                    <span className="relative z-10 block text-xs sm:text-sm font-semibold tracking-wide">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMeta.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7E5E7] border border-[#E6B0B6]/80 text-[11px] uppercase tracking-[0.18em] text-[#08232A] font-medium">
                  <Sparkles className="w-3 h-3 text-[#C69C4D]" />
                  <span>{activeMeta.badgeText}</span>
                </div>

                <h3 className="mt-4 font-serif-royal text-3xl sm:text-4xl text-[#08232A]">
                  {activeMeta.name}{' '}
                  <span className="block sm:inline text-xl sm:text-2xl italic text-[#0E4B53] font-normal">
                    — {activeMeta.subtitle}
                  </span>
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1D2426]/80">
                  {activeMeta.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#C69C4D]/25">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#616768]">
                      Origin Cluster
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#08232A]">
                      {showcaseProduct.artisanVillage}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#616768]">
                      Primary Weave
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#08232A]">
                      {showcaseProduct.fabric}
                    </p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={handleExplore}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-7 silk-pill-btn px-6 py-3 rounded-full text-xs tracking-[0.18em] uppercase font-semibold inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>Shop {activeMeta.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#DFC07D]" />
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Animated Jharokha Arch Transition Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[330px] aspect-[3/4]">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 jharokha-arch border border-[#C69C4D]/45 pointer-events-none"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={showcaseProduct.id}
                  initial={{ opacity: 0, clipPath: 'inset(16% 8% 16% 8% round 999px)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full jharokha-arch overflow-hidden silk-card p-1.5"
                >
                  <div className="relative w-full h-full jharokha-arch overflow-hidden">
                    <img
                      src={showcaseProduct.image}
                      alt={showcaseProduct.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#08232A]/75 via-[#08232A]/25 to-transparent text-[#FAF6EE]">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#DFC07D]">
                        Featured Silhouette
                      </p>
                      <p className="font-serif-royal text-xl">{showcaseProduct.name}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
