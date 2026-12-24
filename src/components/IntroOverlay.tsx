import React, { useRef, useState } from 'react';
import introVideo from '../assets/intro.mp4';
import { LeafFlourish } from './CardOrnaments';

interface IntroOverlayProps {
  onFinish: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({ onFinish }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && !hasStarted && video.currentTime === 0) {
      video.currentTime = 0.01;
    }
  };

  const triggerDissolve = () => {
    if (isFading) return;
    setIsFading(true);
    window.setTimeout(() => {
      onFinish();
    }, 900);
  };

  const handleOpen = async () => {
    if (hasStarted) return;
    const video = videoRef.current;
    if (!video) {
      triggerDissolve();
      return;
    }

    setHasStarted(true);
    try {
      video.currentTime = 0;
      video.muted = false;
      await video.play();
    } catch {
      try {
        video.muted = true;
        await video.play();
      } catch {
        triggerDissolve();
      }
    }
  };

  return (
    <div
      onWheel={(e) => e.preventDefault()}
      onTouchMove={(e) => e.preventDefault()}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#3D0909] touch-none overscroll-none transition-opacity duration-[900ms] ease-in-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="hidden sm:block fixed inset-0 pointer-events-none desktop-ceremonial-backdrop"
      />

      <div className="relative w-full max-w-[min(450px,56.25dvh)] h-[100dvh] overflow-hidden bg-[#3D0909] [container-type:size] sm:border-x sm:border-[#E0AE49]/50 sm:shadow-[0_0_80px_rgba(18,3,3,0.75)]">
        <video
          ref={videoRef}
          src={introVideo}
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={triggerDissolve}
          className="w-full h-full object-cover"
        />

        {!hasStarted && (
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Click to open wedding invitation"
            className="group absolute inset-0 z-10 flex flex-col items-center justify-end pb-[12vh] bg-gradient-to-t from-[#2A0606]/55 via-transparent to-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E0AE49]"
          >
            <span className="inline-flex items-center gap-[clamp(6px,1.8cqw,10px)] px-[clamp(14px,4.5cqw,20px)] py-[clamp(6px,1.2cqh,9px)] rounded-full bg-[#FBF1DF]/90 backdrop-blur-md border border-[#C48A26]/85 shadow-[0_6px_18px_rgba(32,5,5,0.4)] transition-all duration-300 group-hover:bg-[#FFF9EF] group-hover:scale-[1.03] group-active:scale-[0.97]">
              <LeafFlourish className="w-[clamp(12px,3.2cqw,15px)] h-auto shrink-0 opacity-90" />
              <span className="font-serif text-[clamp(10px,2.7cqw,12px)] font-bold tracking-[0.2em] uppercase text-[#8B1313] whitespace-nowrap leading-none">
                Click to Open
              </span>
              <LeafFlourish flip className="w-[clamp(12px,3.2cqw,15px)] h-auto shrink-0 opacity-90" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
