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
import { MidnightChannelBg } from './PixelBackgrounds';
import { PixelSkillIcon, PixelStar } from './PixelSprites';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: SkillCategory[] = ['ALL', 'FRONTEND', 'BACKEND', 'DESIGN', 'SYSTEMS'];

function getRadarPoint(index: number, total: number, radius: number, cx: number, cy: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  };
}

/** Segmented 8-Bit EXP Bar — P4G Arcade Level-Up Colors */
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
            ? 'bg-[#FF2E88] border-[#141218]'
            : idx >= 5
              ? 'bg-[#FFE600] border-[#141218]'
              : 'bg-[#00D4FF] border-[#141218]';
        return (
          <span
            key={idx}
            className={`h-3 flex-1 border-2 transition-all duration-100 ${
              isLit ? colorClass : 'bg-[#141218]/15 border-[#141218]/30'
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
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.9, rotate: -2 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{
        type: 'spring',
        stiffness: 340,
        damping: 20,
        delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.28),
      }}
      whileHover={prefersReduced ? undefined : { y: -6, rotate: index % 2 === 0 ? -1 : 1, scale: 1.02 }}
      onMouseEnter={() => sfx.playHover()}
      className="group relative bg-[#FFFDF5] text-[#141218] border-[3px] border-[#141218] p-5 clip-jagged-card shadow-[6px_6px_0_#FFE600] hover:shadow-[8px_8px_0_#00D4FF] transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-[#141218] border-2 border-[#141218] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
            <PixelSkillIcon icon={skill.icon} className="w-7 h-7" />
          </div>
          <div>
            <span className="inline-block bg-[#FFE600] border border-[#141218] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[7px] text-[#141218] tracking-wider">
              {skill.tag}
            </span>
            <h4 className="font-[family-name:var(--font-tactical)] font-extrabold text-base sm:text-lg text-[#141218] tracking-wide leading-tight mt-1">
              {skill.name}
            </h4>
          </div>
        </div>

        <span className="bg-[#FF2E88] text-white border-2 border-[#141218] font-[family-name:var(--font-pixel)] text-[9px] px-2 py-1 -skew-x-12 shrink-0">
          <span className="inline-block skew-x-12">LV.{skill.level}</span>
        </span>
      </div>

      <p className="text-xs sm:text-sm text-[#141218]/85 font-medium leading-relaxed mb-4">
        {skill.description}
      </p>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-[family-name:var(--font-pixel)] text-[8px] text-[#141218]">
          <span>EXP GAUGE</span>
          <span className="text-[#2244C8]">{skill.exp} / 100</span>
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
  const radarInView = useInView(radarContainerRef, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<SkillCategory>('ALL');
  const [selectedStat, setSelectedStat] = useState<RadarStat>(
    portfolioData.capabilities.radarStats[0],
  );
  const [radarProgress, setRadarProgress] = useState(prefersReduced ? 1 : 0);

  const { capabilities } = portfolioData;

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

  useEffect(() => {
    if (!radarInView) return;
    if (prefersReduced) {
      setRadarProgress(1);
      return;
    }
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: 1,
      duration: 1.15,
      ease: 'elastic.out(1, 0.6)',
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
      className="relative isolate py-20 lg:py-28 overflow-hidden text-[#FFFDF5]"
    >
      {/* Animated Pixelated Midnight Channel TV World Background */}
      <MidnightChannelBg />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Explosive P4G Section Banner */}
        <div ref={bannerRef} className="mb-12 lg:mb-16">
          <div className="relative inline-block bg-[#FFE600] text-[#141218] border-[3px] border-[#141218] px-7 sm:px-10 pt-6 pb-5 clip-p4-banner shadow-[8px_8px_0_#FF2E88]">
            <div className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] text-[#2244C8] tracking-widest mb-1">
              {capabilities.bannerCode}
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl text-[#141218] tracking-wider uppercase drop-shadow-[3px_3px_0_#FFFDF5]">
              {capabilities.bannerTitle}
            </h2>
            <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-extrabold text-[#141218]/90 tracking-[0.18em] uppercase mt-1">
              {capabilities.bannerSub}
            </p>
          </div>
        </div>

        {/* Main Grid: P4G Golden Social Stat Pentagon (Left) + Battle Skill Loadout (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Persona 4 Golden 5-Axis Stat Pentagon */}
          <div
            ref={radarContainerRef}
            className="lg:col-span-5 bg-[#141218] border-[3px] border-[#FFE600] p-6 clip-jagged-card shadow-[8px_8px_0_#00D4FF]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#FFE600]/40 pb-3 mb-4">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-wider text-[#FFE600]">
                  {capabilities.radarTitle}
                </h3>
                <p className="font-[family-name:var(--font-pixel)] text-[8px] text-[#00D4FF] mt-1">
                  {capabilities.radarSubtitle}
                </p>
              </div>
              <PixelStar className="w-6 h-6 shrink-0" color="#FFE600" />
            </div>

            <div className="relative flex justify-center my-2">
              <svg
                viewBox="0 0 400 380"
                className="w-full max-w-[370px] h-auto overflow-visible"
                role="img"
                aria-label="5-Axis Persona 4 Golden Stat Radar Chart"
              >
                <defs>
                  <linearGradient id="p4gRadarFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE600" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0.45" />
                  </linearGradient>
                </defs>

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
                      fill={lvl === 1 ? 'rgba(29,26,75,0.75)' : 'none'}
                      stroke={lvl === 1 ? '#FFE600' : 'rgba(255,253,245,0.22)'}
                      strokeWidth={lvl === 1 ? 2.2 : 1}
                      strokeDasharray={lvl === 1 ? undefined : '4 3'}
                    />
                  );
                })}

                {stats.map((stat, idx) => {
                  const outer = getRadarPoint(idx, stats.length, maxR, cx, cy);
                  return (
                    <line
                      key={stat.axis}
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="rgba(0, 212, 255, 0.35)"
                      strokeWidth="1.2"
                    />
                  );
                })}

                <polygon
                  points={dataPolygonPoints}
                  fill="url(#p4gRadarFill)"
                  stroke="#FFE600"
                  strokeWidth="3"
                />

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
                        r={isSelected ? 7.5 : 5}
                        fill={isSelected ? '#FF2E88' : '#00D4FF'}
                        stroke="#FFFDF5"
                        strokeWidth="2.2"
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-[family-name:var(--font-tactical)] font-bold text-[11px] uppercase tracking-wider"
                        fill={isSelected ? '#FFE600' : '#FFFDF5'}
                      >
                        {stat.axis}
                      </text>
                      <text
                        x={labelPt.x}
                        y={labelPt.y + 13}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-[family-name:var(--font-pixel)] text-[8px]"
                        fill="#00D4FF"
                      >
                        {stat.value}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Stat Inspector Box */}
            <div className="mt-3 bg-[#FFFDF5] text-[#141218] border-[3px] border-[#141218] p-4 shadow-[4px_4px_0_#FF2E88]">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-[family-name:var(--font-display)] text-xl text-[#141218] tracking-wider">
                  {selectedStat.axis}
                </span>
                <span className="bg-[#FFE600] border-2 border-[#141218] text-[#141218] font-[family-name:var(--font-pixel)] text-[9px] px-2 py-1">
                  {selectedStat.rank} // {selectedStat.value}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#141218]/85 font-medium leading-relaxed">
                {selectedStat.description}
              </p>
            </div>
          </div>

          {/* Right: Filterable 8-Bit Skill Loadout Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl tracking-wider text-[#FFE600] drop-shadow-[3px_3px_0_#141218]">
                {capabilities.loadoutTitle}
              </h3>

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
                          ? 'bg-[#FFE600] border-[#141218] text-[#141218] shadow-[3px_3px_0_#FF2E88]'
                          : 'bg-[#141218] border-[#FFFDF5]/40 text-[#FFFDF5] hover:border-[#00D4FF] hover:text-[#00D4FF]'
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
