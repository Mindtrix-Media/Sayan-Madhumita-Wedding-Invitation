import React, { useState } from 'react';
import ritualImg from '../assets/elements/ritual.png';
import { FAMILY_MESSAGE_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
  LotusDivider,
} from './CardOrnaments';
import { Reveal } from './Reveal';

export const FamilyMessageSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = WEDDING_COPY.familyMessage;

  return (
    <section
      id="family-message"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#F8EAD2] border-b border-[#8B1313]/18"
    >
      {/* Full-bleed 9:16 Wedding Invitation & Attire Stationery Background */}
      {!bgError ? (
        <img
          src={FAMILY_MESSAGE_BG_IMAGE_PATH}
          alt=""
          aria-hidden="true"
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

      {/* Safe inner 9:16 content area centered cleanly clear of top-left floral garland & bottom mangal ghot/attire drape */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(10px,2cqh,18px)] px-[9.5cqw] pt-[8.8cqh] pb-[32cqh]">
          {/* Part A: Heartfelt Family Invitation Heading */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center max-w-[64cqw]">
            <p className="text-[clamp(9px,2.45cqw,11px)] font-semibold tracking-wider text-[#8B1313] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.4cqh] text-[clamp(1.12rem,5cqw,1.44rem)] font-bold text-[#8B1313] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(80px,24cqw,112px)] h-auto mt-[0.45cqh]" />
            {/* <p className="mt-[0.65cqh] text-[clamp(9.5px,2.7cqw,12.5px)] text-[#5C291E] leading-[1.42]">
              {copy.lead}
            </p> */}
          </Reveal>

          {/* Ornate Ceremonial Dotted-Frame Quote Card */}
          <Reveal delay={0.15} className="relative w-full bg-[#FBF1DC]/92 ceremonial-dotted-frame rounded-xl px-[5.2cqw] py-[2.5cqh] text-center shadow-[0_8px_22px_rgba(74,10,10,0.08)]">
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[5cqw] h-[5cqw] opacity-70" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[5cqw] h-[5cqw] opacity-70" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[5cqw] h-[5cqw] opacity-70" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[5cqw] h-[5cqw] opacity-70" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center justify-center gap-1.5">
                <LeafFlourish className="w-[clamp(13px,3.6cqw,17px)] h-auto shrink-0" />
                <p className="text-[clamp(8.5px,2.35cqw,10.5px)] font-bold tracking-wider text-[#8B1313]">
                  {copy.cardKicker}
                </p>
                <LeafFlourish flip className="w-[clamp(13px,3.6cqw,17px)] h-auto shrink-0" />
              </div>

              <h3 className="mt-[0.55cqh] font-serif text-[clamp(0.96rem,4.3cqw,1.2rem)] font-bold text-[#3A1711] leading-snug">
                {copy.cardTitle}
              </h3>

              <div className="mt-[0.8cqh] h-[1.5px] w-[14cqw] bg-gradient-to-r from-transparent via-[#C48A26] to-transparent" />

              <blockquote className="mt-[1.2cqh] text-[clamp(10px,2.85cqw,12.5px)] italic text-[#4D2319] leading-[1.54]">
                {copy.quote}
              </blockquote>

              <p className="mt-[1.5cqh] text-[clamp(9px,2.5cqw,11px)] font-bold tracking-[0.12em] text-[#8B1313]">
                {copy.signature}
              </p>
            </div>
          </Reveal>

          {/* Part B: Leaves & Line Divider */}
          <Reveal delay={0.25} className="w-full flex flex-col items-center">
            <LotusDivider className="w-full max-w-[60cqw]" />
          </Reveal>
        </div>

        {/* Traditional Bengali Wedding Ritual Illustration positioned neatly below divider */}
        <div className="absolute bottom-[9.5cqh] left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
          <Reveal delay={0.3} className="flex justify-center">
            <img
              src={ritualImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-[clamp(115px,22cqh,185px)] w-auto object-contain"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
