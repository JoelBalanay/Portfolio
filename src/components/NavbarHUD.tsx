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

  const renderRansomLabel = (label: string, highlightIndex: number, isActive: boolean) => {
    return (
      <span className="inline-flex items-center tracking-wider">
        {label.split('').map((char, idx) => {
          if (char === ' ') {
            return (
              <span key={idx} className="w-1.5 inline-block">
                &nbsp;
              </span>
            );
          }
          const isRansom = isActive && (idx === highlightIndex || idx === highlightIndex + 3);
          return (
            <span
              key={idx}
              className={
                isRansom
                  ? 'inline-block bg-white text-[#0A0A0E] px-1 -mx-0.5 -rotate-6 scale-110 font-black shadow-[2px_2px_0px_#00E5FF]'
                  : 'inline-block'
              }
            >
              {char}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="relative flex items-center justify-between gap-2 bg-[#0A0A0E]/92 backdrop-blur-md border-2 border-white/15 px-3 sm:px-5 py-2.5 shadow-[0_6px_0_#E60012] -skew-x-6">
          {/* Electric cyan top accent trim */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E60012] via-[#00E5FF] to-[#1E6BFF]" />

          {/* Left: Pixel Status Chip */}
          <a
            href="#status"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('status');
            }}
            onMouseEnter={() => sfx.playHover()}
            className="skew-x-6 flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="inline-flex items-center gap-1.5 bg-[#E60012] text-white font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs px-2.5 py-1.5 border-2 border-white shadow-[3px_3px_0_#00E5FF] group-hover:-translate-y-0.5 transition-transform">
              <span className="w-2 h-2 bg-[#00E5FF] inline-block animate-pixel-blink" />
              {portfolioData.hud.levelBadge}
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00E5FF] tracking-widest">
                // {portfolioData.hud.statusText}
              </span>
              <span className="font-[family-name:var(--font-tactical)] text-xs font-bold text-white/80 tracking-widest mt-1">
                {portfolioData.hud.codename}
              </span>
            </div>
          </a>

          {/* Center: Skewed Persona Navigation */}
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
                  className="relative px-4 py-2 font-[family-name:var(--font-display)] text-base lg:text-lg tracking-wider text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="persona-nav-plate"
                      transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                      className={`absolute inset-0 -z-10 clip-p5-tag ${
                        hoveredId === item.id && !isActive
                          ? 'bg-[#00E5FF] shadow-[4px_4px_0_#E60012] -rotate-2'
                          : 'bg-[#E60012] shadow-[4px_4px_0_#00E5FF] rotate-1'
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      hoveredId === item.id && !isActive ? 'text-[#0A0A0E]' : 'text-white'
                    }`}
                  >
                    {renderRansomLabel(item.label, item.highlightIndex, isActive)}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: CRT Toggle + SFX Toggle + Mobile Menu */}
          <div className="skew-x-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                onToggleCrt();
              }}
              onMouseEnter={() => sfx.playHover()}
              title="Toggle CRT Scanlines"
              className={`hidden sm:inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-2 border-2 transition-all cursor-pointer ${
                crtEnabled
                  ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF] shadow-[2px_2px_0_#1E6BFF]'
                  : 'border-white/25 bg-white/5 text-white/60 hover:border-white/60'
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
                  ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF] shadow-[3px_3px_0_#E60012]'
                  : 'border-white/30 bg-[#0B132B] text-white/80 hover:border-[#00E5FF] hover:text-[#00E5FF]'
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
                  ? 'border-[#FFD700] bg-[#FFD700]/15 text-[#FFD700] shadow-[3px_3px_0_#E60012]'
                  : 'border-white/30 bg-[#0B132B] text-white/80 hover:border-[#00E5FF] hover:text-[#00E5FF]'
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
              className="md:hidden font-[family-name:var(--font-pixel)] text-[10px] px-2.5 py-2 border-2 border-[#00E5FF] bg-[#0B132B] text-[#00E5FF] cursor-pointer"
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
            className="md:hidden mt-2 bg-[#0A0A0E]/96 border-2 border-[#00E5FF] p-3 shadow-comic-crimson flex flex-col gap-2"
          >
            {portfolioData.hud.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2 font-[family-name:var(--font-display)] text-lg tracking-wider clip-p5-tag cursor-pointer ${
                    isActive
                      ? 'bg-[#E60012] text-white'
                      : 'bg-[#0B132B] text-white/85 hover:bg-[#00E5FF] hover:text-[#0A0A0E]'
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
