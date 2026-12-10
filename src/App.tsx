import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CallingCardFooter } from './components/CallingCardFooter';
import { CapabilitiesRadar } from './components/CapabilitiesRadar';
import { CertificationsVault } from './components/CertificationsVault';
import { HeroStatus } from './components/HeroStatus';
import { IntroSlash } from './components/IntroSlash';
import { NavbarHUD } from './components/NavbarHUD';
import { SectionTransition } from './components/SectionTransition';

const SECTION_IDS = ['status', 'capabilities', 'certifications', 'calling-card'];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('status');
  const [crtEnabled, setCrtEnabled] = useState<boolean>(false);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#141218] selection:bg-[#FF2E88] selection:text-white">
        {/* Persona 4 Golden TV Channel Opening Cut-In */}
        <IntroSlash />

        {/* Optional CRT Scanlines Overlay */}
        {crtEnabled && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 crt-scanlines opacity-55"
          />
        )}

        {/* Skewed P4G HUD Top Navigation */}
        <NavbarHUD
          activeSection={activeSection}
          crtEnabled={crtEnabled}
          onToggleCrt={() => setCrtEnabled((prev) => !prev)}
        />

        {/* 4 Distinct Pixel-Art RPG Worlds Connected by Explosive TV Scroll Transitions */}
        <main>
          <HeroStatus />

          <SectionTransition
            callout="NEXT FLOOR!"
            stageLabel="STAGE 02"
            title="ENTERING THE TV WORLD"
            direction="left"
          />

          <CapabilitiesRadar />

          <SectionTransition
            callout="ALL-OUT!"
            stageLabel="STAGE 03"
            title="VELVET TROPHY VAULT"
            direction="right"
          />

          <CertificationsVault />

          <SectionTransition
            callout="ON AIR!"
            stageLabel="STAGE 04"
            title="MIDNIGHT BROADCAST"
            direction="left"
          />
        </main>

        {/* Inaba Sunset Calling Card / Social Links Footer */}
        <CallingCardFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
