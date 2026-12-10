import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { bgm } from '../utils/bgm';
import { sfx } from '../utils/sfx';
import { PixelMusicIcon, PixelSoundIcon } from './PixelSprites';

interface NavbarHUDProps {
  activeSection: string;
  crtEnabled: boolean;
  onToggleCrt: () => void;
}

export const NavbarHUD: React.FC<NavbarHUDProps> = ({
  activeSection,
  crtEnabled,
  onToggleCrt,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => sfx.isEnabled());
  const [bgmPlaying, setBgmPlaying] = useState<boolean>(() => bgm.isPlaying());
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const unsubSfx = sfx.subscribe(setSfxEnabled);
    const unsubBgm = bgm.subscribe(setBgmPlaying);
    return () => {
      unsubSfx();
      unsubBgm();
    };
  }, []);

  const handleNavClick = (id: string) => {
    sfx.playSelect();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="relative flex items-center justify-between gap-2 bg-[#141218]/96 backdrop-blur-md border-[3px] border-[#141218] px-3 sm:px-5 py-2.5 shadow-[6px_6px_0_#FFE600] -skew-x-6">
          {/* Iconic Persona 4 Golden TV Color-Bar Top Trim */}
          <div className="absolute top-0 left-0 right-0 h-[4px] p4g-tv-bars" />

          {/* Left: P4G Golden Status & Weather Chip */}
          <a
            href="#status"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('status');
            }}
            onMouseEnter={() => sfx.playHover()}
            className="skew-x-6 flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="inline-flex items-center gap-1.5 bg-[#FFE600] text-[#141218] font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs px-2.5 py-1.5 border-2 border-[#141218] shadow-[3px_3px_0_#FF2E88] group-hover:-translate-y-0.5 transition-transform">
              <span className="w-2 h-2 bg-[#4CE64C] border border-[#141218] inline-block animate-pixel-blink" />
              {portfolioData.hud.levelBadge}
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-[family-name:var(--font-pixel)] text-[8px] text-[#FFE600] tracking-widest">
                SUNNY // {portfolioData.hud.statusText}
              </span>
              <span className="font-[family-name:var(--font-tactical)] text-xs font-bold text-[#FFFDF5] tracking-widest mt-1">
                {portfolioData.hud.codename}
              </span>
            </div>
          </a>

          {/* Center: Playful P4G Skewed Navigation */}
          <nav
            aria-label="Primary HUD Navigation"
            className="hidden md:flex items-center gap-1.5 skew-x-6"
            onMouseLeave={() => setHoveredId(null)}
          >
            {portfolioData.hud.navItems.map((item) => {
              const isActive = activeSection === item.id;
              const isHighlighted = hoveredId ? hoveredId === item.id : isActive;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => {
                    setHoveredId(item.id);
                    sfx.playHover();
                  }}
                  className="relative px-4 py-1.5 font-[family-name:var(--font-display)] text-base lg:text-lg tracking-wider cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE600]"
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="p4g-nav-plate"
                      transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                      className={`absolute inset-0 -z-10 clip-p4-tag ${
                        hoveredId === item.id && !isActive
                          ? 'bg-[#00D4FF] -rotate-2'
                          : 'bg-[#FFE600] rotate-1'
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      isHighlighted ? 'text-[#141218]' : 'text-[#FFFDF5]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: CRT / BGM / SFX Retro Arcade Toggles */}
          <div className="skew-x-6 flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                onToggleCrt();
              }}
              onMouseEnter={() => sfx.playHover()}
              title="Toggle CRT Scanlines"
              className={`hidden sm:inline-flex items-center gap-1 font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-2 border-2 transition-all cursor-pointer ${
                crtEnabled
                  ? 'border-[#FFE600] bg-[#FFE600] text-[#141218]'
                  : 'border-white/30 bg-[#211E2B] text-[#FFFDF5]/80 hover:border-[#FFE600] hover:text-[#FFE600]'
              }`}
            >
              CRT:{crtEnabled ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                void bgm.toggle();
              }}
              onMouseEnter={() => sfx.playHover()}
              aria-pressed={bgmPlaying}
              title="Toggle Background Music"
              className={`inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] px-2.5 sm:px-3 py-2 border-2 transition-all cursor-pointer ${
                bgmPlaying
                  ? 'border-[#00D4FF] bg-[#00D4FF] text-[#141218] shadow-[2px_2px_0_#FFE600]'
                  : 'border-white/30 bg-[#211E2B] text-[#FFFDF5] hover:border-[#00D4FF] hover:text-[#00D4FF]'
              }`}
            >
              <PixelMusicIcon playing={bgmPlaying} className="w-3.5 h-3.5" />
              <span>BGM:{bgmPlaying ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => sfx.toggle()}
              onMouseEnter={() => sfx.playHover()}
              aria-pressed={sfxEnabled}
              title="Toggle 8-Bit Sound Effects"
              className={`inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] px-2.5 sm:px-3 py-2 border-2 transition-all cursor-pointer ${
                sfxEnabled
                  ? 'border-[#4CE64C] bg-[#4CE64C] text-[#141218] shadow-[2px_2px_0_#FFE600]'
                  : 'border-white/30 bg-[#211E2B] text-[#FFFDF5] hover:border-[#4CE64C] hover:text-[#4CE64C]'
              }`}
            >
              <PixelSoundIcon muted={!sfxEnabled} className="w-3.5 h-3.5" />
              <span>SFX:{sfxEnabled ? 'ON' : 'OFF'}</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                setMobileOpen((v) => !v);
              }}
              className="md:hidden font-[family-name:var(--font-pixel)] text-[10px] px-2.5 py-2 border-2 border-[#FFE600] bg-[#FFE600] text-[#141218] cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? 'X' : 'MENU'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 bg-[#141218] border-[3px] border-[#FFE600] p-3 shadow-p4-ink flex flex-col gap-2"
          >
            {portfolioData.hud.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2 font-[family-name:var(--font-display)] text-lg tracking-wider clip-p4-tag cursor-pointer ${
                    isActive
                      ? 'bg-[#FFE600] text-[#141218]'
                      : 'bg-[#211E2B] text-[#FFFDF5] hover:bg-[#00D4FF] hover:text-[#141218]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </div>
    </header>
  );
};
