import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionTransitionProps {
  stageLabel: string;
  title: string;
  callout: string;
  direction?: 'left' | 'right';
}

const TV_BAR_COLORS = [
  '#FFE600',
  '#00D4FF',
  '#4CE64C',
  '#FF2E88',
  '#FF6B1A',
  '#FFFDF5',
];

/**
 * Explosive Persona 4 Golden Scroll Transition between sections:
 * Staggered SMPTE TV Color-Bar wipe + RPG Stage Change Burst triggered on scroll.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  stageLabel,
  title,
  callout,
  direction = 'left',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement[]>([]);
  const badgeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const fromX = direction === 'left' ? -130 : 130;

      gsap.fromTo(
        barsRef.current,
        { xPercent: fromX, opacity: 0.4 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.055,
          ease: 'back.out(1.35)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 92%',
            end: 'top 45%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { scale: 0.45, rotate: direction === 'left' ? -12 : 12, opacity: 0 },
          {
            scale: 1,
            rotate: direction === 'left' ? -2.5 : 2.5,
            opacity: 1,
            duration: 0.55,
            ease: 'elastic.out(1, 0.55)',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [direction, prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative z-20 -my-1 overflow-hidden bg-[#141218] border-y-4 border-[#141218] py-4 sm:py-5 select-none"
    >
      {/* Animated P4G TV Color Bars */}
      <div className="absolute inset-0 flex flex-col justify-between opacity-95">
        {TV_BAR_COLORS.map((color, idx) => (
          <div
            key={color}
            ref={(el) => {
              if (el) barsRef.current[idx] = el;
            }}
            className="h-1/6 w-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      {/* Explosive Center RPG Stage-Change Callout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 flex items-center justify-center">
        <div
          ref={badgeRef}
          className="inline-flex flex-wrap items-center justify-center gap-3 bg-[#141218] border-[3px] border-[#FFFDF5] px-5 sm:px-8 py-2.5 shadow-[6px_6px_0_#FFE600]"
        >
          <motion.span
            animate={prefersReduced ? undefined : { scale: [1, 1.15, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="bg-[#FFE600] text-[#141218] font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] px-2.5 py-1 border-2 border-[#141218]"
          >
            {callout}
          </motion.span>
          <span className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#00D4FF] tracking-widest">
            {stageLabel}
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#FFFDF5] tracking-wider uppercase">
            // {title}
          </span>
        </div>
      </div>
    </div>
  );
};
