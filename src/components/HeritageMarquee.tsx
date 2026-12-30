import { motion } from 'framer-motion';

const ITEMS = [
  'Sanganeri Hand-Block',
  'Bagru Black-Clay Dabu',
  '60-Count Whisper Mulmul',
  'Jaipur Gota Patti',
  'Natural Indigo & Kashish',
  'Chanderi Palace Silk',
  'Small-Batch Royal Tailoring',
];

export function HeritageMarquee() {
  return (
    <div className="relative py-3.5 bg-[#08232A] border-y border-[#C69C4D]/40 overflow-hidden select-none">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-8 whitespace-nowrap w-max"
      >
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#FAF6EE]/90 font-medium">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#C69C4D] inline-block" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
