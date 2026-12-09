import React from 'react';
import type { PixelSkillIconId, TrophyRarity } from '../data/portfolioData';

/**
 * Custom 16x16 inline SVG Pixel-Art Protagonist Avatar
 * Phantom-Reload fusion: spiky jet-black hair, stark white phantom mask,
 * electric-cyan visor glint, and rebellious crimson coat collar.
 */
export const PixelAvatar: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pixel-art ${className}`}
    aria-label="8-bit Phantom Protagonist Avatar"
  >
    {/* Deep midnight pixel backdrop */}
    <rect width="16" height="16" fill="#0B132B" />
    {/* Subtle cyan corner pixels */}
    <rect x="0" y="0" width="2" height="1" fill="#00E5FF" />
    <rect x="0" y="1" width="1" height="1" fill="#00E5FF" />
    <rect x="14" y="0" width="2" height="1" fill="#E60012" />
    <rect x="15" y="1" width="1" height="1" fill="#E60012" />

    {/* Spiky Jet-Black Hair with Cobalt Highlights */}
    <rect x="5" y="1" width="6" height="1" fill="#11131C" />
    <rect x="3" y="2" width="10" height="2" fill="#11131C" />
    <rect x="2" y="3" width="12" height="2" fill="#11131C" />
    <rect x="2" y="5" width="2" height="3" fill="#11131C" />
    <rect x="12" y="5" width="2" height="3" fill="#11131C" />
    {/* Electric cyan hair sheen */}
    <rect x="4" y="2" width="2" height="1" fill="#1E6BFF" />
    <rect x="9" y="2" width="2" height="1" fill="#00E5FF" />
    <rect x="3" y="4" width="2" height="1" fill="#1E6BFF" />

    {/* Face */}
    <rect x="4" y="5" width="8" height="5" fill="#F2D2BD" />
    <rect x="5" y="10" width="6" height="1" fill="#E0B69C" />

    {/* Stark White Phantom Mask across eyes */}
    <rect x="3" y="6" width="10" height="2" fill="#FFFFFF" />
    <rect x="4" y="5" width="3" height="1" fill="#FFFFFF" />
    <rect x="9" y="5" width="3" height="1" fill="#FFFFFF" />
    <rect x="7" y="8" width="2" height="1" fill="#FFFFFF" />

    {/* Glowing Electric Cyan Eyes inside mask */}
    <rect x="5" y="6" width="2" height="2" fill="#0A0A0E" />
    <rect x="9" y="6" width="2" height="2" fill="#0A0A0E" />
    <rect x="5" y="6" width="1" height="1" fill="#00E5FF" />
    <rect x="10" y="6" width="1" height="1" fill="#00E5FF" />
    <rect x="6" y="7" width="1" height="1" fill="#1E6BFF" />
    <rect x="9" y="7" width="1" height="1" fill="#1E6BFF" />

    {/* Confident smirk */}
    <rect x="7" y="9" width="2" height="1" fill="#A65E4E" />
    <rect x="9" y="9" width="1" height="1" fill="#C47B6A" />

    {/* High Crimson Collar / Scarf */}
    <rect x="3" y="11" width="10" height="2" fill="#E60012" />
    <rect x="4" y="11" width="8" height="1" fill="#FF1E2D" />
    <rect x="6" y="11" width="4" height="2" fill="#FFFFFF" />
    <rect x="7" y="11" width="2" height="2" fill="#0A0A0E" />

    {/* Tactical Coat Shoulders */}
    <rect x="1" y="13" width="14" height="3" fill="#11131C" />
    <rect x="2" y="13" width="3" height="3" fill="#1B2238" />
    <rect x="11" y="13" width="3" height="3" fill="#1B2238" />
    {/* Crimson lapel stripes & cyan badge */}
    <rect x="5" y="13" width="1" height="3" fill="#E60012" />
    <rect x="10" y="13" width="1" height="3" fill="#E60012" />
    <rect x="12" y="14" width="2" height="1" fill="#00E5FF" />
    <rect x="7" y="14" width="2" height="1" fill="#FFD700" />
  </svg>
);

/**
 * 16x16 Pixel-Art Trophy Badge colored by rarity tier
 */
export const PixelTrophy: React.FC<{ rarity: TrophyRarity; className?: string }> = ({
  rarity,
  className = 'w-12 h-12',
}) => {
  const palette = {
    PLATINUM: {
      main: '#00E5FF',
      highlight: '#FFFFFF',
      shade: '#1E6BFF',
      gem: '#FF1E2D',
      base: '#1B2440',
    },
    GOLD: {
      main: '#FFD700',
      highlight: '#FFF4A3',
      shade: '#C98A00',
      gem: '#E60012',
      base: '#241B10',
    },
    RARE: {
      main: '#FF1E2D',
      highlight: '#FF8A93',
      shade: '#9E000D',
      gem: '#00E5FF',
      base: '#1F1118',
    },
  }[rarity];

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {/* Cup Rim */}
      <rect x="4" y="2" width="8" height="1" fill={palette.highlight} />
      {/* Cup Handles */}
      <rect x="2" y="3" width="2" height="1" fill={palette.main} />
      <rect x="1" y="4" width="1" height="3" fill={palette.main} />
      <rect x="2" y="7" width="2" height="1" fill={palette.shade} />

      <rect x="12" y="3" width="2" height="1" fill={palette.main} />
      <rect x="14" y="4" width="1" height="3" fill={palette.main} />
      <rect x="12" y="7" width="2" height="1" fill={palette.shade} />

      {/* Cup Body */}
      <rect x="4" y="3" width="8" height="5" fill={palette.main} />
      <rect x="5" y="8" width="6" height="2" fill={palette.main} />
      {/* Shine & Shadow */}
      <rect x="5" y="3" width="1" height="4" fill={palette.highlight} />
      <rect x="10" y="4" width="2" height="4" fill={palette.shade} />
      <rect x="9" y="8" width="2" height="2" fill={palette.shade} />

      {/* Center Pixel Gem */}
      <rect x="7" y="5" width="2" height="2" fill={palette.gem} />

      {/* Stem */}
      <rect x="7" y="10" width="2" height="2" fill={palette.shade} />
      <rect x="7" y="10" width="1" height="2" fill={palette.main} />

      {/* Pedestal */}
      <rect x="4" y="12" width="8" height="1" fill={palette.highlight} />
      <rect x="3" y="13" width="10" height="2" fill={palette.base} />
      <rect x="3" y="13" width="10" height="1" fill={palette.shade} />
      <rect x="6" y="14" width="4" height="1" fill={palette.main} />
    </svg>
  );
};

/**
 * 12x12 Pixel-Art Skill Loadout Icons
 */
export const PixelSkillIcon: React.FC<{ icon: PixelSkillIconId; className?: string }> = ({
  icon,
  className = 'w-8 h-8',
}) => {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {icon === 'frontend' && (
        <>
          <rect x="1" y="2" width="10" height="8" fill="#0B132B" />
          <rect x="1" y="2" width="10" height="2" fill="#00E5FF" />
          <rect x="2" y="5" width="1" height="1" fill="#FF1E2D" />
          <rect x="3" y="6" width="1" height="1" fill="#FF1E2D" />
          <rect x="2" y="7" width="1" height="1" fill="#FF1E2D" />
          <rect x="9" y="5" width="1" height="1" fill="#FF1E2D" />
          <rect x="8" y="6" width="1" height="1" fill="#FF1E2D" />
          <rect x="9" y="7" width="1" height="1" fill="#FF1E2D" />
          <rect x="6" y="5" width="1" height="1" fill="#FFFFFF" />
          <rect x="5" y="6" width="1" height="1" fill="#FFFFFF" />
          <rect x="5" y="7" width="1" height="1" fill="#FFFFFF" />
        </>
      )}
      {icon === 'backend' && (
        <>
          <rect x="2" y="1" width="8" height="3" fill="#1E6BFF" />
          <rect x="2" y="5" width="8" height="3" fill="#00E5FF" />
          <rect x="2" y="9" width="8" height="2" fill="#E60012" />
          <rect x="3" y="2" width="2" height="1" fill="#FFFFFF" />
          <rect x="3" y="6" width="2" height="1" fill="#0A0A0E" />
          <rect x="8" y="2" width="1" height="1" fill="#FFD700" />
          <rect x="8" y="6" width="1" height="1" fill="#FF1E2D" />
        </>
      )}
      {icon === 'uiux' && (
        <>
          <rect x="2" y="2" width="4" height="4" fill="#FF1E2D" />
          <rect x="6" y="2" width="4" height="4" fill="#00E5FF" />
          <rect x="2" y="6" width="4" height="4" fill="#FFFFFF" />
          <rect x="6" y="6" width="4" height="4" fill="#FFD700" />
          <rect x="5" y="5" width="2" height="2" fill="#0A0A0E" />
        </>
      )}
      {icon === 'architecture' && (
        <>
          <rect x="5" y="1" width="2" height="2" fill="#00E5FF" />
          <rect x="5" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="2" y="5" width="8" height="1" fill="#FFFFFF" />
          <rect x="2" y="6" width="1" height="2" fill="#FFFFFF" />
          <rect x="9" y="6" width="1" height="2" fill="#FFFFFF" />
          <rect x="5" y="6" width="2" height="2" fill="#FFFFFF" />
          <rect x="1" y="8" width="3" height="3" fill="#E60012" />
          <rect x="5" y="8" width="2" height="3" fill="#FFD700" />
          <rect x="8" y="8" width="3" height="3" fill="#1E6BFF" />
        </>
      )}
      {icon === 'problem' && (
        <>
          <rect x="6" y="1" width="3" height="2" fill="#FFD700" />
          <rect x="4" y="3" width="4" height="2" fill="#FFD700" />
          <rect x="3" y="5" width="6" height="2" fill="#FFFFFF" />
          <rect x="5" y="7" width="4" height="2" fill="#00E5FF" />
          <rect x="3" y="9" width="3" height="2" fill="#FF1E2D" />
        </>
      )}
      {icon === 'motion' && (
        <>
          <rect x="1" y="5" width="3" height="2" fill="#1E6BFF" />
          <rect x="4" y="4" width="3" height="4" fill="#00E5FF" />
          <rect x="7" y="2" width="2" height="8" fill="#FF1E2D" />
          <rect x="9" y="4" width="2" height="4" fill="#FFFFFF" />
        </>
      )}
      {icon === 'cloud' && (
        <>
          <rect x="4" y="3" width="4" height="2" fill="#00E5FF" />
          <rect x="2" y="5" width="8" height="3" fill="#FFFFFF" />
          <rect x="1" y="6" width="10" height="2" fill="#00E5FF" />
          <rect x="3" y="9" width="2" height="2" fill="#FF1E2D" />
          <rect x="7" y="9" width="2" height="2" fill="#FFD700" />
        </>
      )}
      {icon === 'security' && (
        <>
          <rect x="2" y="1" width="8" height="2" fill="#00E5FF" />
          <rect x="2" y="3" width="8" height="4" fill="#1E6BFF" />
          <rect x="3" y="7" width="6" height="2" fill="#E60012" />
          <rect x="4" y="9" width="4" height="1" fill="#E60012" />
          <rect x="5" y="10" width="2" height="1" fill="#FFFFFF" />
          <rect x="5" y="3" width="2" height="4" fill="#FFFFFF" />
          <rect x="4" y="4" width="4" height="2" fill="#FFFFFF" />
        </>
      )}
    </svg>
  );
};

/** 8-bit Sound Speaker Icon */
export const PixelSoundIcon: React.FC<{ muted: boolean; className?: string }> = ({
  muted,
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 12 12" fill="none" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="1" y="4" width="2" height="4" fill="currentColor" />
    <rect x="3" y="3" width="2" height="6" fill="currentColor" />
    <rect x="5" y="2" width="1" height="8" fill="currentColor" />
    {muted ? (
      <>
        <rect x="7" y="4" width="1" height="1" fill="#FF1E2D" />
        <rect x="8" y="5" width="1" height="2" fill="#FF1E2D" />
        <rect x="9" y="4" width="1" height="1" fill="#FF1E2D" />
        <rect x="7" y="7" width="1" height="1" fill="#FF1E2D" />
        <rect x="9" y="7" width="1" height="1" fill="#FF1E2D" />
      </>
    ) : (
      <>
        <rect x="7" y="4" width="1" height="4" fill="#00E5FF" />
        <rect x="9" y="3" width="1" height="6" fill="#00E5FF" />
        <rect x="11" y="2" width="1" height="8" fill="#FFD700" />
      </>
    )}
  </svg>
);

/** 8-bit Star Accent */
export const PixelStar: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-5 h-5',
  color = '#FFD700',
}) => (
  <svg viewBox="0 0 10 10" fill="none" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="4" y="0" width="2" height="10" fill={color} />
    <rect x="0" y="4" width="10" height="2" fill={color} />
    <rect x="3" y="3" width="4" height="4" fill="#FFFFFF" />
  </svg>
);

/** 8-bit Phantom Calling Card Mask Emblem */
export const PixelMaskBadge: React.FC<{ className?: string }> = ({ className = 'w-12 h-8' }) => (
  <svg viewBox="0 0 16 10" fill="none" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="1" y="2" width="14" height="5" fill="#FFFFFF" />
    <rect x="0" y="3" width="16" height="2" fill="#FFFFFF" />
    <rect x="2" y="1" width="4" height="1" fill="#FFFFFF" />
    <rect x="10" y="1" width="4" height="1" fill="#FFFFFF" />
    <rect x="6" y="7" width="4" height="2" fill="#FFFFFF" />
    <rect x="7" y="9" width="2" height="1" fill="#E60012" />
    {/* Eyes */}
    <rect x="3" y="3" width="3" height="2" fill="#0A0A0E" />
    <rect x="10" y="3" width="3" height="2" fill="#0A0A0E" />
    <rect x="4" y="3" width="1" height="1" fill="#00E5FF" />
    <rect x="11" y="3" width="1" height="1" fill="#00E5FF" />
  </svg>
);
