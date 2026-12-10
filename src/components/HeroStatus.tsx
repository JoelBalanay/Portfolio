import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { PixelAvatar, PixelStar } from './PixelSprites';

export const HeroStatus: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const { hero } = portfolioData;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 12,
      rotateY: x * 14,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const hpPct = Math.round((hero.hp.current / hero.hp.max) * 100);
  const spPct = Math.round((hero.sp.current / hero.sp.max) * 100);

  return (
    <section
      id="status"
      className="relative pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden"
    >
      {/* Background Diagonal Persona Slash Geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-[-15%] w-[65%] h-[115%] bg-[#0B132B]/70 -skew-x-12 border-l-4 border-[#00E5FF]/50 bg-halftone-cyan -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-10%] w-[50%] h-40 bg-[#E60012]/20 -rotate-6 -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Protagonist Status Tag */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 mb-6 bg-[#E60012] px-4 py-1.5 -skew-x-12 shadow-[4px_4px_0_#FFFFFF]"
        >
          <PixelStar className="w-4 h-4 skew-x-12" color="#FFD700" />
          <span className="skew-x-12 font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-white tracking-wider">
            PROTAGONIST STATUS // {hero.codename}
          </span>
        </motion.div>

        {/* Diagonal Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Kinetic Hero Title + Quick Stats + CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 28, skewX: -6 }}
              animate={{ opacity: 1, y: 0, skewX: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
              className="relative"
            >
              <p className="font-[family-name:var(--font-tactical)] text-sm sm:text-base font-bold text-[#00E5FF] tracking-[0.22em] uppercase mb-2 skew-x-6">
                {hero.roleTag}
              </p>

              <h1 className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl xl:text-8xl leading-[0.92] tracking-wide uppercase">
                <span className="inline-block text-white drop-shadow-[6px_6px_0_#E60012]">
                  {hero.firstName}
                </span>{' '}
                <span className="inline-block bg-white text-[#0A0A0E] px-4 py-1 shadow-[6px_6px_0_#00E5FF] rotate-1">
                  {hero.lastName}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed"
            >
              {hero.tagline}
            </motion.p>

            {/* RPG Quick Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
            >
              {hero.quickStats.map((stat) => {
                const accentBorder =
                  stat.accent === 'crimson'
                    ? 'border-[#E60012] shadow-[4px_4px_0_#E60012]'
                    : stat.accent === 'cyan'
                      ? 'border-[#00E5FF] shadow-[4px_4px_0_#00E5FF]'
                      : 'border-[#FFD700] shadow-[4px_4px_0_#FFD700]';
                const labelColor =
                  stat.accent === 'crimson'
                    ? 'text-[#FF1E2D]'
                    : stat.accent === 'cyan'
                      ? 'text-[#00E5FF]'
                      : 'text-[#FFD700]';

                return (
                  <div
                    key={stat.label}
                    onMouseEnter={() => sfx.playHover()}
                    className={`bg-[#0A0A0E]/90 border-2 ${accentBorder} px-4 py-3 -skew-x-6 hover:-translate-y-1 transition-transform`}
                  >
                    <div className="skew-x-6">
                      <div
                        className={`font-[family-name:var(--font-pixel)] text-[9px] tracking-widest ${labelColor}`}
                      >
                        {stat.label}
                      </div>
                      <div className="font-[family-name:var(--font-tactical)] font-bold text-sm sm:text-base text-white mt-1.5 tracking-wide">
                        {stat.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.48 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href={hero.primaryCta.href}
                onClick={() => sfx.playSelect()}
                onMouseEnter={() => sfx.playHover()}
                className="group relative inline-flex items-center gap-2 bg-[#E60012] text-white font-[family-name:var(--font-display)] text-xl tracking-wider px-7 py-3.5 -skew-x-12 border-2 border-white shadow-[6px_6px_0_#00E5FF] hover:bg-[#FF1E2D] hover:-translate-y-1 transition-all"
              >
                <span className="skew-x-12">{hero.primaryCta.label}</span>
                <span className="skew-x-12 font-[family-name:var(--font-pixel)] text-xs group-hover:translate-x-1 transition-transform">
                  &gt;&gt;
                </span>
              </a>

              <a
                href={hero.secondaryCta.href}
                onClick={() => sfx.playSelect()}
                onMouseEnter={() => sfx.playHover()}
                className="inline-flex items-center gap-2 bg-[#0B132B] text-[#00E5FF] font-[family-name:var(--font-display)] text-xl tracking-wider px-7 py-3.5 -skew-x-12 border-2 border-[#00E5FF] shadow-[6px_6px_0_#E60012] hover:bg-[#00E5FF] hover:text-[#0A0A0E] hover:-translate-y-1 transition-all"
              >
                <span className="skew-x-12">{hero.secondaryCta.label}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: 8-Bit Avatar Card framed by P3R Cyan Shards & P5 Crimson Cutouts */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              onMouseEnter={() => sfx.playHover()}
              style={{
                perspective: 900,
              }}
              className="relative w-full max-w-sm"
            >
              {/* Decorative P3R Floating Cyan Glass Shard */}
              <div
                aria-hidden="true"
                className="absolute -top-5 -right-5 w-28 h-28 bg-gradient-to-br from-[#00E5FF]/50 to-[#1E6BFF]/20 border border-[#00E5FF] clip-p3-shard animate-shard-float -z-10"
              />
              {/* Decorative P5 Crimson Jagged Backing */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 w-44 h-36 bg-[#E60012] bg-halftone clip-p5-tag -rotate-3 -z-10"
              />

              <motion.div
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="relative bg-[#0A0A0E] border-2 border-white p-5 clip-jagged-card shadow-[8px_8px_0_#00E5FF]"
              >
                {/* Card Header Strip */}
                <div className="flex items-center justify-between border-b-2 border-white/15 pb-3 mb-4">
                  <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00E5FF]">
                    {hero.avatarCaption}
                  </span>
                  <span className="bg-[#FFD700] text-[#0A0A0E] font-[family-name:var(--font-pixel)] text-[8px] px-2 py-0.5">
                    MAX SYNC
                  </span>
                </div>

                {/* Avatar Frame */}
                <div className="relative mx-auto w-52 h-52 sm:w-56 sm:h-56 bg-[#0B132B] border-4 border-[#00E5FF] p-1 shadow-[6px_6px_0_#E60012] overflow-hidden flex items-center justify-center">
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 w-full h-full"
                  >
                    <PixelAvatar className="w-full h-full" />
                  </motion.div>
                  {/* Corner Pixel Markers */}
                  <span className="absolute top-2 left-2 z-20 bg-[#0A0A0E]/85 px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[7px] text-[#FFD700]">
                    P5×P3R
                  </span>
                  <span className="absolute bottom-2 right-2 z-20 bg-[#0A0A0E]/85 px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[7px] text-[#00E5FF]">
                    8-BIT
                  </span>
                </div>

                {/* RPG HP / SP Bars */}
                <div className="mt-5 space-y-2.5">
                  <div>
                    <div className="flex justify-between font-[family-name:var(--font-pixel)] text-[9px] mb-1">
                      <span className="text-[#FF1E2D]">HP</span>
                      <span className="text-white">
                        {hero.hp.current} / {hero.hp.max}
                      </span>
                    </div>
                    <div className="h-3 bg-white/10 border border-white/25 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-[#E60012] to-[#FF1E2D]"
                        style={{ width: `${hpPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-[family-name:var(--font-pixel)] text-[9px] mb-1">
                      <span className="text-[#00E5FF]">SP</span>
                      <span className="text-white">
                        {hero.sp.current} / {hero.sp.max}
                      </span>
                    </div>
                    <div className="h-3 bg-white/10 border border-white/25 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-[#1E6BFF] to-[#00E5FF]"
                        style={{ width: `${spPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Character Lore / About Me Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          className="mt-14 lg:mt-16 relative"
        >
          <div className="inline-block bg-white text-[#0A0A0E] font-[family-name:var(--font-display)] text-lg sm:text-xl tracking-wider px-5 py-1.5 -skew-x-12 shadow-[4px_4px_0_#E60012] mb-[-12px] ml-4 relative z-10">
            <span className="inline-block skew-x-12">{hero.loreTitle}</span>
          </div>

          <div className="bg-[#0B132B]/90 border-2 border-[#00E5FF]/60 p-6 sm:p-8 clip-jagged-card shadow-[8px_8px_0_#E60012] bg-halftone space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/85 leading-relaxed text-sm sm:text-base">
              {hero.loreParagraphs.map((para, idx) => (
                <p key={idx} className="relative pl-4 border-l-4 border-[#00E5FF]">
                  {para}
                </p>
              ))}
            </div>

            {/* Hobbies Strip: Favorite Game, Games I Like & MyAnimeList */}
            <div className="pt-5 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 bg-[#FFD700] text-[#0A0A0E] font-[family-name:var(--font-pixel)] text-[9px] px-3 py-1.5 -skew-x-12 shadow-[3px_3px_0_#E60012]">
                    <span className="skew-x-12">FAV GAME // OBSESSED:</span>
                    <span className="skew-x-12 font-black">{hero.favoriteGame.toUpperCase()}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-[family-name:var(--font-pixel)] text-[8px] text-[#00E5FF] mr-1">
                    PLAYLIST:
                  </span>
                  {hero.gamesList.map((game) => (
                    <span
                      key={game}
                      onMouseEnter={() => sfx.playHover()}
                      className="font-[family-name:var(--font-tactical)] text-xs font-bold tracking-wide px-2.5 py-1 bg-[#0A0A0E]/90 border border-white/25 text-white/90 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors"
                    >
                      {game}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={hero.malLink.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => sfx.playSelect()}
                onMouseEnter={() => sfx.playHover()}
                className="inline-flex items-center gap-2.5 self-start lg:self-center shrink-0 bg-[#1E6BFF] text-white font-[family-name:var(--font-display)] text-lg tracking-wider px-5 py-2.5 -skew-x-12 border-2 border-white shadow-[5px_5px_0_#00E5FF] hover:bg-[#00E5FF] hover:text-[#0A0A0E] transition-colors"
              >
                <span className="skew-x-12 flex flex-col leading-tight">
                  <span className="font-[family-name:var(--font-pixel)] text-[7px] opacity-90">
                    {hero.malLink.label}
                  </span>
                  <span>{hero.malLink.handle}</span>
                </span>
                <ExternalLink className="w-4 h-4 skew-x-12 shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
