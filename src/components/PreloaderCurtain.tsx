import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface PreloaderCurtainProps {
  onComplete?: () => void;
}

export function PreloaderCurtain({ onComplete }: PreloaderCurtainProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ishq-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.25 },
          }}
          className="fixed inset-0 z-[100] pointer-events-auto flex items-center justify-center overflow-hidden"
        >
          {/* Left & Right Silk Curtain Panels */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#08232A] border-r border-[#C69C4D]/35"
          />
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#08232A] border-l border-[#C69C4D]/35"
          />

          {/* Center Bespoke Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -10 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <BrandLogo variant="light" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#DFC07D] to-transparent"
            />
            <p className="mt-2.5 font-devanagari text-xs text-[#E6B0B6]/90 tracking-[0.22em]">
              इश्क़ कथा • राजसी जयपुर
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
