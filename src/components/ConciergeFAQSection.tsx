import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    q: 'Are your Sanganeri and Bagru prints truly hand-block stamped?',
    a: 'Yes. Every Ishq Katha kurti is hand-printed in small batches by Chhipa artisan families in Sanganer and Bagru, Jaipur using carved sheesham/teakwood blocks. Subtle variations in block alignment are the hallmark of authentic handcraft.',
  },
  {
    q: 'How should I choose my size for daily comfort?',
    a: 'Our silhouettes are cut for refined Indian ease — neither boxy nor clinging. Choose your true bust size; every kurti also carries a 1.5-inch inner seam margin should you ever wish for bespoke local adjustment.',
  },
  {
    q: 'Will natural indigo or teal Bagru dyes bleed during wash?',
    a: 'We pre-wash our mulmul and cambric pieces in Jaipur mineral fixatives. For Bagru indigo and peacock-teal pieces, wash separately in cold water with mild liquid soap and dry inside-out in shade.',
  },
  {
    q: 'How long does dispatch from Jaipur take, and do you offer exchanges?',
    a: 'Ready-to-ship royal kurtis dispatch from our Johari Bazaar atelier within 48 hours via insured express courier (3–5 business days across India), with complimentary 14-day size exchanges.',
  },
];

export function ConciergeFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#0E4B53] font-semibold">
            Atelier Concierge
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[#08232A]">
            Craft, Sizing &amp;{' '}
            <span className="italic font-normal text-[#0E4B53]">Care Questions</span>
          </h2>
        </div>

        <div className="mt-9 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="silk-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif-royal text-xl sm:text-2xl text-[#08232A]">
                    {item.q}
                  </span>
                  <span className="w-8 h-8 rounded-full silk-card-recessed flex items-center justify-center text-[#0E4B53] flex-shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 text-xs sm:text-sm leading-relaxed text-[#616768] border-t border-[#C69C4D]/20 pt-3.5">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
