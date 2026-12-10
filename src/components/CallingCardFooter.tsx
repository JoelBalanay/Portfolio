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
        { x: -100, opacity: 0, skewX: -14 },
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
      className="relative pt-20 pb-14 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Unified Scroll Cut-In Banner */}
        <div ref={bannerRef} className="mb-12">
          <div className="relative inline-block bg-[#E60012] border border-white/80 px-7 sm:px-10 pt-6 pb-5 clip-slash-banner shadow-comic-dark">
            <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-white/90 tracking-widest mb-1">
              {callingCard.bannerCode}
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-white tracking-wider uppercase drop-shadow-[3px_3px_0_#0A0B10]">
              {callingCard.bannerTitle}
            </h2>
            <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-bold text-white/90 tracking-[0.2em] uppercase mt-1">
              {callingCard.bannerSub}
            </p>
          </div>
        </div>

        {/* Split Layout: Persona 5 Calling Card (Left) + Clean Tactical Terminal (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Signature Crimson Calling Card */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, rotate: -1 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.5 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="lg:col-span-7 relative bg-[#D90416] border-2 border-white/90 p-6 sm:p-9 clip-calling-card shadow-[8px_8px_0_#050609] bg-halftone-crimson"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/30 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="bg-[#0A0B10] p-2 border border-white/80 -rotate-2">
                  <PixelMaskBadge className="w-11 h-7" />
                </div>
                <span className="font-[family-name:var(--font-pixel)] text-[10px] text-white tracking-widest">
                  OFFICIAL NOTICE
                </span>
              </div>
              <PixelStar className="w-5 h-5" color="#FFFFFF" />
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl tracking-wider uppercase leading-tight mb-4">
              <span className="bg-[#0A0B10] text-white px-3 py-1 inline-block -rotate-1">
                {callingCard.cardHeading}
              </span>
            </h3>

            <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed bg-[#0A0B10]/85 p-4 border-l-4 border-white">
              {callingCard.cardBody}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-display)] text-2xl text-white tracking-widest drop-shadow-[2px_2px_0_#0A0B10]">
                {callingCard.signature}
              </span>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${callingCard.email}`}
                  onClick={() => sfx.playSelect()}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center gap-2 bg-white text-[#0A0B10] font-[family-name:var(--font-display)] text-lg tracking-wider px-5 py-2.5 -skew-x-12 shadow-[4px_4px_0_#0A0B10] hover:bg-[#00D8FF] transition-colors"
                >
                  <Send className="w-4 h-4 skew-x-12" />
                  <span className="skew-x-12">DISPATCH EMAIL</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center gap-2 bg-[#0A0B10] text-white font-[family-name:var(--font-pixel)] text-[9px] px-4 py-2.5 -skew-x-12 border border-white/70 hover:border-[#00D8FF] hover:text-[#00D8FF] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 skew-x-12 text-[#00D8FF]" />
                      <span className="skew-x-12 text-[#00D8FF]">COPIED!</span>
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

          {/* Cohesive Tactical Comms Terminal */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.1 }}
            className="lg:col-span-5 bg-[#111420] border border-white/15 p-6 clip-jagged-card shadow-comic-dark flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/12 pb-3 mb-4">
                <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00D8FF]">
                  TACTICAL COMMS TERMINAL
                </span>
                <span className="w-2.5 h-2.5 bg-[#00D8FF] animate-pixel-blink" />
              </div>

              <p className="font-[family-name:var(--font-retro)] text-xl text-slate-300 tracking-wider mb-5">
                {callingCard.terminalPrompt}
              </p>

              <div className="space-y-3">
                {callingCard.socials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    onClick={() => sfx.playSelect()}
                    onMouseEnter={() => sfx.playHover()}
                    className="group flex items-center justify-between gap-3 bg-[#161B2C] border border-white/15 hover:border-[#00D8FF]/80 hover:bg-[#00D8FF]/10 px-4 py-3 -skew-x-6 transition-all"
                  >
                    <div className="skew-x-6">
                      <div className="font-[family-name:var(--font-pixel)] text-[8px] text-[#00D8FF]">
                        {item.label}
                      </div>
                      <div className="font-[family-name:var(--font-tactical)] font-bold text-sm sm:text-base text-white mt-0.5">
                        {item.handle}
                      </div>
                    </div>
                    <span className="skew-x-6 font-[family-name:var(--font-pixel)] text-[10px] text-slate-400 group-hover:text-[#00D8FF] group-hover:translate-x-1 transition-all">
                      &gt;&gt;
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/12 font-[family-name:var(--font-pixel)] text-[8px] text-slate-400 flex items-center justify-between">
              <span>SIGNAL: 100%</span>
              <span>PORT: 8080 // 8-BIT</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] text-slate-400 leading-relaxed">
            {callingCard.footerNote}
          </p>
          <a
            href="#status"
            onClick={() => sfx.playSelect()}
            onMouseEnter={() => sfx.playHover()}
            className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00D8FF] hover:text-white shrink-0"
          >
            ^ BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  );
};
