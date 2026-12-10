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
          const isRansom = isActive && idx === highlightIndex;
          return (
            <span
              key={idx}
              className={
                isRansom
                  ? 'inline-block bg-white text-[#0A0B10] px-1 -mx-0.5 -rotate-3 font-black'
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
        <div className="relative flex items-center justify-between gap-2 bg-[#0A0B10]/94 backdrop-blur-md border border-white/15 px-3 sm:px-5 py-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.55)] -skew-x-6">
          {/* Crisp Crimson Bottom Edge Accent */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E60012]" />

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
            <span className="inline-flex items-center gap-1.5 bg-[#E60012] text-white font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs px-2.5 py-1.5 border border-white/80 group-hover:bg-[#FF2438] transition-colors">
              <span className="w-2 h-2 bg-[#00D8FF] inline-block animate-pixel-blink" />
              {portfolioData.hud.levelBadge}
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#00D8FF] tracking-widest">
                // {portfolioData.hud.statusText}
              </span>
              <span className="font-[family-name:var(--font-tactical)] text-xs font-bold text-slate-300 tracking-widest mt-1">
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
                  className="relative px-4 py-2 font-[family-name:var(--font-display)] text-base lg:text-lg tracking-wider text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D8FF]"
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="persona-nav-plate"
                      transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                      className={`absolute inset-0 -z-10 clip-p5-tag ${
                        hoveredId === item.id && !isActive
                          ? 'bg-white/12 border border-[#00D8FF]/60 -rotate-1'
                          : 'bg-[#E60012] rotate-1'
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      hoveredId === item.id && !isActive ? 'text-[#00D8FF]' : 'text-white'
                    }`}
                  >
                    {renderRansomLabel(item.label, item.highlightIndex, isActive)}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Unified Utility Toggles (CRT / BGM / SFX) + Mobile Menu */}
          <div className="skew-x-6 flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                onToggleCrt();
              }}
              onMouseEnter={() => sfx.playHover()}
              title="Toggle CRT Scanlines"
              className={`hidden sm:inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] px-2.5 py-2 border transition-all cursor-pointer ${
                crtEnabled
                  ? 'border-[#00D8FF] bg-[#00D8FF]/15 text-[#00D8FF]'
                  : 'border-white/20 bg-[#111420] text-slate-400 hover:border-white/50 hover:text-white'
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
              className={`inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] px-2.5 sm:px-3 py-2 border transition-all cursor-pointer ${
                bgmPlaying
                  ? 'border-[#00D8FF] bg-[#00D8FF]/15 text-[#00D8FF]'
                  : 'border-white/20 bg-[#111420] text-slate-300 hover:border-[#00D8FF]/70 hover:text-[#00D8FF]'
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
              className={`inline-flex items-center gap-1.5 font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] px-2.5 sm:px-3 py-2 border transition-all cursor-pointer ${
                sfxEnabled
                  ? 'border-[#00D8FF] bg-[#00D8FF]/15 text-[#00D8FF]'
                  : 'border-white/20 bg-[#111420] text-slate-300 hover:border-[#00D8FF]/70 hover:text-[#00D8FF]'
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
              className="md:hidden font-[family-name:var(--font-pixel)] text-[10px] px-2.5 py-2 border border-white/25 bg-[#111420] text-white hover:border-[#00D8FF] cursor-pointer"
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
            className="md:hidden mt-2 bg-[#111420]/98 border border-white/20 p-3 shadow-comic-dark flex flex-col gap-2"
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
                      : 'bg-[#161B2C] text-slate-200 hover:text-[#00D8FF]'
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
