import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { WebGLSilkHero } from './WebGLSilkHero';

interface HeroSlide {
  id: string;
  image: string;
  objectPos: string;
  chapter: string;
  location: string;
  headlineTop: string;
  headlineItalic: string;
  subtitle: string;
  tone: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'sanganer',
    image: '/images/hero-maharani.jpg',
    objectPos: 'object-[50%_10%] md:object-[64%_12%]',
    chapter: '01 / Sanganer Court',
    location: 'Pre-Washed 60s Mulmul',
    headlineTop: 'Royal Jaipur,',
    headlineItalic: 'Worn Daily.',
    subtitle: '100% pure cotton-lined kurtis. Dispatched from Jaipur in 48 hours.',
    tone: '#DFC07D',
  },
  {
    id: 'bagru',
    image: '/images/kurti-bagru-2.jpg',
    objectPos: 'object-[50%_8%] md:object-[62%_12%]',
    chapter: '02 / Bagru Dabu',
    location: 'Natural Mineral Vat Dye',
    headlineTop: 'Peacock Silks,',
    headlineItalic: 'Carved in Clay.',
    subtitle: 'Colour-fast Bagru indigo & teal stamped by master chhipas.',
    tone: '#87D1D6',
  },
  {
    id: 'gulabi',
    image: '/images/kurti-gulabi-1.jpg',
    objectPos: 'object-[50%_10%] md:object-[64%_14%]',
    chapter: '03 / Mehfil Gulabi',
    location: 'Mulmul-Lined Chanderi',
    headlineTop: 'Dusk in Pink,',
    headlineItalic: 'Kissed with Zari.',
    subtitle: 'Breathable rose Chanderi finished with hand-tacked gota patti.',
    tone: '#E6B0B6',
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5800);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#08232A] text-[#FAF6EE] flex flex-col justify-end"
    >
      {/* Full-Bleed Editorial Portrait Backdrop with Diagonal Silk-Curtain Wipe + Ken Burns Drift */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{
              opacity: 0,
              clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
            }}
            animate={{
              opacity: 1,
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            }}
            exit={{
              opacity: 0,
            }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={`${current.headlineTop} ${current.headlineItalic}`}
              className={`w-full h-full object-cover hero-ken-burns ${current.objectPos}`}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Interactive WebGL Royal Silk & Zari Shimmer Veil */}
      <WebGLSilkHero />

      {/* Cinema-Grade Editorial Vignettes: Keep upper 58% luminous so portrait face/kurti shine */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#08232A] via-[#08232A]/45 via-35% to-transparent"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#08232A]/88 via-[#08232A]/35 via-45% to-transparent"
      />

      {/* Overlaid Editorial Typography & Controls */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-20 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 pt-24 pb-24 md:pb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="max-w-lg">
          {/* Animated Chapter Eyebrow */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 text-[10.5px] sm:text-[11px] tracking-[0.24em] uppercase font-medium"
              style={{ color: current.tone }}
            >
              <span className="w-6 h-[1px] bg-current" />
              <span>{current.chapter}</span>
              <span className="text-[#FAF6EE]/45">•</span>
              <span className="text-[#FAF6EE]/90">{current.location}</span>
            </motion.div>
          </AnimatePresence>

          {/* Masked Kinetic Editorial Headline */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${current.id}`}
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 sm:mt-3.5"
            >
              <h1 className="font-editorial text-[38px] xs:text-[44px] sm:text-6xl lg:text-[74px] leading-[0.96] tracking-[-0.02em] text-[#FAF6EE] drop-shadow-[0_4px_18px_rgba(8,35,42,0.45)]">
                {current.headlineTop}
                <span className="block italic font-normal text-[#E6B0B6] mt-0.5">
                  {current.headlineItalic}
                </span>
              </h1>
              <p className="mt-3 text-xs sm:text-[15px] text-[#FAF6EE]/88 max-w-md leading-relaxed font-light">
                {current.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Refined CTAs */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
            <motion.a
              href="#catalog"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#FAF6EE] text-[#08232A] border border-[#C69C4D]/65 text-[11px] tracking-[0.2em] uppercase font-semibold shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-transform"
            >
              <span>Shop The Edit</span>
              <ArrowDownRight className="w-4 h-4 text-[#0E4B53]" />
            </motion.a>

            <motion.a
              href="#craft"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 px-5 py-3 sm:py-3.5 rounded-full bg-[#FAF6EE]/12 backdrop-blur-md border border-[#FAF6EE]/30 text-[#FAF6EE] text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#FAF6EE]/22 transition-colors"
            >
              <span>Jaipur Craft</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#DFC07D]" />
            </motion.a>
          </div>

          {/* Subtle Instant-Trust Whisper Strip */}
          <p className="mt-4 text-[10px] sm:text-[10.5px] tracking-[0.14em] uppercase text-[#FAF6EE]/80 whitespace-normal sm:whitespace-nowrap">
            Johari Bazaar Atelier • Numbered Editions • Insured Jaipur Dispatch
          </p>
        </div>

        {/* Interactive Chapter Switcher with Live CSS Progress Track */}
        <div className="flex md:flex-col items-center md:items-end justify-between md:justify-end gap-3">
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#08232A]/70 backdrop-blur-md border border-[#C69C4D]/45">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Preview ${slide.chapter}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#08232A] font-semibold'
                      : 'text-[#FAF6EE]/75 hover:text-[#FAF6EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="heroSlidePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#FAF6EE]"
                    />
                  )}
                  <span className="relative z-10">0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          {/* Live Slide Progress Line */}
          <div className="w-28 sm:w-36 h-[2px] rounded-full bg-[#FAF6EE]/20 overflow-hidden">
            <div key={current.id} className="h-full bg-[#DFC07D] hero-progress-bar" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
