import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { sfx } from '../utils/sfx';
import { InabaDaylightBg } from './PixelBackgrounds';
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
      className="relative isolate pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden text-[#141218]"
    >
      {/* Animated Pixelated Inaba Sunshine Daylight Background */}
      <InabaDaylightBg />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Persona 4 Golden Status Sticker */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -60, rotate: -6 }}
          animate={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 mb-6 bg-[#141218] text-[#FFE600] px-4 py-2 border-[3px] border-[#141218] shadow-[5px_5px_0_#FFFDF5]"
        >
          <PixelStar className="w-4 h-4" color="#FFE600" />
          <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs tracking-wider">
            PARTY LEADER // {hero.codename}
          </span>
        </motion.div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Kinetic P4G Pop Title + Quick Stats + CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.18 }}
              className="relative"
            >
              <div className="inline-block bg-[#FFFDF5] border-2 border-[#141218] px-3 py-1 mb-3 shadow-[3px_3px_0_#141218] -rotate-1">
                <p className="font-[family-name:var(--font-tactical)] text-xs sm:text-sm font-extrabold text-[#141218] tracking-[0.18em] uppercase">
                  {hero.roleTag}
                </p>
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl xl:text-8xl leading-[0.94] tracking-wide uppercase">
                <span className="inline-block text-[#141218] drop-shadow-[5px_5px_0_#FFFDF5] -rotate-1">
                  {hero.firstName}
                </span>{' '}
                <span className="inline-block bg-[#141218] text-[#FFE600] px-4 py-1 border-[3px] border-[#141218] shadow-[7px_7px_0_#FF2E88] rotate-1">
                  {hero.lastName}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="text-base sm:text-lg font-medium text-[#141218]/90 bg-[#FFFDF5]/90 border-[3px] border-[#141218] p-4 shadow-p4-ink max-w-2xl leading-relaxed"
            >
              {hero.tagline}
            </motion.p>

            {/* RPG Quick Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.36 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1"
            >
              {hero.quickStats.map((stat, idx) => {
                const tagColors = [
                  'bg-[#FF2E88] text-white',
                  'bg-[#00D4FF] text-[#141218]',
                  'bg-[#4CE64C] text-[#141218]',
                ];
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={prefersReduced ? undefined : { y: -5, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                    onMouseEnter={() => sfx.playHover()}
                    className="bg-[#FFFDF5] border-[3px] border-[#141218] p-3.5 shadow-p4-ink transition-transform"
                  >
                    <span
                      className={`inline-block font-[family-name:var(--font-pixel)] text-[8px] px-2 py-0.5 border border-[#141218] ${tagColors[idx % tagColors.length]}`}
                    >
                      {stat.label}
                    </span>
                    <div className="font-[family-name:var(--font-tactical)] font-extrabold text-sm sm:text-base text-[#141218] mt-2 tracking-wide">
                      {stat.value}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Explosive RPG Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.44 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href={hero.primaryCta.href}
                whileHover={prefersReduced ? undefined : { scale: 1.04, y: -3 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                onClick={() => sfx.playSelect()}
                onMouseEnter={() => sfx.playHover()}
                className="group relative inline-flex items-center gap-2 bg-[#141218] text-[#FFE600] font-[family-name:var(--font-display)] text-xl tracking-wider px-7 py-3.5 -skew-x-12 border-[3px] border-[#141218] shadow-[6px_6px_0_#FF2E88] hover:bg-[#FF2E88] hover:text-white transition-colors"
              >
                <span className="skew-x-12">{hero.primaryCta.label}</span>
                <span className="skew-x-12 font-[family-name:var(--font-pixel)] text-xs group-hover:translate-x-1 transition-transform">
                  &gt;&gt;
                </span>
              </motion.a>

              <motion.a
                href={hero.secondaryCta.href}
                whileHover={prefersReduced ? undefined : { scale: 1.04, y: -3 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                onClick={() => sfx.playSelect()}
                onMouseEnter={() => sfx.playHover()}
                className="inline-flex items-center gap-2 bg-[#FFFDF5] text-[#141218] font-[family-name:var(--font-display)] text-xl tracking-wider px-7 py-3.5 -skew-x-12 border-[3px] border-[#141218] shadow-[6px_6px_0_#00D4FF] hover:bg-[#00D4FF] transition-colors"
              >
                <span className="skew-x-12">{hero.secondaryCta.label}</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Playful P4G 8-Bit Avatar Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.78, rotate: 6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.2 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              onMouseEnter={() => sfx.playHover()}
              style={{ perspective: 900 }}
              className="relative w-full max-w-sm"
            >
              {/* Playful Backing Stickers */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-24 h-24 bg-[#00D4FF] border-[3px] border-[#141218] rotate-6 -z-10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 w-36 h-28 bg-[#FF2E88] border-[3px] border-[#141218] -rotate-3 -z-10"
              />

              <motion.div
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="relative bg-[#FFFDF5] border-[3px] border-[#141218] p-5 clip-jagged-card shadow-p4-ink-lg"
              >
                {/* P4G Color Bar Top Strip */}
                <div className="h-2 w-full p4g-tv-bars border border-[#141218] mb-3" />

                {/* Card Header Strip */}
                <div className="flex items-center justify-between border-b-2 border-[#141218] pb-2.5 mb-4">
                  <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#141218]">
                    {hero.avatarCaption}
                  </span>
                  <span className="bg-[#FFE600] border-2 border-[#141218] text-[#141218] font-[family-name:var(--font-pixel)] text-[8px] px-2 py-0.5">
                    LVL 99
                  </span>
                </div>

                {/* Tightly Cropped 8-Bit Avatar Portrait */}
                <div className="relative mx-auto w-52 h-52 sm:w-56 sm:h-56 bg-[#141218] border-[3px] border-[#141218] p-1 shadow-[5px_5px_0_#00D4FF] overflow-hidden flex items-center justify-center">
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 w-full h-full"
                  >
                    <PixelAvatar className="w-full h-full" />
                  </motion.div>
                  <span className="absolute top-2 left-2 z-20 bg-[#FFE600] border border-[#141218] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[7px] text-[#141218]">
                    P4G
                  </span>
                  <span className="absolute bottom-2 right-2 z-20 bg-[#141218] px-1.5 py-0.5 font-[family-name:var(--font-pixel)] text-[7px] text-[#FFE600]">
                    8-BIT
                  </span>
                </div>

                {/* Classic P4G RPG HP / SP Bars */}
                <div className="mt-5 space-y-2.5">
                  <div>
                    <div className="flex justify-between font-[family-name:var(--font-pixel)] text-[9px] mb-1 text-[#141218]">
                      <span className="text-[#FF2E88]">HP</span>
                      <span>
                        {hero.hp.current} / {hero.hp.max}
                      </span>
                    </div>
                    <div className="h-3.5 bg-[#141218] p-0.5">
                      <div
                        className="h-full bg-[#4CE64C]"
                        style={{ width: `${hpPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-[family-name:var(--font-pixel)] text-[9px] mb-1 text-[#141218]">
                      <span className="text-[#2244C8]">SP</span>
                      <span>
                        {hero.sp.current} / {hero.sp.max}
                      </span>
                    </div>
                    <div className="h-3.5 bg-[#141218] p-0.5">
                      <div
                        className="h-full bg-[#00D4FF]"
                        style={{ width: `${spPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ABOUT ME & HOBBIES CARD */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, rotate: -1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="mt-14 lg:mt-16 relative"
        >
          <div className="inline-flex items-center gap-2 bg-[#141218] text-[#FFE600] font-[family-name:var(--font-display)] text-xl sm:text-2xl tracking-wider px-6 py-1.5 -skew-x-12 border-[3px] border-[#141218] shadow-[4px_4px_0_#FF2E88] mb-[-14px] ml-4 relative z-10">
            <span className="inline-block skew-x-12">{hero.loreTitle}</span>
          </div>

          <div className="bg-[#FFFDF5] border-[3px] border-[#141218] p-6 sm:p-8 clip-jagged-card shadow-p4-ink-lg space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[#141218] leading-relaxed text-sm sm:text-base font-medium">
              {hero.loreParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`relative pl-4 border-l-4 ${
                    idx === 0 ? 'border-[#FF2E88]' : 'border-[#00D4FF]'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Hobbies Strip: Favorite Game, Games Playlist & MyAnimeList */}
            <div className="pt-5 border-t-2 border-[#141218]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 bg-[#FFE600] text-[#141218] font-[family-name:var(--font-pixel)] text-[9px] px-3 py-1.5 -skew-x-12 border-2 border-[#141218] shadow-[3px_3px_0_#141218]">
                    <span className="skew-x-12">FAV GAME // OBSESSED:</span>
                    <span className="skew-x-12 font-black">{hero.favoriteGame.toUpperCase()}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-[family-name:var(--font-pixel)] text-[8px] text-[#FF2E88] mr-1">
                    PLAYLIST:
                  </span>
                  {hero.gamesList.map((game) => (
                    <motion.span
                      key={game}
                      whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
                      onMouseEnter={() => sfx.playHover()}
                      className="font-[family-name:var(--font-tactical)] text-xs font-bold tracking-wide px-2.5 py-1 bg-[#141218] text-[#FFFDF5] border-2 border-[#141218] hover:bg-[#00D4FF] hover:text-[#141218] transition-colors cursor-default"
                    >
                      {game}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.a
                href={hero.malLink.url}
                target="_blank"
                rel="noreferrer"
                whileHover={prefersReduced ? undefined : { scale: 1.05, rotate: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                onClick={() => sfx.playSelect()}
                onMouseEnter={() => sfx.playHover()}
                className="inline-flex items-center gap-2.5 self-start lg:self-center shrink-0 bg-[#2244C8] text-white font-[family-name:var(--font-display)] text-lg tracking-wider px-5 py-2.5 -skew-x-12 border-[3px] border-[#141218] shadow-p4-ink hover:bg-[#FF2E88] transition-colors"
              >
                <span className="skew-x-12 flex flex-col leading-tight">
                  <span className="font-[family-name:var(--font-pixel)] text-[7px] text-[#FFE600]">
                    {hero.malLink.label}
                  </span>
                  <span>{hero.malLink.handle}</span>
                </span>
                <ExternalLink className="w-4 h-4 skew-x-12 shrink-0" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
