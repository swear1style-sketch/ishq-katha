import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Sparkles, Compass, Heart, Grid, Menu, X, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  activeSection: string;
}

export function Navbar({ cartCount, wishlistCount, onOpenCart, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Atelier', href: '#hero', icon: Sparkles },
    { id: 'craft', label: 'Craft', href: '#craft', icon: Compass },
    { id: 'catalog', label: 'Kurtis', href: '#catalog', icon: Grid },
    { id: 'lookbook', label: 'Lookbook', href: '#lookbook', icon: Heart },
  ];

  const isLightHeader = !scrolled;

  return (
    <>
      {/* Full-Width Architectural Luxury Header (Strictly 3-Column Balanced Grid) */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-[#FAF6EE]/92 backdrop-blur-xl border-b border-[#C69C4D]/30 shadow-[0_8px_28px_rgba(8,35,42,0.08)]'
            : 'bg-gradient-to-b from-[#08232A]/80 via-[#08232A]/40 to-transparent border-b border-[#FAF6EE]/10'
        }`}
      >
        <div className="mx-auto max-w-7xl h-16 sm:h-[74px] px-4 sm:px-6 lg:px-10 grid grid-cols-3 items-center">
          {/* Left Column: Desktop Links / Mobile & Tablet Menu Button */}
          <div className="justify-self-start flex items-center">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7 text-[11px] tracking-[0.22em] uppercase font-medium"
            >
              {navItems.slice(1).map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    data-active={isActive}
                    className={`nav-link-royal ${
                      isLightHeader
                        ? isActive
                          ? 'text-[#DFC07D]'
                          : 'text-[#FAF6EE]/85 hover:text-[#FAF6EE]'
                        : isActive
                          ? 'text-[#0E4B53] font-semibold'
                          : 'text-[#1D2426]/80 hover:text-[#08232A]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Atelier Menu"
              className={`lg:hidden inline-flex items-center gap-2 py-1.5 pr-2 text-xs tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer ${
                isLightHeader ? 'text-[#FAF6EE]' : 'text-[#08232A]'
              }`}
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>

          {/* Center Column: Dead-Center Bespoke Crest & Wordmark */}
          <a
            href="#hero"
            className="justify-self-center group whitespace-nowrap focus:outline-none"
          >
            <BrandLogo variant={isLightHeader ? 'light' : 'dark'} compact />
          </a>

          {/* Right Column: Wishlist & Royal Trunk */}
          <div className="justify-self-end flex items-center gap-2.5 sm:gap-4">
            <span
              aria-label={`Saved favourites: ${wishlistCount}`}
              className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] transition-colors ${
                isLightHeader ? 'text-[#FAF6EE]/90' : 'text-[#08232A]'
              }`}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  wishlistCount > 0
                    ? 'fill-[#E6B0B6] text-[#E6B0B6]'
                    : isLightHeader
                      ? 'text-[#DFC07D]'
                      : 'text-[#0E4B53]'
                }`}
              />
              <span className="font-medium tabular-nums">{wishlistCount}</span>
            </span>

            <motion.button
              type="button"
              onClick={onOpenCart}
              whileTap={{ scale: 0.94 }}
              aria-label="Open Royal Trunk Shopping Bag"
              className={`relative inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] tracking-[0.16em] uppercase font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                isLightHeader
                  ? 'bg-[#FAF6EE]/14 hover:bg-[#FAF6EE]/24 text-[#FAF6EE] border border-[#DFC07D]/55 backdrop-blur-md'
                  : 'bg-[#0E4B53] hover:bg-[#08232A] text-[#FAF6EE] border border-[#C69C4D]/50 shadow-sm'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#DFC07D]" />
              <span className="hidden sm:inline">Trunk</span>
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#E6B0B6] text-[#08232A] text-[10px] font-bold tabular-nums"
              >
                {cartCount}
              </motion.span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Silk Curtain Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="atelier-menu"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#08232A] text-[#FAF6EE] flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" compact />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close Menu"
                className="w-10 h-10 rounded-full border border-[#DFC07D]/40 flex items-center justify-center text-[#FAF6EE] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="space-y-6 my-auto">
              {[
                { label: 'The Royal Atelier', href: '#hero', sub: 'Jaipur Campaign' },
                { label: 'Jaipur Craft Lineage', href: '#craft', sub: 'Sanganeri • Bagru • Gulabi' },
                { label: 'The Kurti Edit', href: '#catalog', sub: '9 Signature Silhouettes' },
                { label: 'Palace Lookbook', href: '#lookbook', sub: 'Editorial Portraits' },
              ].map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + idx * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-center justify-between border-b border-[#C69C4D]/25 pb-4"
                >
                  <div>
                    <span className="block text-[10px] tracking-[0.26em] uppercase text-[#DFC07D]">
                      0{idx + 1} — {link.sub}
                    </span>
                    <span className="font-editorial text-3xl sm:text-4xl text-[#FAF6EE] group-hover:text-[#E6B0B6] transition-colors">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#DFC07D]" />
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#FAF6EE]/65">
              <span>Johari Bazaar, Jaipur</span>
              <span className="font-devanagari text-[#E6B0B6]">इश्क़ कथा</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile-First Thumb-Zone Floating Dock */}
      <motion.nav
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none"
      >
        <div className="mx-auto max-w-md silk-glass rounded-full px-1.5 py-1.5 flex items-center justify-between pointer-events-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative flex flex-col items-center justify-center px-3 py-1.5 rounded-full transition-colors duration-300 ${
                  isActive ? 'text-[#FAF6EE]' : 'text-[#1D2426]/75'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileNavPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#0E4B53] border border-[#C69C4D]/45"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4" />
                <span className="relative z-10 text-[9.5px] tracking-[0.12em] uppercase mt-0.5 font-medium">
                  {item.label}
                </span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex flex-col items-center justify-center px-3.5 py-1.5 rounded-full text-[#08232A] bg-[#F7E5E7] border border-[#E6B0B6]/80 cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-[#0E4B53]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#0E4B53] text-[#FAF6EE] text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[9.5px] tracking-[0.12em] uppercase mt-0.5 font-semibold">
              Trunk
            </span>
          </button>
        </div>
      </motion.nav>
    </>
  );
}
