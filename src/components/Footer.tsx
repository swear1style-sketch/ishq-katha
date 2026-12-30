import { motion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#F3EBDC] border-t border-[#C69C4D]/35 pt-14 pb-28 md:pb-14 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5">
          <BrandLogo variant="dark" />
          <p className="mt-2 font-devanagari text-xs text-[#0E4B53]">
            इश्क़ कथा • जयपुर की शाही विरासत
          </p>
          <p className="mt-4 text-xs sm:text-sm text-[#616768] leading-relaxed max-w-sm">
            A heritage Jaipur atelier crafting small-batch Sanganeri, Bagru, and Chanderi
            kurtis—hand-numbered, lined in pure voile, and dispatched in keepsake muslin.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2 text-xs text-[#1D2426]/80">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#0E4B53] font-semibold">
            Jaipur Atelier
          </p>
          <p>Haveli No. 14, Johari Bazaar</p>
          <p>Jaipur, Rajasthan 302003</p>
          <p className="pt-1 text-[#0E4B53] font-medium">concierge@ishqkatha.in</p>
        </div>

        <div className="md:col-span-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#0E4B53] font-semibold">
            Join The Royal Mehfil
          </p>
          <p className="mt-1.5 text-xs text-[#616768]">
            Early access to limited Sanganeri &amp; Bagru small-batch drops.
          </p>

          <form onSubmit={handleSubscribe} className="mt-3.5 flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 rounded-full silk-card-recessed px-4 py-2.5 text-xs text-[#08232A] placeholder:text-[#616768] focus:outline-none focus:ring-1 focus:ring-[#0E4B53]"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.95 }}
              className="silk-pill-btn px-4 py-2.5 rounded-full text-[11px] tracking-[0.14em] uppercase font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {subscribed ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#E6B0B6]" />
                  <span>Joined</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#DFC07D]" />
                  <span>Join</span>
                </>
              )}
            </motion.button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-10 pt-6 border-t border-[#C69C4D]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#616768]">
        <span>© 2026 Ishq Katha Jaipur. Handcrafted in Rajasthan.</span>
        <span className="tracking-[0.16em] uppercase text-[#0E4B53]">
          Warm Ivory • Peacock Teal • Gulabi Rose
        </span>
      </div>
    </footer>
  );
}
