import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { KURTI_CATALOG, type KurtiProduct } from '../data/catalog';
import { storeService } from '../services/storeService';

interface LookbookCarouselProps {
  onSelectProduct: (product: KurtiProduct) => void;
}

export function LookbookCarousel({ onSelectProduct }: LookbookCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const featured = [
    KURTI_CATALOG[0],
    KURTI_CATALOG[3],
    KURTI_CATALOG[6],
    KURTI_CATALOG[4],
    KURTI_CATALOG[8],
  ];

  return (
    <section
      id="lookbook"
      className="relative py-16 sm:py-24 bg-[#08232A] text-[#FAF6EE] overflow-hidden"
    >
      {/* Subtle Ambient Rose & Teal Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-[#0E4B53]/50 blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 right-1/4 w-96 h-96 rounded-full bg-[#E6B0B6]/20 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#DFC07D] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Palace Lookbook • 2026</span>
            </p>
            <h2 className="mt-2 font-serif-royal text-3xl sm:text-5xl">
              From Morning Courtyard{' '}
              <span className="italic text-[#E6B0B6] font-normal">to Candlelight Mehfil</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#FAF6EE]/70 max-w-sm">
            Swipe through our Jaipur campaign portraits. Tap any look to inspect the weave
            and reserve your size.
          </p>
        </div>

        {/* Swipeable Lookbook Strip */}
        <div
          ref={scrollRef}
          className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
        >
          {featured.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex-shrink-0 w-[260px] sm:w-[300px] snap-start text-left cursor-pointer"
            >
              <div className="relative aspect-[3/4] jharokha-arch overflow-hidden border border-[#C69C4D]/45 bg-[#0E4B53]/40 p-1.5">
                <div className="relative w-full h-full jharokha-arch overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08232A]/85 via-transparent to-transparent" />

                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF6EE]/15 backdrop-blur-md border border-[#FAF6EE]/30 flex items-center justify-center text-[#FAF6EE] group-hover:bg-[#C69C4D] group-hover:text-[#08232A] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>

                  <div className="absolute bottom-4 inset-x-4">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#DFC07D]">
                      {item.categoryLabel}
                    </p>
                    <p className="mt-0.5 font-serif-royal text-xl text-[#FAF6EE]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-[#E6B0B6] font-medium">
                      {storeService.formatInr(item.priceInr)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
