import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AtelierPromiseSection } from './components/AtelierPromiseSection';
import { CatalogSection } from './components/CatalogSection';
import { ConciergeFAQSection } from './components/ConciergeFAQSection';
import { CraftExplorer } from './components/CraftExplorer';
import { Footer } from './components/Footer';
import { HeritageMarquee } from './components/HeritageMarquee';
import { HeroSection } from './components/HeroSection';
import { LookbookCarousel } from './components/LookbookCarousel';
import { Navbar } from './components/Navbar';
import { PreloaderCurtain } from './components/PreloaderCurtain';
import { ProductDetailModal } from './components/ProductDetailModal';
import { RoyalTrunkDrawer, type CartItem } from './components/RoyalTrunkDrawer';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { CategoryId, KurtiProduct, KurtiSize } from './data/catalog';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<KurtiProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sections = ['hero', 'craft', 'catalog', 'lookbook'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from your favourites' : 'Saved to your Royal Favourites');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleAddToCart = (product: KurtiProduct, size: KurtiSize) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    showToast(`${product.name} (${size}) added to Royal Trunk`);
  };

  const handleUpdateQty = (productId: string, size: KurtiSize, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: KurtiSize) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1D2426] relative overflow-x-hidden">
      <PreloaderCurtain />

      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => {
          setToastMessage(null);
          setCartOpen(true);
        }}
        activeSection={activeSection}
      />

      <main>
        <HeroSection />
        <HeritageMarquee />
        <CraftExplorer
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />
        <CatalogSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(product) => setSelectedProduct(product)}
          onQuickAdd={handleAddToCart}
        />
        <LookbookCarousel onSelectProduct={(product) => setSelectedProduct(product)} />
        <AtelierPromiseSection />
        <TestimonialsSection onSelectProduct={(product) => setSelectedProduct(product)} />
        <ConciergeFAQSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <RoyalTrunkDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Floating Royal Silk Toast */}
      <AnimatePresence>
        {toastMessage && !cartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#08232A] text-[#FAF6EE] border border-[#C69C4D]/50 shadow-xl inline-flex items-center gap-2 text-xs tracking-wide whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#DFC07D]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
