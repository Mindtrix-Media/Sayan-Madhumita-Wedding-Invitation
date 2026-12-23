import React, { useState } from 'react';
import { ChevronUp, Heart } from 'lucide-react';
import { FOOTER_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import { GoldenBrushFlourish, LotusDivider, ScallopedActionButton } from './CardOrnaments';
import crownImg from '../assets/elements/crown.png';
import nameImg from '../assets/elements/name.png';
import { Watermark } from './watermark';
import { Reveal } from './Reveal';

export const FooterSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = WEDDING_COPY.footer;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative aspect-[9/16] w-full overflow-hidden bg-[#F8EAD2] border-t border-[#8B1313]/20 text-center">
      {/* Full-bleed 9:16 Traditional Bengali Wedding Couple Closing Illustration */}
      {!bgError ? (
        <img
          src={FOOTER_BG_IMAGE_PATH}
          alt="Illustrated Bengali wedding couple Kunal Ash and Trishitha Chowdhury with Topor, Mangal Ghat, brass Pradip, and Mishti"
          loading="lazy" decoding="async" referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
        />
      )}

      {/* Footer Details Centered Cleanly Inside the Open Upper-Middle Parchment Space Above the Couple */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center px-[9.5cqw] pt-[13.5cqh] pb-[41.5cqh]">
          <div className="w-full max-w-[74cqw] flex flex-col items-center text-center">
            <Heart
              className="w-[clamp(12px,3.2cqw,14px)] h-[clamp(12px,3.2cqw,14px)] fill-[#C48A26] text-[#C48A26]"
              aria-hidden="true"
            />
            <Reveal delay={0.05} className="flex flex-col items-center">
              <img
                src={crownImg}
                alt="Topor Crown"
                loading="lazy"
                decoding="async"
                className="h-[clamp(20px,4cqh,34px)] w-auto object-contain"
              />

              <img
                src={nameImg}
                alt="Kunal Ash & Trishitha Chowdhury"
                loading="lazy"
                decoding="async"
                className="mt-[1.1cqh] w-[clamp(80px,28cqw,125px)] h-auto object-contain"
              />
              <GoldenBrushFlourish className="w-[clamp(84px,26cqw,118px)] h-auto mt-[0.65cqh]" />
            </Reveal>

            <Reveal delay={0.15} className="flex flex-col items-center">
              <p className="mt-[1.6cqh] text-[clamp(11px,3.15cqw,14px)] font-semibold text-[#3A1711] leading-snug">
                {copy.blessing}
              </p>
              <p className="mt-[0.65cqh] text-[clamp(9.5px,2.65cqw,12px)] font-medium text-[#6C3F32] leading-snug">
                {copy.families}
              </p>
            </Reveal>

            <Reveal delay={0.25} className="w-full flex flex-col items-center">
              <LotusDivider className="mt-[2cqh] w-full max-w-[58cqw]" />

              <div className="mt-[2.1cqh]">
                <ScallopedActionButton
                  onClick={handleBackToTop}
                  label={copy.backToTop}
                  icon={<ChevronUp className="w-[clamp(12px,3.2cqw,14px)] h-[clamp(12px,3.2cqw,14px)]" aria-hidden="true" />}
                />
              </div>
            </Reveal>

            <Reveal delay={0.35} className="w-full">
              <Watermark />
            </Reveal>
          </div>
        </div>
      </div>
    </footer>
  );
};
