import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { PixelMaskBadge } from './PixelSprites';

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
          key="intro-slash-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
          onClick={dismiss}
          className="fixed inset-0 z-50 overflow-hidden bg-[#0A0A0E] flex items-center justify-center cursor-pointer select-none"
          role="dialog"
          aria-label="Opening Phantom Reload Cut-In"
        >
          {/* Upper Diagonal Crimson Slash Panel */}
          <motion.div
            initial={{ x: '-110%', skewX: -18 }}
            animate={{ x: '0%', skewX: -18 }}
            exit={{ x: '120%', transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -inset-x-24 top-0 h-[54%] bg-[#E60012] bg-halftone border-b-4 border-white shadow-[0_12px_40px_rgba(230,0,18,0.6)]"
          />

          {/* Lower Diagonal Electric Cyan / Midnight Slash Panel */}
          <motion.div
            initial={{ x: '110%', skewX: -18 }}
            animate={{ x: '0%', skewX: -18 }}
            exit={{ x: '-120%', transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.34, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -inset-x-24 bottom-0 h-[50%] bg-[#0B132B] bg-halftone-cyan border-t-4 border-[#00E5FF]"
          />

          {/* Center Cut-In Banner */}
          <motion.div
            initial={{ scaleX: 0, rotate: -4 }}
            animate={{ scaleX: 1, rotate: -4 }}
            exit={{ scaleY: 0, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 24, delay: 0.16 }}
            className="relative z-10 w-[115%] bg-[#0A0A0E] border-y-4 border-white py-6 px-8 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(0,229,255,0.45)]"
          >
            <div className="flex items-center gap-3 mb-2">
              <PixelMaskBadge className="w-10 h-6" />
              <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-[#00E5FF] tracking-widest">
                {portfolioData.intro.topTag}
              </span>
            </div>

            <motion.h1
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.25 }}
              className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-8xl tracking-wider text-white drop-shadow-[6px_6px_0_#E60012]"
            >
              {portfolioData.intro.headline}
            </motion.h1>

            <p className="mt-2 font-[family-name:var(--font-retro)] text-xl sm:text-2xl text-[#FFD700] tracking-widest">
              {portfolioData.intro.subline}
            </p>
          </motion.div>

          {/* Skip Hint */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-6 right-6 z-20 font-[family-name:var(--font-pixel)] text-[10px] text-white/80 bg-[#0A0A0E]/85 border border-[#00E5FF] px-3 py-2 hover:bg-[#00E5FF] hover:text-[#0A0A0E] transition-colors cursor-pointer"
          >
            [ CLICK / ESC TO SKIP ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
