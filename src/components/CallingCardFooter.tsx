import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { InabaSunsetBg } from './PixelBackgrounds';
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
        { x: -120, opacity: 0, rotate: -6 },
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
      className="relative isolate pt-20 pb-14 overflow-hidden text-[#FFFDF5]"
    >
      {/* Animated Pixelated Inaba Sunset Broadcast Background */}
      <InabaSunsetBg />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Explosive P4G Section Banner */}
        <div ref={bannerRef} className="mb-12">
          <div className="relative inline-block bg-[#FFE600] text-[#141218] border-[3px] border-[#141218] px-7 sm:px-10 pt-6 pb-5 clip-p4-banner shadow-[8px_8px_0_#141218]">
            <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#2244C8] tracking-widest mb-1">
              {callingCard.bannerCode}
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-[#141218] tracking-wider uppercase drop-shadow-[3px_3px_0_#FFFDF5]">
              {callingCard.bannerTitle}
            </h2>
            <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-extrabold text-[#141218]/90 tracking-[0.18em] uppercase mt-1">
              {callingCard.bannerSub}
            </p>
          </div>
        </div>

        {/* Split Layout: Vibrant P4G Golden Broadcast Card + Retro Comms Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Golden Broadcast Calling Card */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 32, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="lg:col-span-7 relative bg-[#FFE600] text-[#141218] border-4 border-[#141218] p-6 sm:p-9 clip-jagged-card shadow-[10px_10px_0_#141218] bg-halftone-dark"
          >
            {/* TV Color Bar Strip */}
            <div className="h-2.5 w-full p4g-tv-bars border-2 border-[#141218] mb-5" />

            <div className="flex items-center justify-between gap-4 border-b-2 border-[#141218]/30 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="bg-[#141218] p-2 border-2 border-[#141218] -rotate-2">
                  <PixelMaskBadge className="w-11 h-7" />
                </div>
                <span className="font-[family-name:var(--font-pixel)] text-[10px] text-[#141218] tracking-widest">
                  MIDNIGHT BROADCAST
                </span>
              </div>
              <PixelStar className="w-6 h-6" color="#FF2E88" />
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl tracking-wider uppercase leading-tight mb-4">
              <span className="bg-[#141218] text-[#FFE600] px-3 py-1 inline-block -rotate-1 shadow-[4px_4px_0_#FF2E88]">
                {callingCard.cardHeading}
              </span>
            </h3>

            <p className="text-sm sm:text-base text-[#141218] font-semibold leading-relaxed bg-[#FFFDF5] p-4 border-[3px] border-[#141218] shadow-[4px_4px_0_#141218]">
              {callingCard.cardBody}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-display)] text-2xl text-[#141218] tracking-widest drop-shadow-[2px_2px_0_#FFFDF5]">
                {callingCard.signature}
              </span>

              <div className="flex flex-wrap gap-3">
                <motion.a
                  href={`mailto:${callingCard.email}`}
                  whileHover={prefersReduced ? undefined : { scale: 1.05, y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  onClick={() => sfx.playSelect()}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center gap-2 bg-[#141218] text-[#FFE600] font-[family-name:var(--font-display)] text-lg tracking-wider px-5 py-2.5 -skew-x-12 border-2 border-[#141218] shadow-[4px_4px_0_#FF2E88] hover:bg-[#FF2E88] hover:text-white transition-colors"
                >
                  <Send className="w-4 h-4 skew-x-12" />
                  <span className="skew-x-12">DISPATCH EMAIL</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center gap-2 bg-[#FFFDF5] text-[#141218] font-[family-name:var(--font-pixel)] text-[9px] px-4 py-2.5 -skew-x-12 border-2 border-[#141218] shadow-[4px_4px_0_#141218] hover:bg-[#00D4FF] transition-colors cursor-pointer"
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

          {/* Retro RPG Comms Terminal */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
            className="lg:col-span-5 bg-[#141218] border-4 border-[#141218] p-6 clip-jagged-card shadow-[8px_8px_0_#00D4FF] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#FFE600]/40 pb-3 mb-4">
                <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#FFE600]">
                  SOCIAL LINKS // COMMS
                </span>
                <span className="w-2.5 h-2.5 bg-[#4CE64C] animate-pixel-blink" />
              </div>

              <p className="font-[family-name:var(--font-retro)] text-xl text-[#00D4FF] tracking-wider mb-5">
                {callingCard.terminalPrompt}
              </p>

              <div className="space-y-3">
                {callingCard.socials.map((item, idx) => {
                  const hoverBgs = [
                    'hover:bg-[#FFE600] hover:text-[#141218]',
                    'hover:bg-[#00D4FF] hover:text-[#141218]',
                    'hover:bg-[#4CE64C] hover:text-[#141218]',
                    'hover:bg-[#FF2E88] hover:text-white',
                  ];
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      onClick={() => sfx.playSelect()}
                      onMouseEnter={() => sfx.playHover()}
                      className={`group flex items-center justify-between gap-3 bg-[#211E2B] text-[#FFFDF5] border-2 border-[#FFFDF5]/25 px-4 py-3 -skew-x-6 transition-all ${hoverBgs[idx % hoverBgs.length]}`}
                    >
                      <div className="skew-x-6">
                        <div className="font-[family-name:var(--font-pixel)] text-[8px] opacity-80">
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

            <div className="mt-6 pt-4 border-t border-white/15 font-[family-name:var(--font-pixel)] text-[8px] text-[#FFE600]/80 flex items-center justify-between">
              <span>SOCIAL LINK: MAX</span>
              <span>INABA // 8-BIT</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-14 pt-6 border-t-2 border-[#141218]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] text-[#FFFDF5] bg-[#141218]/80 px-3 py-1.5 leading-relaxed">
            {callingCard.footerNote}
          </p>
          <a
            href="#status"
            onClick={() => sfx.playSelect()}
            onMouseEnter={() => sfx.playHover()}
            className="font-[family-name:var(--font-pixel)] text-[9px] bg-[#FFE600] text-[#141218] border-2 border-[#141218] px-3 py-1.5 shadow-[3px_3px_0_#141218] hover:bg-[#00D4FF] shrink-0"
          >
            ^ BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  );
};
