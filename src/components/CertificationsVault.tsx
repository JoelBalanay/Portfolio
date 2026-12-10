import React, { useEffect, useRef, useState } from 'react';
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
import { PixelStar, PixelTrophy } from './PixelSprites';

gsap.registerPlugin(ScrollTrigger);

const rarityStyles: Record<
  TrophyRarity,
  { badge: string; border: string; shadow: string; glow: string }
> = {
  PLATINUM: {
    badge: 'bg-[#00E5FF] text-[#0A0A0E]',
    border: 'border-[#00E5FF]',
    shadow: 'shadow-[6px_6px_0_#1E6BFF] hover:shadow-[8px_8px_0_#00E5FF]',
    glow: 'from-[#00E5FF]/20 to-transparent',
  },
  GOLD: {
    badge: 'bg-[#FFD700] text-[#0A0A0E]',
    border: 'border-[#FFD700]',
    shadow: 'shadow-[6px_6px_0_#E60012] hover:shadow-[8px_8px_0_#FFD700]',
    glow: 'from-[#FFD700]/20 to-transparent',
  },
  RARE: {
    badge: 'bg-[#FF1E2D] text-white',
    border: 'border-[#FF1E2D]',
    shadow: 'shadow-[6px_6px_0_#FFFFFF] hover:shadow-[8px_8px_0_#FF1E2D]',
    glow: 'from-[#FF1E2D]/20 to-transparent',
  },
};

export const CertificationsVault: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const prefersReduced = useReducedMotion();
  const { certifications } = portfolioData;

  // GSAP ScrollTrigger Cut-In Banner
  useEffect(() => {
    if (prefersReduced || !bannerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { x: 120, opacity: 0, skewX: 16 },
        {
          x: 0,
          opacity: 1,
          skewX: -6,
          duration: 0.65,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 85%',
            once: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  // Escape key closes modal
  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const openTrophy = (cert: CertificationItem) => {
    sfx.playTrophy();
    setActiveCert(cert);
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle diagonal cobalt backdrop ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] top-1/4 h-72 bg-[#0B132B]/70 -rotate-2 border-y-2 border-[#00E5FF]/20 -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scroll Cut-In Section Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div ref={bannerRef}>
            <div className="relative inline-block bg-[#0B132B] border-2 border-[#FFD700] px-7 sm:px-10 pt-6 pb-5 clip-slash-banner shadow-[8px_8px_0_#E60012]">
              <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#00E5FF] tracking-widest mb-1">
                {certifications.bannerCode}
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-white tracking-wider uppercase drop-shadow-[4px_4px_0_#E60012]">
                {certifications.bannerTitle}
              </h2>
              <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-bold text-[#FFD700] tracking-[0.2em] uppercase mt-1">
                {certifications.bannerSub}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-[#0A0A0E] border-2 border-[#FFD700] px-4 py-2.5 -skew-x-12 shadow-[4px_4px_0_#00E5FF] self-start md:self-auto">
            <PixelStar className="w-4 h-4 skew-x-12" color="#FFD700" />
            <span className="skew-x-12 font-[family-name:var(--font-pixel)] text-[10px] text-[#FFD700]">
              {certifications.trophyCountLabel}
            </span>
          </div>
        </div>

        {/* Trophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.items.map((cert, idx) => {
            const style = rarityStyles[cert.rarity];
            return (
              <motion.button
                key={cert.id}
                type="button"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 30, rotate: -1 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 22,
                  delay: prefersReduced ? 0 : idx * 0.06,
                }}
                whileHover={prefersReduced ? undefined : { y: -6, scale: 1.015 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                onClick={() => openTrophy(cert)}
                onMouseEnter={() => sfx.playHover()}
                className={`group text-left relative bg-[#0A0A0E]/95 border-2 ${style.border} ${style.shadow} p-5 clip-jagged-card transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]`}
              >
                {/* Rarity top gradient wash */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${style.glow} pointer-events-none`}
                />

                <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
                  <div className="w-14 h-14 bg-[#0B132B] border-2 border-white/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <PixelTrophy rarity={cert.rarity} className="w-11 h-11" />
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-1 -skew-x-12 ${style.badge}`}
                    >
                      <span className="inline-block skew-x-12">{cert.rarity}</span>
                    </span>
                    <span className="font-[family-name:var(--font-pixel)] text-[8px] text-white/60">
                      {cert.date}
                    </span>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="font-[family-name:var(--font-pixel)] text-[8px] text-[#FFD700] tracking-widest mb-1">
                    TROPHY UNLOCKED // {cert.xpReward}
                  </div>
                  <h3 className="font-[family-name:var(--font-tactical)] font-bold text-lg text-white leading-snug group-hover:text-[#00E5FF] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-[family-name:var(--font-tactical)] text-xs font-semibold text-white/60 uppercase tracking-wider mt-0.5 mb-3">
                    {cert.issuer}
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-3">
                    {cert.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-pixel)] text-[8px] text-white/55">
                      ID: {cert.credentialId}
                    </span>
                    <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00E5FF] group-hover:translate-x-1 transition-transform">
                      INSPECT &gt;
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Persona-Style Angled Trophy Inspect Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            key="trophy-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trophy-modal-title"
          >
            <motion.div
              key="trophy-modal-card"
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.85, rotate: -3, y: 24 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, rotate: 2, y: 18 }
              }
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#0A0A0E] border-2 border-white clip-modal-angle shadow-[10px_10px_0_#E60012] overflow-hidden"
            >
              {/* Angled Top Banner */}
              <div className="bg-gradient-to-r from-[#E60012] via-[#0B132B] to-[#1E6BFF] px-6 py-4 border-b-2 border-white/25 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <PixelTrophy rarity={activeCert.rarity} className="w-10 h-10 shrink-0" />
                  <div>
                    <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#FFD700] block">
                      TROPHY INSPECT // {activeCert.rarity} TIER
                    </span>
                    <span className="font-[family-name:var(--font-tactical)] text-xs text-white/90 font-bold tracking-widest">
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
                  className="bg-[#0A0A0E] text-white hover:bg-[#FF1E2D] border-2 border-white p-1.5 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-5 bg-halftone">
                <div>
                  <h3
                    id="trophy-modal-title"
                    className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-white tracking-wider uppercase"
                  >
                    {activeCert.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="bg-[#FFD700] text-[#0A0A0E] font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-1">
                      {activeCert.xpReward}
                    </span>
                    <span className="bg-[#0B132B] border border-[#00E5FF] text-[#00E5FF] font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-1">
                      CREDENTIAL: {activeCert.credentialId}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {activeCert.summary}
                </p>

                <div className="bg-[#0B132B]/90 border-l-4 border-[#00E5FF] p-4 space-y-2.5">
                  <div className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00E5FF]">
                    VERIFIED COMPETENCIES
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                    {activeCert.details.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#FF1E2D] font-bold">▸</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {activeCert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-[family-name:var(--font-tactical)] text-xs font-bold tracking-wider px-3 py-1 bg-white/10 border border-white/20 text-white"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer Actions */}
                <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => {
                      sfx.playSelect();
                      setActiveCert(null);
                    }}
                    className="font-[family-name:var(--font-pixel)] text-[10px] text-white/75 hover:text-white px-4 py-2.5 border border-white/30 cursor-pointer"
                  >
                    [ CLOSE ]
                  </button>

                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sfx.playSelect()}
                    onMouseEnter={() => sfx.playHover()}
                    className="inline-flex items-center gap-2 bg-[#00E5FF] text-[#0A0A0E] font-[family-name:var(--font-display)] text-lg tracking-wider px-6 py-2.5 -skew-x-12 border-2 border-white shadow-[5px_5px_0_#E60012] hover:bg-[#FFD700] transition-colors"
                  >
                    <span className="skew-x-12">VIEW CREDENTIAL</span>
                    <ExternalLink className="w-4 h-4 skew-x-12" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
