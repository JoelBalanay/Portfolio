import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CallingCardFooter } from './components/CallingCardFooter';
import { CapabilitiesRadar } from './components/CapabilitiesRadar';
import { CertificationsVault } from './components/CertificationsVault';
import { HeroStatus } from './components/HeroStatus';
import { IntroSlash } from './components/IntroSlash';
import { NavbarHUD } from './components/NavbarHUD';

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
      <div className="relative min-h-screen bg-halftone text-white selection:bg-[#FF1E2D] selection:text-white">
        {/* Opening Slash Cut-In */}
        <IntroSlash />

        {/* Optional CRT Scanlines Overlay */}
        {crtEnabled && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 crt-scanlines opacity-55"
          />
        )}

        {/* Skewed Persona HUD Top Navigation */}
        <NavbarHUD
          activeSection={activeSection}
          crtEnabled={crtEnabled}
          onToggleCrt={() => setCrtEnabled((prev) => !prev)}
        />

        {/* Main Content Sections */}
        <main>
          <HeroStatus />
          <CapabilitiesRadar />
          <CertificationsVault />
        </main>

        {/* Calling Card / P3R Terminal Footer */}
        <CallingCardFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
