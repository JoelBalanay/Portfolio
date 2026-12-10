import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, X } from 'lucide-react';
import {
  portfolioData,
  type CertificationItem,
  type TrophyRarity,
} from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { VelvetArcadeBg } from './PixelBackgrounds';
import { PixelStar, PixelTrophy } from './PixelSprites';

gsap.registerPlugin(ScrollTrigger);

const rarityStyles: Record<
  TrophyRarity,
  { badge: string; shadow: string; accent: string }
> = {
  PLATINUM: {
    badge: 'bg-[#00D4FF] text-[#141218]',
    shadow: 'shadow-[6px_6px_0_#00D4FF] hover:shadow-[9px_9px_0_#FFE600]',
    accent: 'text-[#2244C8]',
  },
  GOLD: {
    badge: 'bg-[#FFE600] text-[#141218]',
    shadow: 'shadow-[6px_6px_0_#FFE600] hover:shadow-[9px_9px_0_#FF2E88]',
    accent: 'text-[#D97706]',
  },
  RARE: {
    badge: 'bg-[#FF2E88] text-white',
    shadow: 'shadow-[6px_6px_0_#FF2E88] hover:shadow-[9px_9px_0_#4CE64C]',
    accent: 'text-[#FF2E88]',
  },
};

export const CertificationsVault: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const prefersReduced = useReducedMotion();
  const { certifications } = portfolioData;

  useEffect(() => {
    if (prefersReduced || !bannerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { x: 120, opacity: 0, rotate: 6 },
        {
          x: 0,
          opacity: 1,
          rotate: -1.5,
          duration: 0.65,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  // Lock background scrolling & allow Escape key to close modal
  useEffect(() => {
    if (!activeCert) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCert]);

  const openTrophy = (cert: CertificationItem) => {
    sfx.playTrophy();
    setActiveCert(cert);
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative isolate py-20 lg:py-28 overflow-hidden text-[#FFFDF5]"
    >
      {/* Animated Pixelated Velvet Room × Junes Arcade Background */}
      <VelvetArcadeBg />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Explosive P4G Section Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div ref={bannerRef}>
            <div className="relative inline-block bg-[#FFE600] text-[#141218] border-[3px] border-[#141218] px-7 sm:px-10 pt-6 pb-5 clip-p4-banner shadow-[8px_8px_0_#141218]">
              <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#FF2E88] tracking-widest mb-1">
                {certifications.bannerCode}
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-[#141218] tracking-wider uppercase drop-shadow-[3px_3px_0_#FFFDF5]">
                {certifications.bannerTitle}
              </h2>
              <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-extrabold text-[#141218]/90 tracking-[0.18em] uppercase mt-1">
                {certifications.bannerSub}
              </p>
            </div>
          </div>

          <motion.div
            whileHover={prefersReduced ? undefined : { scale: 1.06, rotate: 2 }}
            className="inline-flex items-center gap-2.5 bg-[#141218] border-[3px] border-[#FFE600] px-4 py-2.5 -skew-x-12 shadow-[5px_5px_0_#FF2E88] self-start md:self-auto"
          >
            <PixelStar className="w-4 h-4 skew-x-12" color="#FFE600" />
            <span className="skew-x-12 font-[family-name:var(--font-pixel)] text-[10px] text-[#FFE600]">
              {certifications.trophyCountLabel}
            </span>
          </motion.div>
        </div>

        {/* Vibrant Pop-Art Trophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.items.map((cert, idx) => {
            const style = rarityStyles[cert.rarity];
            return (
              <motion.button
                key={cert.id}
                type="button"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.9, rotate: idx % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 18,
                  delay: prefersReduced ? 0 : idx * 0.055,
                }}
                whileHover={prefersReduced ? undefined : { y: -8, scale: 1.025, rotate: idx % 2 === 0 ? -1 : 1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => openTrophy(cert)}
                onMouseEnter={() => sfx.playHover()}
                className={`group text-left relative bg-[#FFFDF5] text-[#141218] border-[3px] border-[#141218] ${style.shadow} p-5 clip-jagged-card transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE600]`}
              >
                <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
                  <div className="w-14 h-14 bg-[#141218] border-2 border-[#141218] flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-transform">
                    <PixelTrophy rarity={cert.rarity} className="w-11 h-11" />
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-1 -skew-x-12 border-2 border-[#141218] ${style.badge}`}
                    >
                      <span className="inline-block skew-x-12">{cert.rarity}</span>
                    </span>
                    <span className="font-[family-name:var(--font-pixel)] text-[8px] text-[#141218]/70">
                      {cert.date}
                    </span>
                  </div>
                </div>

                <div className="relative z-10">
                  <div
                    className={`font-[family-name:var(--font-pixel)] text-[8px] tracking-widest mb-1 ${style.accent}`}
                  >
                    ★ {cert.xpReward}
                  </div>
                  <h3 className="font-[family-name:var(--font-tactical)] font-extrabold text-lg text-[#141218] leading-snug group-hover:text-[#2244C8] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-[family-name:var(--font-tactical)] text-xs font-bold text-[#141218]/65 uppercase tracking-wider mt-0.5 mb-3">
                    {cert.issuer}
                  </p>
                  <p className="text-xs sm:text-sm text-[#141218]/85 font-medium leading-relaxed line-clamp-3">
                    {cert.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t-2 border-[#141218]/15 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-pixel)] text-[8px] text-[#141218]/65">
                      ID: {cert.credentialId}
                    </span>
                    <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#FF2E88] group-hover:translate-x-1 transition-transform">
                      INSPECT &gt;
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Explosive RPG Victory-Screen Trophy Inspect Modal (Portaled to body so nothing can overlap it) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCert && (
              <motion.div
                key="trophy-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCert(null)}
                className="fixed inset-0 z-[100] bg-[#141218]/80 backdrop-blur-sm flex items-center justify-center p-4 overscroll-contain"
                role="dialog"
                aria-modal="true"
                aria-labelledby="trophy-modal-title"
              >
                <motion.div
                  key="trophy-modal-card"
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.72, rotate: -5, y: 30 }
                  }
                  animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.85, rotate: 3, y: 20 }
                  }
                  transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFFDF5] text-[#141218] border-4 border-[#141218] clip-modal-angle shadow-[10px_10px_0_#FFE600]"
                >
                  {/* TV Color-Bar Top Trim */}
                  <div className="h-2.5 w-full p4g-tv-bars border-b-2 border-[#141218]" />

                  {/* Header */}
                  <div className="bg-[#141218] text-[#FFFDF5] px-6 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <PixelTrophy rarity={activeCert.rarity} className="w-10 h-10 shrink-0" />
                      <div>
                        <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#FFE600] block">
                          TROPHY UNLOCKED // {activeCert.rarity} TIER
                        </span>
                        <span className="font-[family-name:var(--font-tactical)] text-xs text-[#00D4FF] font-bold tracking-widest">
                          {activeCert.issuer} • {activeCert.date}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        sfx.playSelect();
                        setActiveCert(null);
                      }}
                      aria-label="Close Trophy Modal"
                      className="bg-[#FFE600] text-[#141218] hover:bg-[#FF2E88] hover:text-white border-2 border-[#FFFDF5] p-1.5 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-8 space-y-5 bg-halftone-dark">
                    <div>
                      <h3
                        id="trophy-modal-title"
                        className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#141218] tracking-wider uppercase"
                      >
                        {activeCert.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="bg-[#FFE600] border-2 border-[#141218] text-[#141218] font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-1">
                          {activeCert.xpReward}
                        </span>
                        <span className="bg-[#141218] text-[#00D4FF] font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-1">
                          CREDENTIAL: {activeCert.credentialId}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#141218] font-medium leading-relaxed">
                      {activeCert.summary}
                    </p>

                    <div className="bg-[#FFE600]/25 border-2 border-[#141218] border-l-8 border-l-[#FF2E88] p-4 space-y-2.5">
                      <div className="font-[family-name:var(--font-pixel)] text-[9px] text-[#141218]">
                        VERIFIED COMPETENCIES
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#141218] font-medium">
                        {activeCert.details.map((line, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#FF2E88] font-black">▸</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeCert.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-[family-name:var(--font-tactical)] text-xs font-bold tracking-wider px-3 py-1 bg-[#141218] text-[#FFE600]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#141218]/20">
                      <button
                        type="button"
                        onClick={() => {
                          sfx.playSelect();
                          setActiveCert(null);
                        }}
                        className="font-[family-name:var(--font-pixel)] text-[10px] text-[#141218] hover:bg-[#141218] hover:text-[#FFE600] px-4 py-2.5 border-2 border-[#141218] transition-colors cursor-pointer"
                      >
                        [ CLOSE ]
                      </button>

                      <a
                        href={activeCert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sfx.playSelect()}
                        onMouseEnter={() => sfx.playHover()}
                        className="inline-flex items-center gap-2 bg-[#FF2E88] text-white font-[family-name:var(--font-display)] text-lg tracking-wider px-6 py-2.5 -skew-x-12 border-[3px] border-[#141218] shadow-p4-ink hover:bg-[#00D4FF] hover:text-[#141218] transition-colors"
                      >
                        <span className="skew-x-12">VIEW CREDENTIAL</span>
                        <ExternalLink className="w-4 h-4 skew-x-12" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
};
