import { motion } from 'framer-motion';

const PRESS_ITEMS = [
  { name: 'VOGUE INDIA', tag: 'Heritage Edit' },
  { name: 'HARPER’S BAZAAR', tag: 'Craft Issue' },
  { name: 'JAIPUR CRAFT GUILD', tag: 'Sanganer GI Cluster' },
  { name: 'AD INDIA', tag: 'Living Textiles' },
];

export function HeritageMarquee() {
  return (
    <div className="relative bg-[#08232A] border-y border-[#C69C4D]/40 py-5 sm:py-6 px-4 sm:px-6 lg:px-10 select-none">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-[9.5px] tracking-[0.32em] uppercase text-[#DFC07D]/85 mb-3.5">
          Craft Provenance &amp; Editorial Recognition
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center">
          {PRESS_ITEMS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="flex flex-col items-center text-center border-r last:border-r-0 border-[#C69C4D]/20 odd:border-r lg:odd:border-r"
            >
              <span className="font-crest text-xs sm:text-sm tracking-[0.22em] text-[#FAF6EE]/95">
                {item.name}
              </span>
              <span className="mt-0.5 text-[9.5px] tracking-[0.18em] uppercase text-[#E6B0B6]/80">
                {item.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
