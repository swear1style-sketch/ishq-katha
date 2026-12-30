import { AnimatePresence, motion } from 'framer-motion';
import { Award, Feather, Gift, Scissors, Sparkles } from 'lucide-react';
import { useState } from 'react';

const PROMISES = [
  {
    icon: Feather,
    title: '60s Mulmul & Chanderi',
    desc: 'Pre-washed breathable weaves lined in soft cotton voile for effortless Indian summers.',
  },
  {
    icon: Award,
    title: 'Master Chhipa Guild',
    desc: 'Every floral motif is hand-stamped in Sanganer and Bagru using seasoned teakwood blocks.',
  },
  {
    icon: Scissors,
    title: '1.5-Inch Tailor Margin',
    desc: 'Thoughtful inner seam allowance inside every kurti so your fit evolves gracefully with you.',
  },
  {
    icon: Gift,
    title: 'Jaipur Potli Keepsake',
    desc: 'Arrives wrapped in our signature hand-stamped muslin potli with cedar-petal care card.',
  },
];

const STYLING_MOODS = [
  {
    id: 'morning',
    label: 'Morning Darbar',
    time: '09:00 AM • Sunlit Daily',
    kurti: 'Sanganeri Ivory Straight Kurti',
    pairing: 'Pair with raw-ivory cigarette pants, silver ghungroo jhumkas, and tan leather mojris.',
    palette: ['#FAF6EE', '#0E4B53', '#C69C4D'],
  },
  {
    id: 'work',
    label: 'Courtyard Studio',
    time: '02:00 PM • Poised Workwear',
    kurti: 'Bagru Peacock Dabu Kurti',
    pairing: 'Style with crisp linen culottes, hammered brass cuffs, and a handwoven silk stole.',
    palette: ['#0E4B53', '#12263A', '#EFE6D5'],
  },
  {
    id: 'mehfil',
    label: 'Candlelight Mehfil',
    time: '07:30 PM • Festive Light',
    kurti: 'Mehfil Gulabi Gota Kalidar',
    pairing: 'Elevate with sheer organza dupatta, kundan chandbalis, and rose-gold embroidered juttis.',
    palette: ['#E6B0B6', '#C69C4D', '#FAF6EE'],
  },
];

export function AtelierPromiseSection() {
  const [moodId, setMoodId] = useState(STYLING_MOODS[0].id);
  const activeMood = STYLING_MOODS.find((m) => m.id === moodId) ?? STYLING_MOODS[0];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F3EBDC]/70 border-y border-[#C69C4D]/25">
      <div className="mx-auto max-w-6xl">
        {/* 4 Silk-Morphic Atelier Pillars */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#0E4B53] font-semibold">
            The Ishq Katha Standard
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[#08232A]">
            Tailored Like Couture,{' '}
            <span className="italic font-normal text-[#0E4B53]">Lived In Daily</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PROMISES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="silk-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <div className="w-10 h-10 rounded-full bg-[#0E4B53] text-[#DFC07D] flex items-center justify-center border border-[#C69C4D]/50">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="mt-4">
                  <h3 className="font-serif-royal text-2xl text-[#08232A]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#616768]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Jaipur Styling Ritual Bar */}
        <div className="mt-10 sm:mt-12 silk-card rounded-[26px] p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="lg:max-w-xs">
            <p className="text-[10.5px] tracking-[0.24em] uppercase text-[#0E4B53] font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C69C4D]" />
              <span>Daily Styling Ritual</span>
            </p>
            <h3 className="mt-1.5 font-serif-royal text-2xl sm:text-3xl text-[#08232A]">
              How to Drape Your Mood
            </h3>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl silk-card-recessed">
            {STYLING_MOODS.map((mood) => {
              const selected = mood.id === moodId;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => setMoodId(mood.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                    selected ? 'text-[#FAF6EE]' : 'text-[#08232A]/75 hover:text-[#08232A]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="stylingMoodPill"
                      transition={{ type: 'spring', stiffness: 310, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#0E4B53] border border-[#C69C4D]/50"
                    />
                  )}
                  <span className="relative z-10">{mood.label}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:flex-1 lg:max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMood.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#C69C4D] font-semibold">
                    {activeMood.time} • {activeMood.kurti}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#1D2426]/85 leading-relaxed">
                    {activeMood.pairing}
                  </p>
                </div>
                <div className="flex -space-x-1.5 flex-shrink-0 pt-1">
                  {activeMood.palette.map((hex) => (
                    <span
                      key={hex}
                      className="w-5 h-5 rounded-full border border-[#C69C4D]/70 shadow-sm"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
