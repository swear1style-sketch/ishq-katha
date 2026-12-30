import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { KURTI_CATALOG, type KurtiProduct } from '../data/catalog';

interface TestimonialItem {
  id: string;
  patronName: string;
  city: string;
  occasion: string;
  quote: string;
  rating: number;
  productId: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'pat-1',
    patronName: 'Mahima Rathore',
    city: 'Udaipur',
    occasion: 'Heritage Courtyard Brunch',
    quote:
      'The 60s mulmul feels like a breath of morning air in Rajasthan heat, yet the Sanganeri block border and antique gota give it the poise of a palace heirloom. Three friends asked where I found it before dessert arrived.',
    rating: 5,
    productId: 'ik-sang-01',
  },
  {
    id: 'pat-2',
    patronName: 'Ananya Singhania',
    city: 'South Mumbai',
    occasion: 'Art Gallery Preview & Daily Workwear',
    quote:
      'You can immediately tell the Bagru teal is real mineral vat-dye — the depth of colour in natural light is extraordinary. Tailoring around the shoulders is crisp without ever feeling stiff.',
    rating: 5,
    productId: 'ik-bagru-01',
  },
  {
    id: 'pat-3',
    patronName: 'Devika Kapoor',
    city: 'New Delhi',
    occasion: 'Intimate Evening Mehfil',
    quote:
      'I rarely wear pink, but Mehfil Gulabi is the exact dusty sandstone rose of Jaipur at dusk. Arrived wrapped in a fragrant hand-stamped muslin potli — truly feels like opening a royal keepsake.',
    rating: 5,
    productId: 'ik-gulabi-01',
  },
  {
    id: 'pat-4',
    patronName: 'Shruti Deshmukh',
    city: 'Bengaluru',
    occasion: 'Festive Family Gathering',
    quote:
      'The 16-kali flare on the Jharokha Teal Anarkali moves like liquid silk. Having a generous inner tailoring margin and soft cotton voile lining makes it wearable from noon through midnight.',
    rating: 5,
    productId: 'ik-bagru-02',
  },
];

interface TestimonialsSectionProps {
  onSelectProduct: (product: KurtiProduct) => void;
}

export function TestimonialsSection({ onSelectProduct }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[activeIndex];
  const wornProduct =
    KURTI_CATALOG.find((p) => p.id === current.productId) ?? KURTI_CATALOG[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10 jaipur-grain overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#0E4B53] font-semibold">
              Patrons&apos; Chronicles • Verified Wardrobe Stories
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[#08232A]">
              Worn &amp; Cherished{' '}
              <span className="italic font-normal text-[#0E4B53]">Across India</span>
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handlePrev}
              aria-label="Previous patron story"
              className="w-10 h-10 rounded-full silk-card flex items-center justify-center text-[#08232A] hover:text-[#0E4B53] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleNext}
              aria-label="Next patron story"
              className="w-10 h-10 rounded-full silk-card flex items-center justify-center text-[#08232A] hover:text-[#0E4B53] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* Main Silk-Morphic Testimonial Stage */}
        <div className="mt-8 sm:mt-10 silk-card rounded-[28px] p-5 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center"
            >
              {/* Quote & Patron Meta */}
              <div className="md:col-span-8 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-1">
                    {Array.from({ length: current.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#C69C4D] text-[#C69C4D]"
                      />
                    ))}
                  </div>
                  <span className="text-[10.5px] tracking-[0.2em] uppercase text-[#0E4B53] font-medium">
                    {current.occasion}
                  </span>
                </div>

                <div className="mt-5 relative">
                  <Quote className="w-7 h-7 text-[#C69C4D]/40 mb-2" />
                  <blockquote className="font-serif-royal text-2xl sm:text-[30px] leading-[1.35] text-[#08232A]">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#C69C4D]/25 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-[#08232A]">
                      {current.patronName}
                    </p>
                    <p className="text-xs text-[#616768]">
                      Verified Patron • {current.city}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Read story from ${item.patronName}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeIndex
                            ? 'w-7 bg-[#0E4B53]'
                            : 'w-2 bg-[#C69C4D]/40 hover:bg-[#C69C4D]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Linked Worn-In Kurti Card */}
              <div className="md:col-span-4">
                <button
                  type="button"
                  onClick={() => onSelectProduct(wornProduct)}
                  className="w-full text-left group silk-card-recessed rounded-2xl p-3 flex md:flex-col items-center md:items-stretch gap-3.5 hover:border-[#C69C4D]/60 transition-colors cursor-pointer"
                >
                  <div className="w-20 h-24 md:w-full md:h-52 jharokha-arch overflow-hidden flex-shrink-0">
                    <img
                      src={wornProduct.image}
                      alt={wornProduct.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#0E4B53] font-semibold">
                      Featured Piece
                    </span>
                    <p className="font-serif-royal text-lg sm:text-xl text-[#08232A] leading-snug mt-0.5">
                      {wornProduct.name}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-[#C69C4D] font-semibold group-hover:text-[#0E4B53] transition-colors">
                      <span>Inspect Look</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
