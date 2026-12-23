import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, Clock, MapPin } from 'lucide-react';
import tphLogo from '../assets/tph-logo.png';
import nameImg from '../assets/elements/name.png';
import crownImg from '../assets/elements/crown.png';
import leavesImg from '../assets/elements/leaves.png';
import { HERO_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import { Reveal } from './Reveal';
import {
  GoldenAmpersandWreath,
  GoldenBrushFlourish,
  LeafFlourish,
  LotusDivider,
  ScallopedPlaque,
  ToporCrest,
} from './CardOrnaments';

// Seamless parchment + crimson dotted-border strips used to bridge extra vertical height on tall phones (e.g. 19.5:9 / 20:9)
const HEIGHT_BRIDGE_STRIPS = [0, 1, 2, 3, 4, 5, 6];

export const HeroSection: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const copy = WEDDING_COPY.hero;

  return (
    <section
      id="invitation"
      className="sticky top-0 z-10 h-[100dvh] w-full overflow-hidden bg-[#F7E6CD]"
    >
      <div className="relative h-full w-full [container-type:size]">
        {/* Full-bleed hero background image */}
        {!heroImgError ? (
          <img
            src={HERO_BG_IMAGE_PATH}
            alt="Bengali wedding invitation background featuring banana leaves, jasmine garland, hibiscus, Banarasi drape, illustrated couple Kunal Ash and Trishitha Chowdhury, Topor, Mangal Ghat, brass Pradip, and Mishti"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom z-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
          />
        )}

        {/* Invitation Typography & Ornaments centered cleanly inside the open parchment above the illustrated couple */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-between text-center px-[9.5cqw] pt-[5cqw] pb-[clamp(6px,1.2cqh,12px)]">
          {/* Open Parchment Card Area strictly above the illustrated couple */}
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-[clamp(4px,0.9cqh,8px)] pb-[59cqw]">
            {/* Top Company / Studio Branding Lockup */}
            <Reveal immediate delay={0.08}>
              <a
                href="https://thephotographerhouse.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-2 hover:opacity-80 transition-opacity"
              >
                <img
                  src={tphLogo}
                  alt="The Photographer House"
                  className="h-[clamp(14px,3.8cqw,18px)] w-auto object-contain shrink-0"
                />
                <span aria-hidden="true" className="h-3 w-[1px] bg-[#8B1313]/35" />
                <span className="font-serif text-[clamp(8px,min(2.25cqw,1.2cqh),10.5px)] font-semibold tracking-[0.16em] text-[#3A1711] whitespace-nowrap">
                  THE PHOTOGRAPHER HOUSE
                </span>
              </a>
            </Reveal>

            {/* Topor Crest, Main Bengali Invitation Title & Golden Brush */}
            <Reveal immediate delay={0.18} className="flex flex-col items-center max-w-[68cqw] -mt-[clamp(2px,0.6cqh,6px)]">
              <img
                src={crownImg}
                alt="Topor Crown"
                className="h-[clamp(20px,4cqh,34px)] w-auto object-contain"
              />
              <h1 className="mt-0.5 leading-[1.35] font-bold text-[#8B1313] tracking-tight whitespace-nowrap text-[clamp(1.32rem,min(7.2cqw,3.85cqh),2rem)]">
                {copy.title}
              </h1>
              <GoldenBrushFlourish className="w-[clamp(88px,min(28cqw,15.5cqh),130px)] h-auto mt-0.5" />
            </Reveal>

            {/* Concise Ceremonial Greeting */}
            <Reveal immediate delay={0.28} className="w-full max-w-[68cqw] text-[clamp(11px,min(3cqw,1.6cqh),13.5px)] leading-[1.5] font-medium text-[#3A1711]">
              <p className="font-semibold text-[#6D0D0D]">{copy.greetingLine1}</p>
              <p className="mt-0.5">{copy.greetingLine2}</p>
            </Reveal>

            <Reveal immediate delay={0.34} className="w-full flex justify-center">
              <div className="w-full max-w-[64cqw] flex items-center justify-center gap-2">
                <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C48A26]/70 to-[#C48A26]" />
                <img
                  src={leavesImg}
                  alt=""
                  aria-hidden="true"
                  className="h-[clamp(18px,3.6cqh,30px)] w-auto object-contain shrink-0"
                />
                <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C48A26]/70 to-[#C48A26]" />
              </div>
            </Reveal>

            {/* Couple Names Image (previous text names commented off) */}
            <Reveal immediate delay={0.4} className="w-full flex flex-col items-center justify-center">
              <img
                src={nameImg}
                alt="Kunal Ash & Trishitha Chowdhury"
                className="w-[clamp(100px,36cqw,160px)] h-auto object-contain"
              />
            </Reveal>

            {/* Previous Couple Names: Kunal Ash & Trishitha Chowdhury
            <Reveal immediate delay={0.4} className="w-full flex flex-col items-center justify-center gap-[clamp(2px,0.5cqh,4px)]">
              <div className="inline-flex items-center justify-center gap-[1.5cqw]">
                <LeafFlourish className="w-[clamp(13px,4cqw,20px)] h-auto shrink-0" />
                <p className="font-serif text-[clamp(0.95rem,min(4.6cqw,2.45cqh),1.28rem)] font-bold text-[#8B1313] leading-tight whitespace-nowrap">
                  Kunal Ash
                </p>
                <LeafFlourish flip className="w-[clamp(13px,4cqw,20px)] h-auto shrink-0" />
              </div>

              <GoldenAmpersandWreath className="w-[clamp(26px,min(8.2cqw,4.4cqh),36px)] h-[clamp(26px,min(8.2cqw,4.4cqh),36px)]" />

              <div className="inline-flex items-center justify-center gap-[1.5cqw]">
                <LeafFlourish className="w-[clamp(13px,4cqw,20px)] h-auto shrink-0" />
                <p className="font-serif text-[clamp(0.95rem,min(4.6cqw,2.45cqh),1.28rem)] font-bold text-[#8B1313] leading-tight whitespace-nowrap">
                  Trishitha Chowdhury
                </p>
                <LeafFlourish flip className="w-[clamp(13px,4cqw,20px)] h-auto shrink-0" />
              </div>
            </Reveal>
            */}

            {/* Shubho Bibaho Plaque Position with Golden Leaves */}
            <Reveal immediate delay={0.5}>
              <ScallopedPlaque label={copy.ceremonyBadge} />
            </Reveal>

            {/* Signature Bengali Card Date | Time + Venue Block (commented off)
            <Reveal immediate delay={0.6} className="w-full flex flex-col items-center gap-[clamp(14px,2.4cqh,20px)] mt-[clamp(4px,0.8cqh,8px)]">
              <div className="inline-flex items-center justify-center gap-[clamp(16px,4.5cqw,26px)]">
                <div className="inline-flex items-center gap-2 text-left">
                  <Calendar
                    className="w-[clamp(11px,3.1cqw,14px)] h-[clamp(11px,3.1cqw,14px)] text-[#8B1313] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="leading-tight">
                    <p className="text-[clamp(11.5px,min(3.1cqw,1.65cqh),14px)] font-bold text-[#3A1711] tabular-nums whitespace-nowrap">
                      {copy.englishDate}
                    </p>
                    <p className="text-[clamp(10px,min(2.7cqw,1.45cqh),12px)] font-medium text-[#5C291E] whitespace-nowrap leading-[1.4]">
                      {copy.bengaliDate}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="h-[clamp(20px,3.2cqh,28px)] w-[1px] bg-[#8B1313]/45 shrink-0"
                />

                <div className="inline-flex items-center gap-2 text-left">
                  <Clock
                    className="w-[clamp(11px,3.1cqw,14px)] h-[clamp(11px,3.1cqw,14px)] text-[#8B1313] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="leading-tight">
                    <p className="text-[clamp(11.5px,min(3.1cqw,1.65cqh),14px)] font-bold text-[#3A1711] whitespace-nowrap">
                      {copy.timeLine1}
                    </p>
                    <p className="text-[clamp(10px,min(2.7cqw,1.45cqh),12px)] font-medium text-[#5C291E] whitespace-nowrap">
                      {copy.timeLine2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center text-center leading-tight">
                <p className="inline-flex items-center justify-center gap-1.5 text-[clamp(11.5px,min(3.1cqw,1.65cqh),14px)] font-bold text-[#3A1711]">
                  <MapPin
                    className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#8B1313] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.venueLine1}</span>
                </p>
                <p className="mt-1 text-[clamp(10px,min(2.7cqw,1.45cqh),12px)] font-medium text-[#5C291E]">
                  {copy.venueLine2}
                </p>
              </div>
            </Reveal>
            */}

            {/* Lower Lotus Divider & Closing Card Blessing */}
            <Reveal immediate delay={0.7} className="w-full max-w-[68cqw] flex flex-col items-center gap-[clamp(6px,1.1cqh,10px)] mt-[clamp(4px,0.8cqh,8px)]">
              <div className="w-full max-w-[58cqw] flex items-center justify-center gap-2">
                <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C48A26]/70 to-[#C48A26]" />
                <img
                  src={leavesImg}
                  alt=""
                  aria-hidden="true"
                  className="h-[clamp(18px,3.6cqh,30px)] w-auto object-contain shrink-0"
                />
                <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C48A26]/70 to-[#C48A26]" />
              </div>
              <p className="text-[clamp(11px,min(2.9cqw,1.55cqh),13px)] font-medium text-[#3A1711] leading-relaxed">
                {copy.closingBlessing}
              </p>
            </Reveal>
          </div>

          {/* Subtle Bottom Scroll Cue over the crimson cloth base */}
          <motion.a
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: [0, 5, 0] }}
            transition={{
              opacity: { duration: 1.6, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] },
              y: { duration: 1.8, delay: 0.9, repeat: Infinity, ease: 'easeInOut' },
            }}
            href="#save-the-date"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('save-the-date')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            aria-label="Scroll to calendar and countdown"
            className="absolute bottom-[clamp(10px,2cqh,18px)] left-1/2 -translate-x-1/2 z-20 inline-flex flex-row items-center gap-1.5 whitespace-nowrap px-4 py-1 rounded-full bg-[#FBF1DF]/65 backdrop-blur-sm border border-[#C48A26]/70 text-[clamp(9px,2.3cqw,11px)] font-bold tracking-[0.22em] text-[#8B1313] shadow-sm hover:bg-[#FBF1DF]/85 transition-colors"
          >
            <ChevronDown className="w-4 h-4 text-[#8B1313]" />
            <span>SCROLL</span>
            <ChevronDown className="w-4 h-4 text-[#8B1313]" />
          </motion.a>
        </div>
      </div>
    </section>
  );
};
