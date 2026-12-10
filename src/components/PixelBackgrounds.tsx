import React from 'react';

/** 8-Bit Pixel Cloud Sprite */
const PixelCloud: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-28 h-14',
  fill = '#FFFDF5',
}) => (
  <svg viewBox="0 0 20 10" fill="none" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="6" y="1" width="6" height="2" fill={fill} />
    <rect x="3" y="3" width="12" height="2" fill={fill} />
    <rect x="1" y="5" width="18" height="3" fill={fill} />
    <rect x="2" y="8" width="16" height="1" fill="#141218" opacity="0.22" />
  </svg>
);

/** 8-Bit Retro CRT TV Sprite (Persona 4 Midnight Channel) */
const PixelTVSprite: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 18 18" fill="none" className={`pixel-art ${className}`} aria-hidden="true">
    {/* Rabbit-ear antennas */}
    <rect x="5" y="1" width="1" height="2" fill="#FFE600" />
    <rect x="6" y="3" width="1" height="1" fill="#FFE600" />
    <rect x="12" y="1" width="1" height="2" fill="#00D4FF" />
    <rect x="11" y="3" width="1" height="1" fill="#00D4FF" />
    {/* TV Casing */}
    <rect x="2" y="4" width="14" height="11" fill="#141218" />
    <rect x="3" y="5" width="12" height="9" fill="#3B359E" />
    {/* Color-bar screen */}
    <rect x="4" y="6" width="2" height="7" fill="#FFE600" />
    <rect x="6" y="6" width="2" height="7" fill="#00D4FF" />
    <rect x="8" y="6" width="2" height="7" fill="#4CE64C" />
    <rect x="10" y="6" width="2" height="7" fill="#FF2E88" />
    {/* Knobs */}
    <rect x="13" y="7" width="1" height="1" fill="#FFFDF5" />
    <rect x="13" y="9" width="1" height="1" fill="#FFE600" />
    {/* Stand */}
    <rect x="4" y="15" width="2" height="2" fill="#141218" />
    <rect x="12" y="15" width="2" height="2" fill="#141218" />
  </svg>
);

/** 8-Bit Pixel Tarot Card Sprite (Velvet Room / P4G Arcana) */
const PixelTarotCard: React.FC<{ className?: string }> = ({ className = 'w-10 h-14' }) => (
  <svg viewBox="0 0 10 14" fill="none" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="0" y="0" width="10" height="14" fill="#141218" />
    <rect x="1" y="1" width="8" height="12" fill="#FFE600" />
    <rect x="2" y="2" width="6" height="10" fill="#1D359E" />
    <rect x="4" y="4" width="2" height="6" fill="#FFE600" />
    <rect x="3" y="6" width="4" height="2" fill="#FFFDF5" />
  </svg>
);

/**
 * SECTION 1 BACKGROUND: INABA SUNSHINE DAYLIGHT (Persona 4 Golden Yellow)
 */
export const InabaDaylightBg: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden z-0 bg-gradient-to-b from-[#FFE600] via-[#FFD800] to-[#FFC200]"
  >
    {/* Pop halftone pattern */}
    <div className="absolute inset-0 bg-halftone-dark opacity-55" />

    {/* Spinning Comic Sunburst Rays */}
    <div className="absolute -top-44 -right-44 w-[620px] h-[620px] opacity-25 animate-pixel-spin-slow">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {Array.from({ length: 12 }).map((_, i) => (
          <polygon
            key={i}
            points="100,100 90,0 110,0"
            fill="#FFFDF5"
            transform={`rotate(${i * 30} 100 100)`}
          />
        ))}
      </svg>
    </div>

    {/* Drifting 8-bit Pixel Clouds */}
    <div className="absolute top-20 inset-x-0">
      <div className="animate-pixel-drift-right" style={{ animationDuration: '30s' }}>
        <PixelCloud className="w-36 h-18 opacity-85" />
      </div>
    </div>
    <div className="absolute top-44 inset-x-0">
      <div className="animate-pixel-drift-left" style={{ animationDuration: '42s' }}>
        <PixelCloud className="w-28 h-14 opacity-70" />
      </div>
    </div>
    <div className="absolute top-72 inset-x-0">
      <div className="animate-pixel-drift-right" style={{ animationDuration: '36s', animationDelay: '-14s' }}>
        <PixelCloud className="w-24 h-12 opacity-65" />
      </div>
    </div>

    {/* Floating Pixel TV Sparkles */}
    <div className="absolute top-32 left-[14%] w-4 h-4 bg-[#FFFDF5] border-2 border-[#141218] animate-pixel-bob" />
    <div
      className="absolute top-56 right-[18%] w-5 h-5 bg-[#00D4FF] border-2 border-[#141218] animate-pixel-bob"
      style={{ animationDelay: '0.8s' }}
    />
    <div
      className="absolute bottom-40 left-[8%] w-4 h-4 bg-[#FF2E88] border-2 border-[#141218] animate-pixel-bob"
      style={{ animationDelay: '1.5s' }}
    />

    {/* Bottom Pixel-Art Inaba Town Skyline + Power Lines Silhouette */}
    <svg
      viewBox="0 0 320 44"
      preserveAspectRatio="none"
      className="pixel-art absolute bottom-0 inset-x-0 w-full h-24 sm:h-32 opacity-20"
    >
      {/* Distant hills */}
      <rect x="0" y="28" width="320" height="16" fill="#141218" />
      <rect x="18" y="22" width="34" height="22" fill="#141218" />
      <rect x="26" y="18" width="18" height="4" fill="#141218" />
      <rect x="64" y="16" width="22" height="28" fill="#141218" />
      <rect x="68" y="20" width="4" height="4" fill="#FFE600" />
      <rect x="76" y="20" width="4" height="4" fill="#FFE600" />
      <rect x="108" y="20" width="30" height="24" fill="#141218" />
      {/* Iconic Inaba telephone poles */}
      <rect x="158" y="6" width="3" height="38" fill="#141218" />
      <rect x="150" y="10" width="19" height="2" fill="#141218" />
      <rect x="152" y="15" width="15" height="2" fill="#141218" />
      <rect x="242" y="8" width="3" height="36" fill="#141218" />
      <rect x="234" y="12" width="19" height="2" fill="#141218" />
      {/* Junes-style dept store block */}
      <rect x="184" y="14" width="46" height="30" fill="#141218" />
      <rect x="190" y="18" width="34" height="4" fill="#FFE600" />
      <rect x="266" y="18" width="38" height="26" fill="#141218" />
      <rect x="274" y="22" width="6" height="6" fill="#FFE600" />
      <rect x="288" y="22" width="6" height="6" fill="#FFE600" />
    </svg>
  </div>
);

/**
 * SECTION 2 BACKGROUND: MIDNIGHT CHANNEL TV WORLD (Electric Indigo + Scrolling Pixel Battle Grid + Floating TVs)
 */
export const MidnightChannelBg: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden z-0 bg-gradient-to-b from-[#1A1647] via-[#261E6B] to-[#16123D]"
  >
    {/* Subtle TV scanline dots */}
    <div className="absolute inset-0 bg-halftone-light opacity-35" />

    {/* Scrolling Pixel RPG Battle Floor Grid */}
    <div
      className="absolute inset-x-0 bottom-0 h-[55%] opacity-35 animate-pixel-grid-scroll"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,230,0,0.45) 2px, transparent 2px), linear-gradient(to bottom, rgba(0,212,255,0.45) 2px, transparent 2px)',
        backgroundSize: '40px 40px',
        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)',
      }}
    />

    {/* Floating 8-Bit CRT TVs */}
    <div className="absolute top-16 left-[5%] opacity-45 animate-pixel-bob">
      <PixelTVSprite className="w-20 h-20" />
    </div>
    <div
      className="absolute top-32 right-[6%] opacity-50 animate-pixel-bob"
      style={{ animationDelay: '1.1s' }}
    >
      <PixelTVSprite className="w-24 h-24" />
    </div>
    <div
      className="absolute bottom-24 left-[12%] opacity-35 animate-pixel-bob"
      style={{ animationDelay: '2s' }}
    >
      <PixelTVSprite className="w-16 h-16" />
    </div>

    {/* Floating Golden Midnight-Channel Fog Pixels */}
    {[
      { left: '15%', top: '72%', delay: '0s' },
      { left: '34%', top: '80%', delay: '1.4s' },
      { left: '58%', top: '76%', delay: '2.6s' },
      { left: '82%', top: '70%', delay: '0.7s' },
      { left: '91%', top: '84%', delay: '3.2s' },
    ].map((p, idx) => (
      <span
        key={idx}
        className="absolute w-3.5 h-3.5 bg-[#FFE600] border border-[#141218] animate-pixel-float-up"
        style={{ left: p.left, top: p.top, animationDelay: p.delay }}
      />
    ))}
  </div>
);

/**
 * SECTION 3 BACKGROUND: VELVET ROOM × JUNES ARCADE (Vibrant Royal Blue + Pixel Stars + Drifting Tarot Cards)
 */
export const VelvetArcadeBg: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden z-0 bg-gradient-to-b from-[#1733A6] via-[#214BD4] to-[#142A8A]"
  >
    {/* Pixel starfield */}
    {[
      { left: '8%', top: '12%', delay: '0s', color: '#FFE600' },
      { left: '22%', top: '28%', delay: '0.5s', color: '#FFFDF5' },
      { left: '42%', top: '10%', delay: '1.1s', color: '#00D4FF' },
      { left: '66%', top: '18%', delay: '0.3s', color: '#FFE600' },
      { left: '86%', top: '14%', delay: '0.9s', color: '#FFFDF5' },
      { left: '14%', top: '65%', delay: '1.4s', color: '#00D4FF' },
      { left: '78%', top: '58%', delay: '0.6s', color: '#FFE600' },
      { left: '92%', top: '78%', delay: '1.2s', color: '#FF2E88' },
    ].map((s, idx) => (
      <svg
        key={idx}
        viewBox="0 0 8 8"
        className="pixel-art absolute w-5 h-5 animate-pixel-twinkle"
        style={{ left: s.left, top: s.top, animationDelay: s.delay }}
      >
        <rect x="3" y="0" width="2" height="8" fill={s.color} />
        <rect x="0" y="3" width="8" height="2" fill={s.color} />
      </svg>
    ))}

    {/* Floating Pixel Tarot Cards */}
    <div className="absolute top-24 right-[8%] opacity-40 animate-pixel-bob">
      <PixelTarotCard className="w-12 h-16 rotate-6" />
    </div>
    <div
      className="absolute bottom-28 left-[5%] opacity-35 animate-pixel-bob"
      style={{ animationDelay: '1.4s' }}
    >
      <PixelTarotCard className="w-10 h-14 -rotate-6" />
    </div>

    {/* Subtle Checkerboard Floor Accent */}
    <div className="absolute bottom-0 inset-x-0 h-14 p4g-checker opacity-20" />
  </div>
);

/**
 * SECTION 4 BACKGROUND: INABA SUNSET BROADCAST (Vibrant Orange-Magenta-Gold Sunset + Pixel Sun + Skyline)
 */
export const InabaSunsetBg: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden z-0 bg-gradient-to-b from-[#FF5E2B] via-[#FF2E88] to-[#2B154A]"
  >
    <div className="absolute inset-0 bg-halftone-dark opacity-30" />

    {/* Giant 8-bit Pixel Sunset Sun */}
    <svg
      viewBox="0 0 24 24"
      className="pixel-art absolute -top-10 right-[10%] w-56 h-56 sm:w-72 sm:h-72 opacity-55 animate-pixel-bob"
      style={{ animationDuration: '5s' }}
    >
      <rect x="8" y="2" width="8" height="2" fill="#FFE600" />
      <rect x="5" y="4" width="14" height="2" fill="#FFE600" />
      <rect x="3" y="6" width="18" height="3" fill="#FFE600" />
      <rect x="2" y="9" width="20" height="3" fill="#FFD000" />
      <rect x="2" y="13" width="20" height="2" fill="#FF9E00" />
      <rect x="3" y="16" width="18" height="2" fill="#FF6B1A" />
      <rect x="5" y="19" width="14" height="2" fill="#FF2E88" />
    </svg>

    {/* Rising Evening Sparks */}
    {[
      { left: '12%', top: '75%', delay: '0s' },
      { left: '28%', top: '82%', delay: '1.2s' },
      { left: '54%', top: '78%', delay: '2.1s' },
      { left: '76%', top: '85%', delay: '0.6s' },
    ].map((p, idx) => (
      <span
        key={idx}
        className="absolute w-3 h-3 bg-[#FFE600] border border-[#141218] animate-pixel-float-up"
        style={{ left: p.left, top: p.top, animationDelay: p.delay }}
      />
    ))}

    {/* Bottom Pixel Train Bridge Silhouette */}
    <svg
      viewBox="0 0 320 32"
      preserveAspectRatio="none"
      className="pixel-art absolute bottom-0 inset-x-0 w-full h-16 opacity-30"
    >
      <rect x="0" y="22" width="320" height="10" fill="#141218" />
      <rect x="0" y="16" width="320" height="2" fill="#141218" />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={i * 20 + 6} y="10" width="3" height="12" fill="#141218" />
      ))}
    </svg>
  </div>
);
