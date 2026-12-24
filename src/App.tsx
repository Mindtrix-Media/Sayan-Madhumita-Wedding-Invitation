import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { IntroOverlay } from './components/IntroOverlay';
import { HeroSection } from './components/HeroSection';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { GallerySection } from './components/GallerySection';
import { FamilyMessageSection } from './components/FamilyMessageSection';
import { EventsSection } from './components/EventsSection';
import { VenueSection } from './components/VenueSection';
import { FooterSection } from './components/FooterSection';
import { Reveal } from './components/Reveal';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 0.9,
      smoothWheel: true,
      syncTouch: false,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    /* Full-viewport crimson Banarasi silk backdrop fixed on tablet & desktop (GPU-safe, hidden on mobile) */
    <div className="min-h-[100dvh] w-full flex justify-center relative">
      {showIntro && <IntroOverlay onFinish={() => setShowIntro(false)} />}
      <div
        aria-hidden="true"
        className="hidden sm:block fixed inset-0 pointer-events-none -z-10 desktop-ceremonial-backdrop"
      />
      {/* Subtle full-height gold margin accents visible on wide desktop screens */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-y-0 left-6 w-16 pointer-events-none border-l border-[#E0AE49]/22"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-y-0 right-6 w-16 pointer-events-none border-r border-[#E0AE49]/22"
      />

      {/* Centered Mobile-Priority Portrait Column sized to fit 9:16 cards cleanly edge-to-edge height-wise (overflow-x-clip preserves position: sticky) */}
      <div className="relative w-full max-w-[min(450px,56.25dvh)] min-h-[100dvh] parchment-canvas text-[#3A1711] flex flex-col sm:border-x sm:border-[#E0AE49]/50 sm:shadow-[0_0_80px_rgba(18,3,3,0.75)] overflow-x-clip">
        <main className="relative flex-1">
          {/* PART 1: STICKY FULL EDGE-TO-EDGE HEIGHT & WIDTH HERO SECTION */}
          <HeroSection />

          {/* SLIDING OVERLAY SHEET: Scrolls up smoothly OVER the pinned full-screen hero section */}
          <div className="relative z-20 parchment-canvas rounded-t-2xl overflow-hidden border-t border-[#C48A26]/70 will-change-transform">
            {/* PART 2: SAVE THE DATE — 9:16 ORNATE PARCHMENT CALENDAR & COUNTDOWN */}
            <Reveal><SaveTheDateSection /></Reveal>

            {/* PART 3: GLIMPSES OF TOGETHERNESS — 3-CARD PEEKING CAROUSEL */}
            <Reveal><GallerySection /></Reveal>

            {/* PART 4: FAMILY INVITATION MESSAGE & DRESS CODE */}
            <Reveal><FamilyMessageSection /></Reveal>

            {/* PART 5: ORDER OF EVENTS — 3-DAY DAY-WISE CEREMONIAL SCHEDULE */}
            <Reveal><EventsSection /></Reveal>

            {/* PART 6: THE VENUE, LOCATION CARD & FAMILY CONTACT NUMBERS */}
            <Reveal><VenueSection /></Reveal>

            {/* PART 7: CLOSING ARTWORK, SIGNATURE & BACK TO TOP FOOTER */}
            <Reveal><FooterSection /></Reveal>
          </div>
        </main>
      </div>
    </div>
  );
}
