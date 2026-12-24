import React, { useState } from 'react';
import { Heart, MapPin } from 'lucide-react';
import containerImg from '../assets/elements/container.png';
import { Reveal } from './Reveal';
import {
  EVENTS_BG_IMAGE_PATH,
  WEDDING_COPY,
  WEDDING_DAYS,
  WeddingDayId,
} from '../data/weddingData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
} from './CardOrnaments';

export const EventsSection: React.FC = () => {
  const [selectedDayId, setSelectedDayId] = useState<WeddingDayId>('day1');
  const [bgError, setBgError] = useState(false);
  const copy = WEDDING_COPY;

  const activeDay = WEDDING_DAYS.find((d) => d.id === selectedDayId) ?? WEDDING_DAYS[0];

  return (
    <section
      id="events"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#F8EAD2] border-b border-[#8B1313]/20"
    >
      {/* Full-bleed 9:16 Ornate Bengali Wedding Schedule Background */}
      {!bgError ? (
        <img
          src={EVENTS_BG_IMAGE_PATH}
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

      {/* Safe inner 9:16 content area centered between top silk arch/garland/lanterns & bottom dhak/pradip drape */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-start gap-[clamp(6px,1.2cqh,10px)] px-[12.5cqw] pt-[15cqh] pb-[14cqh]">
          {/* Section Header — centered neatly between top-left garland and top-right hanging lanterns */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center max-w-[58cqw]">
            <p className="text-[clamp(8.5px,2.35cqw,10.5px)] font-semibold tracking-wider text-[#8B1313] leading-tight">
              {copy.events.kicker}
            </p>
            <h2 className="mt-[0.35cqh] text-[clamp(1.08rem,4.8cqw,1.38rem)] font-bold text-[#8B1313] leading-tight">
              {copy.events.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(76px,22cqw,104px)] h-auto mt-[0.35cqh]" />
            <p className="mt-[0.45cqh] text-[clamp(9px,2.55cqw,11.5px)] text-[#5C291E] leading-[1.35]">
              {copy.events.lead}
            </p>
          </Reveal>

          {/* Top 3-Day Selector Tabs */}
          <Reveal delay={0.15} className="w-full">
          <div
            role="tablist"
            aria-label={copy.events.heading}
            className={`w-full grid gap-[1.8cqw] ${
              WEDDING_DAYS.length === 1
                ? 'grid-cols-1 max-w-[46cqw] mx-auto'
                : 'grid-cols-3'
            }`}
          >
            {WEDDING_DAYS.map((day) => {
              const isSelected = day.id === activeDay.id;

              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  id={`tab-${day.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${day.id}`}
                  onClick={() => setSelectedDayId(day.id)}
                  className={`relative min-h-[48px] h-[8cqh] max-h-[64px] flex flex-col items-center justify-center rounded-xl px-1.5 py-1 text-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1313] ${
                    isSelected
                      ? 'bg-[#8B1313] text-[#FFF9EF] border-2 border-[#E0AE49] shadow-sm'
                      : 'bg-[#FBF1DF]/90 text-[#3A1711] border border-[#C48A26]/60 hover:border-[#8B1313]/60 hover:bg-[#FFF9EF]'
                  }`}
                >
                  {day.isMainWeddingDay && (
                    <Heart
                      className={`w-[clamp(8px,2.1cqw,10px)] h-[clamp(8px,2.1cqw,10px)] absolute top-1 right-1 ${
                        isSelected
                          ? 'fill-[#E0AE49] text-[#E0AE49]'
                          : 'fill-[#8B1313]/70 text-[#8B1313]/70'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-[clamp(8px,2.2cqw,9.5px)] font-semibold tracking-wider leading-none whitespace-nowrap ${
                      isSelected ? 'text-[#F6D381]' : 'text-[#8B1313]'
                    }`}
                  >
                    {day.dayNumber}
                  </span>
                  <span
                    className={`mt-[0.45cqh] font-serif text-[clamp(12px,3.45cqw,15px)] font-bold leading-none tabular-nums whitespace-nowrap ${
                      isSelected ? 'text-[#FFF9EF]' : 'text-[#3A1711]'
                    }`}
                  >
                    {day.shortDate}
                  </span>
                  <span
                    className={`mt-[0.4cqh] text-[clamp(8px,2.15cqw,9.5px)] font-medium leading-none whitespace-nowrap ${
                      isSelected ? 'text-[#FBF1DF]/90' : 'text-[#7C3B1A]'
                    }`}
                  >
                    {day.bengaliDate}
                  </span>
                </button>
              );
            })}
          </div>
          </Reveal>

          {/* Selected Day Schedule Card */}
          <Reveal delay={0.25} className="w-full">
          <div
            id={`panel-${activeDay.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeDay.id}`}
            className="relative w-full mx-auto bg-[#FBF1DC]/92 ceremonial-dotted-frame rounded-xl px-[4.5cqw] py-[2cqh] shadow-[0_8px_22px_rgba(74,10,10,0.08)]"
          >
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[4.8cqw] h-[4.8cqw] opacity-65" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[4.8cqw] h-[4.8cqw] opacity-65" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[4.8cqw] h-[4.8cqw] opacity-65" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[4.8cqw] h-[4.8cqw] opacity-65" />

            <div className="relative z-10 px-0.5">
              {/* Active Day Header — Centered Fit */}
              <div className="flex flex-col items-center text-center pb-[1.1cqh] border-b border-dashed border-[#8B1313]/25">
                <div className="inline-flex items-center justify-center gap-1.5 max-w-full">
                  <LeafFlourish className="w-[clamp(11px,3.2cqw,15px)] h-auto shrink-0" />
                  <h3 className="font-serif text-[clamp(10px,2.85cqw,13.5px)] font-bold text-[#8B1313] leading-snug text-center">
                    {activeDay.fullDateHeading}
                  </h3>
                  <LeafFlourish flip className="w-[clamp(11px,3.2cqw,15px)] h-auto shrink-0" />
                </div>
                <p className="mt-[0.3cqh] text-[clamp(8.5px,2.4cqw,10.5px)] font-semibold text-[#9C5C14]">
                  {activeDay.themeTitle}
                </p>
              </div>

              {/* Day-Wise Ceremonies — 2-Column Time | Ceremony & Venue */}
              <div className="mt-[0.9cqh]">
                {activeDay.events.map((ev, index) => (
                  <div key={ev.id}>
                    <article className="py-[1.1cqh] first:pt-[0.4cqh] last:pb-[0.4cqh] w-full flex items-stretch justify-center gap-[2.2cqw]">
                      <div className="w-[17.5cqw] shrink-0 flex flex-col items-end justify-center text-right">
                        <p className="font-serif text-[clamp(9.5px,2.75cqw,12px)] font-bold text-[#8B1313] leading-tight tabular-nums">
                          {ev.time}
                        </p>
                        <span
                          aria-hidden="true"
                          className="mt-[0.45cqh] h-[1.5px] w-[5.5cqw] bg-gradient-to-l from-[#C48A26] to-transparent"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="w-[1px] self-stretch bg-gradient-to-b from-transparent via-[#8B1313]/40 to-transparent shrink-0"
                      />

                      <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
                        <h4 className="font-serif text-[clamp(11.5px,3.3cqw,14.5px)] font-bold text-[#3A1711] leading-snug">
                          {ev.title}
                        </h4>
                        <p className="mt-[0.3cqh] inline-flex items-start gap-1 text-[clamp(9px,2.4cqw,11px)] font-medium text-[#7C3B1A] leading-tight">
                          <MapPin
                            className="w-[clamp(10px,2.7cqw,12px)] h-[clamp(10px,2.7cqw,12px)] text-[#8B1313]/75 shrink-0 mt-[1px]"
                            aria-hidden="true"
                          />
                          <span>{ev.venue}</span>
                        </p>
                      </div>
                    </article>

                    {index < activeDay.events.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C48A26]/55 to-transparent"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          </Reveal>

        </div>

        {/* Traditional Bengali Gachkouto Container anchored at bottom, rotated 35deg */}
        <div className="absolute bottom-[6cqh] left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
          <Reveal delay={0.35} className="flex justify-center">
            <img
              src={containerImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-[clamp(80px,16cqh,132px)] w-auto object-contain rotate-[35deg]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
