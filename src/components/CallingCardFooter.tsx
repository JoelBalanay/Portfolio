import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { PixelMaskBadge, PixelStar } from './PixelSprites';

gsap.registerPlugin(ScrollTrigger);

export const CallingCardFooter: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();
  const { callingCard } = portfolioData;

  useEffect(() => {
    if (prefersReduced || !bannerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { x: -120, opacity: 0, skewX: -16 },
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

  const handleCopyEmail = async () => {
    sfx.playTrophy();
    try {
      await navigator.clipboard.writeText(callingCard.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="calling-card"
      ref={sectionRef}
      className="relative pt-20 pb-14 overflow-hidden border-t-2 border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scroll Cut-In Banner */}
        <div ref={bannerRef} className="mb-12">
          <div className="relative inline-block bg-[#E60012] border-2 border-white px-7 sm:px-10 pt-6 pb-5 clip-slash-banner shadow-[8px_8px_0_#00E5FF]">
            <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#FFD700] tracking-widest mb-1">
              {callingCard.bannerCode}
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-white tracking-wider uppercase drop-shadow-[4px_4px_0_#0A0A0E]">
              {callingCard.bannerTitle}
            </h2>
            <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-bold text-white/90 tracking-[0.2em] uppercase mt-1">
              {callingCard.bannerSub}
            </p>
          </div>
        </div>

        {/* Split Layout: Persona 5 Calling Card (Left) + P3R Terminal Channels (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Persona 5 Stylized Calling Card */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, rotate: -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="lg:col-span-7 relative bg-[#E60012] border-4 border-white p-6 sm:p-9 clip-calling-card shadow-[10px_10px_0_#00E5FF] bg-halftone"
          >
            {/* Top Emblem Row */}
            <div className="flex items-center justify-between gap-4 border-b-2 border-white/40 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="bg-[#0A0A0E] p-2 border-2 border-white -rotate-3">
                  <PixelMaskBadge className="w-11 h-7" />
                </div>
                <span className="font-[family-name:var(--font-pixel)] text-[10px] text-white tracking-widest">
                  OFFICIAL NOTICE
                </span>
              </div>
              <PixelStar className="w-6 h-6" color="#FFD700" />
            </div>

            {/* Ransom-style Heading */}
            <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl tracking-wider uppercase leading-tight mb-4">
              <span className="bg-[#0A0A0E] text-white px-3 py-1 inline-block -rotate-1 shadow-[4px_4px_0_#FFFFFF]">
                {callingCard.cardHeading}
              </span>
            </h3>

            <p className="text-sm sm:text-base text-white font-medium leading-relaxed bg-[#0A0A0E]/85 p-4 border-l-4 border-[#FFD700]">
              {callingCard.cardBody}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-display)] text-2xl text-white tracking-widest drop-shadow-[3px_3px_0_#0A0A0E]">
                {callingCard.signature}
              </span>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${callingCard.email}`}
                  onClick={() => sfx.playSelect()}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center gap-2 bg-white text-[#0A0A0E] font-[family-name:var(--font-display)] text-lg tracking-wider px-5 py-2.5 -skew-x-12 shadow-[4px_4px_0_#0A0A0E] hover:bg-[#FFD700] transition-colors"
                >
                  <Send className="w-4 h-4 skew-x-12" />
                  <span className="skew-x-12">DISPATCH EMAIL</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center gap-2 bg-[#0A0A0E] text-[#00E5FF] font-[family-name:var(--font-pixel)] text-[9px] px-4 py-2.5 -skew-x-12 border-2 border-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0A0A0E] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 skew-x-12" />
                      <span className="skew-x-12">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 skew-x-12" />
                      <span className="skew-x-12">COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Persona 3 Reload Tactical Terminal Links */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.1 }}
            className="lg:col-span-5 bg-[#0B132B]/95 border-2 border-[#00E5FF] p-6 clip-jagged-card shadow-[8px_8px_0_#E60012] flex flex-col justify-between bg-halftone-cyan"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#00E5FF]/35 pb-3 mb-4">
                <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00E5FF]">
                  TACTICAL COMMS TERMINAL
                </span>
                <span className="w-2.5 h-2.5 bg-[#00E5FF] animate-pixel-blink" />
              </div>

              <p className="font-[family-name:var(--font-retro)] text-xl text-[#00E5FF] tracking-wider mb-5">
                {callingCard.terminalPrompt}
              </p>

              <div className="space-y-3">
                {callingCard.socials.map((item) => {
                  const accentClass =
                    item.accent === 'crimson'
                      ? 'border-[#E60012] hover:bg-[#E60012] hover:text-white'
                      : item.accent === 'cyan'
                        ? 'border-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0A0A0E]'
                        : item.accent === 'gold'
                          ? 'border-[#FFD700] hover:bg-[#FFD700] hover:text-[#0A0A0E]'
                          : 'border-white/50 hover:bg-white hover:text-[#0A0A0E]';

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      onClick={() => sfx.playSelect()}
                      onMouseEnter={() => sfx.playHover()}
                      className={`group flex items-center justify-between gap-3 bg-[#0A0A0E]/90 border-2 ${accentClass} px-4 py-3 -skew-x-6 transition-all`}
                    >
                      <div className="skew-x-6">
                        <div className="font-[family-name:var(--font-pixel)] text-[8px] opacity-75">
                          {item.label}
                        </div>
                        <div className="font-[family-name:var(--font-tactical)] font-bold text-sm sm:text-base mt-0.5">
                          {item.handle}
                        </div>
                      </div>
                      <span className="skew-x-6 font-[family-name:var(--font-pixel)] text-[10px] group-hover:translate-x-1 transition-transform">
                        &gt;&gt;
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 font-[family-name:var(--font-pixel)] text-[8px] text-white/55 flex items-center justify-between">
              <span>SIGNAL: 100%</span>
              <span>PORT: 8080 // 8-BIT</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright / Colophon */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] text-white/55 leading-relaxed">
            {callingCard.footerNote}
          </p>
          <a
            href="#status"
            onClick={() => sfx.playSelect()}
            onMouseEnter={() => sfx.playHover()}
            className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00E5FF] hover:text-[#FFD700] shrink-0"
          >
            ^ BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  );
};
