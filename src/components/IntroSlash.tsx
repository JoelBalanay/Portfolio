import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PixelStar } from './PixelSprites';

interface IntroSlashProps {
  onComplete?: () => void;
}

export const IntroSlash: React.FC<IntroSlashProps> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => !prefersReduced);

  const dismiss = () => {
    setVisible(false);
    onComplete?.();
  };

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      dismiss();
    }, 1250);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="p4g-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
          onClick={dismiss}
          className="fixed inset-0 z-50 overflow-hidden bg-[#141218] flex items-center justify-center cursor-pointer select-none"
          role="dialog"
          aria-label="Persona 4 Golden Opening Cut-In"
        >
          {/* Upper Sunshine Yellow Diagonal Slash */}
          <motion.div
            initial={{ x: '-115%', skewX: -16 }}
            animate={{ x: '0%', skewX: -16 }}
            exit={{ x: '125%', transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -inset-x-24 top-0 h-[53%] bg-[#FFE600] bg-halftone-dark border-b-4 border-[#141218]"
          />

          {/* Lower Midnight Channel Indigo Diagonal Slash */}
          <motion.div
            initial={{ x: '115%', skewX: -16 }}
            animate={{ x: '0%', skewX: -16 }}
            exit={{ x: '-125%', transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.32, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -inset-x-24 bottom-0 h-[50%] bg-[#1D1A4B] bg-halftone-light border-t-4 border-[#00D4FF]"
          />

          {/* Center P4G TV Cut-In Banner */}
          <motion.div
            initial={{ scaleX: 0, rotate: -3.5 }}
            animate={{ scaleX: 1, rotate: -3.5 }}
            exit={{ scaleY: 0, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 440, damping: 22, delay: 0.14 }}
            className="relative z-10 w-[115%] bg-[#141218] border-y-4 border-[#FFFDF5] py-6 px-8 flex flex-col items-center justify-center shadow-[0_14px_0_#FF2E88]"
          >
            {/* Top P4G TV Color Bars */}
            <div className="absolute top-0 inset-x-0 h-2 p4g-tv-bars" />

            <div className="flex items-center gap-3 mb-2">
              <PixelStar className="w-5 h-5" color="#FFE600" />
              <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-[#00D4FF] tracking-widest">
                MIDNIGHT CHANNEL // JOEL BALANAY II
              </span>
              <PixelStar className="w-5 h-5" color="#FF2E88" />
            </div>

            <motion.h1
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.22 }}
              className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-8xl tracking-wider text-[#FFE600] drop-shadow-[6px_6px_0_#FF2E88]"
            >
              IT&apos;S SHOWTIME!
            </motion.h1>

            <p className="mt-2 font-[family-name:var(--font-retro)] text-xl sm:text-2xl text-[#FFFDF5] tracking-widest">
              LOADING GOLDEN 8-BIT RPG PORTFOLIO...
            </p>
          </motion.div>

          {/* Skip Hint */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-6 right-6 z-20 font-[family-name:var(--font-pixel)] text-[10px] text-[#141218] bg-[#FFE600] border-2 border-[#141218] px-3 py-2 shadow-[4px_4px_0_#FFFDF5] hover:bg-[#00D4FF] transition-colors cursor-pointer"
          >
            [ CLICK / ESC TO SKIP ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
