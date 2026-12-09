import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  portfolioData,
  type RadarStat,
  type SkillCategory,
  type SkillLoadoutItem,
} from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { PixelSkillIcon, PixelStar } from './PixelSprites';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: SkillCategory[] = ['ALL', 'FRONTEND', 'BACKEND', 'DESIGN', 'SYSTEMS'];

/** Helper to compute pentagon radar vertex coordinates */
function getRadarPoint(index: number, total: number, radius: number, cx: number, cy: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  };
}

/** Segmented 8-Bit EXP Bar that ticks up rapidly like a post-battle RPG screen */
const SegmentedExpBar: React.FC<{ exp: number; active: boolean }> = ({ exp, active }) => {
  const prefersReduced = useReducedMotion();
  const totalSegments = 10;
  const targetFilled = Math.round((exp / 100) * totalSegments);
  const [filled, setFilled] = useState(prefersReduced ? targetFilled : 0);

  useEffect(() => {
    if (!active) return;
    if (prefersReduced) {
      setFilled(targetFilled);
      return;
    }
    setFilled(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setFilled(current);
      if (current >= targetFilled) {
        window.clearInterval(interval);
      }
    }, 55);
    return () => window.clearInterval(interval);
  }, [active, targetFilled, prefersReduced]);

  return (
    <div className="flex items-center gap-1" aria-label={`EXP ${exp}%`}>
      {Array.from({ length: totalSegments }).map((_, idx) => {
        const isLit = idx < filled;
        const colorClass =
          idx >= 8
            ? 'bg-[#FFD700] border-[#FFD700]'
            : idx >= 5
              ? 'bg-[#00E5FF] border-[#00E5FF]'
              : 'bg-[#FF1E2D] border-[#FF1E2D]';
        return (
          <span
            key={idx}
            className={`h-3 flex-1 border transition-all duration-100 ${
              isLit ? `${colorClass} shadow-[0_0_6px_rgba(0,229,255,0.45)]` : 'bg-white/5 border-white/20'
            }`}
          />
        );
      })}
    </div>
  );
};

const SkillCard: React.FC<{ skill: SkillLoadoutItem; index: number }> = ({ skill, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 24,
        delay: prefersReduced ? 0 : Math.min(index * 0.04, 0.25),
      }}
      whileHover={prefersReduced ? undefined : { y: -5, rotate: -0.6 }}
      onMouseEnter={() => sfx.playHover()}
      className="group relative bg-[#0A0A0E]/95 border-2 border-white/20 hover:border-[#00E5FF] p-5 clip-jagged-card shadow-[5px_5px_0_#E60012] hover:shadow-[6px_6px_0_#00E5FF] transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-[#0B132B] border-2 border-[#00E5FF]/60 flex items-center justify-center shrink-0 group-hover:border-[#FFD700] transition-colors">
            <PixelSkillIcon icon={skill.icon} className="w-7 h-7" />
          </div>
          <div>
            <span className="inline-block font-[family-name:var(--font-pixel)] text-[8px] text-[#00E5FF] tracking-wider">
              {skill.tag}
            </span>
            <h4 className="font-[family-name:var(--font-tactical)] font-bold text-base sm:text-lg text-white tracking-wide leading-tight mt-0.5">
              {skill.name}
            </h4>
          </div>
        </div>

        <span className="bg-[#E60012] text-white font-[family-name:var(--font-pixel)] text-[9px] px-2 py-1 -skew-x-12 shrink-0">
          <span className="inline-block skew-x-12">LV.{skill.level}</span>
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-4">{skill.description}</p>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-[family-name:var(--font-pixel)] text-[8px]">
          <span className="text-[#FFD700]">EXP GAUGE</span>
          <span className="text-white/90">{skill.exp} / 100</span>
        </div>
        <SegmentedExpBar exp={skill.exp} active={inView} />
      </div>
    </motion.div>
  );
};

export const CapabilitiesRadar: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const radarContainerRef = useRef<HTMLDivElement>(null);
  const radarInView = useInView(radarContainerRef, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<SkillCategory>('ALL');
  const [selectedStat, setSelectedStat] = useState<RadarStat>(
    portfolioData.capabilities.radarStats[0],
  );
  const [radarProgress, setRadarProgress] = useState(prefersReduced ? 1 : 0);

  const { capabilities } = portfolioData;

  // GSAP ScrollTrigger Cut-In Section Banner
  useEffect(() => {
    if (prefersReduced || !bannerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { x: -120, opacity: 0, skewX: -18 },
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

  // Animate Radar Chart outward from center on scroll
  useEffect(() => {
    if (!radarInView) return;
    if (prefersReduced) {
      setRadarProgress(1);
      return;
    }
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: 1,
      duration: 1.05,
      ease: 'elastic.out(1, 0.72)',
      onUpdate: () => setRadarProgress(obj.val),
    });
    return () => {
      tween.kill();
    };
  }, [radarInView, prefersReduced]);

  const filteredSkills =
    activeCategory === 'ALL'
      ? capabilities.skills
      : capabilities.skills.filter((s) => s.category === activeCategory);

  // SVG Radar Geometry
  const cx = 200;
  const cy = 190;
  const maxR = 112;
  const levels = [0.25, 0.5, 0.75, 1];
  const stats = capabilities.radarStats;

  const dataPolygonPoints = stats
    .map((stat, idx) => {
      const r = (stat.value / 100) * maxR * radarProgress;
      const pt = getRadarPoint(idx, stats.length, r, cx, cy);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scroll Cut-In Section Banner */}
        <div ref={bannerRef} className="mb-12 lg:mb-16">
          <div className="relative inline-block bg-[#E60012] border-2 border-white px-7 sm:px-10 pt-6 pb-5 clip-slash-banner shadow-[8px_8px_0_#00E5FF]">
            <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#FFD700] tracking-widest mb-1">
              {capabilities.bannerCode}
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-white tracking-wider uppercase drop-shadow-[4px_4px_0_#0A0A0E]">
              {capabilities.bannerTitle}
            </h2>
            <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-bold text-white/90 tracking-[0.2em] uppercase mt-1">
              {capabilities.bannerSub}
            </p>
          </div>
        </div>

        {/* Main Grid: 5-Axis Radar Chart (Left) + Filterable Skill Loadout (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Persona 5-Axis Social Stat Radar */}
          <div
            ref={radarContainerRef}
            className="lg:col-span-5 bg-[#0B132B]/90 border-2 border-[#00E5FF] p-6 clip-jagged-card shadow-[8px_8px_0_#E60012] bg-halftone-cyan"
          >
            <div className="flex items-center justify-between border-b border-[#00E5FF]/30 pb-3 mb-4">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-wider text-white">
                  {capabilities.radarTitle}
                </h3>
                <p className="font-[family-name:var(--font-pixel)] text-[8px] text-[#00E5FF] mt-1">
                  {capabilities.radarSubtitle}
                </p>
              </div>
              <PixelStar className="w-6 h-6 shrink-0" color="#00E5FF" />
            </div>

            {/* Interactive SVG Radar */}
            <div className="relative flex justify-center my-2">
              <svg
                viewBox="0 0 400 380"
                className="w-full max-w-[370px] h-auto overflow-visible"
                role="img"
                aria-label="5-Axis Persona Capability Stat Radar Chart"
              >
                <defs>
                  <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.62" />
                    <stop offset="100%" stopColor="#1E6BFF" stopOpacity="0.32" />
                  </linearGradient>
                  <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Concentric Pentagon Grid */}
                {levels.map((lvl) => {
                  const pts = stats
                    .map((_, idx) => {
                      const p = getRadarPoint(idx, stats.length, maxR * lvl, cx, cy);
                      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                    })
                    .join(' ');
                  return (
                    <polygon
                      key={lvl}
                      points={pts}
                      fill={lvl === 1 ? 'rgba(10,10,14,0.65)' : 'none'}
                      stroke={lvl === 1 ? '#00E5FF' : 'rgba(255,255,255,0.18)'}
                      strokeWidth={lvl === 1 ? 1.8 : 1}
                      strokeDasharray={lvl === 1 ? undefined : '4 3'}
                    />
                  );
                })}

                {/* Axis Spokes */}
                {stats.map((stat, idx) => {
                  const outer = getRadarPoint(idx, stats.length, maxR, cx, cy);
                  return (
                    <line
                      key={stat.axis}
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="rgba(0, 229, 255, 0.28)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Animated Stat Polygon */}
                <polygon
                  points={dataPolygonPoints}
                  fill="url(#radarFill)"
                  stroke="#00E5FF"
                  strokeWidth="2.8"
                  filter="url(#cyanGlow)"
                />

                {/* Interactive Vertex Nodes & Labels */}
                {stats.map((stat, idx) => {
                  const r = (stat.value / 100) * maxR * radarProgress;
                  const nodePt = getRadarPoint(idx, stats.length, r, cx, cy);
                  const labelPt = getRadarPoint(idx, stats.length, maxR + 38, cx, cy);
                  const isSelected = selectedStat.axis === stat.axis;

                  return (
                    <g
                      key={stat.axis}
                      className="cursor-pointer"
                      onClick={() => {
                        sfx.playSelect();
                        setSelectedStat(stat);
                      }}
                      onMouseEnter={() => {
                        sfx.playHover();
                        setSelectedStat(stat);
                      }}
                    >
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r={isSelected ? 7 : 5}
                        fill={isSelected ? '#FFD700' : '#FF1E2D'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-[family-name:var(--font-tactical)] font-bold text-[11px] uppercase tracking-wider"
                        fill={isSelected ? '#FFD700' : '#FFFFFF'}
                      >
                        {stat.axis}
                      </text>
                      <text
                        x={labelPt.x}
                        y={labelPt.y + 13}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-[family-name:var(--font-pixel)] text-[8px]"
                        fill="#00E5FF"
                      >
                        {stat.value}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Stat Inspector Box */}
            <div className="mt-3 bg-[#0A0A0E] border-2 border-white/20 p-4 shadow-[4px_4px_0_#00E5FF]">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-[family-name:var(--font-display)] text-xl text-white tracking-wider">
                  {selectedStat.axis}
                </span>
                <span className="bg-[#FFD700] text-[#0A0A0E] font-[family-name:var(--font-pixel)] text-[9px] px-2 py-1">
                  {selectedStat.rank} // {selectedStat.value}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {selectedStat.description}
              </p>
            </div>
          </div>

          {/* Right: Filterable 8-Bit Skill Loadout Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl tracking-wider text-white">
                {capabilities.loadoutTitle}
              </h3>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill category filter">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        sfx.playSelect();
                        setActiveCategory(cat);
                      }}
                      onMouseEnter={() => sfx.playHover()}
                      className={`font-[family-name:var(--font-pixel)] text-[9px] px-3 py-2 -skew-x-12 border-2 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#E60012] border-white text-white shadow-[3px_3px_0_#00E5FF]'
                          : 'bg-[#0B132B] border-white/25 text-white/75 hover:border-[#00E5FF] hover:text-[#00E5FF]'
                      }`}
                    >
                      <span className="inline-block skew-x-12">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => (
                  <SkillCard key={skill.id} skill={skill} index={idx} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
