import React, { useEffect, useState } from 'react';
import standImg from '../assets/elements/stand.png';
import { Reveal } from './Reveal';
import {
  ORNATE_PARCHMENT_BG_PATH,
  WEDDING_COPY,
  WEDDING_DATE_ISO,
} from '../data/weddingData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
  LotusDivider,
} from './CardOrnaments';

interface CountdownTimerState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function getUpcomingWeddingTargetMs(nowMs: number): number {
  const configuredTarget = new Date(WEDDING_DATE_ISO).getTime();
  if (configuredTarget > nowMs) return configuredTarget;

  const year = new Date(nowMs).getFullYear();
  const thisYearTarget = new Date(`${year}-02-11T18:00:00+05:30`).getTime();
  if (thisYearTarget > nowMs) return thisYearTarget;

  return new Date(`${year + 1}-02-11T18:00:00+05:30`).getTime();
}

function computeCountdown(): CountdownTimerState {
  const now = Date.now();
  const target = getUpcomingWeddingTargetMs(now);
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

// February 2027 starts on Monday (Feb 1 = Mon, 1 leading blank cell) and has 28 days
const FEB_2027_LEADING_EMPTY = 1;
const FEB_2027_DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const HIGHLIGHTED_DAYS = new Set([11]);

export const SaveTheDateSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownTimerState>(() => computeCountdown());
  const [bgError, setBgError] = useState(false);
  const copy = WEDDING_COPY.saveTheDate;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timerUnits = [
    { label: copy.daysLabel, value: padTwo(countdown.days) },
    { label: copy.hoursLabel, value: padTwo(countdown.hours) },
    { label: copy.minutesLabel, value: padTwo(countdown.minutes) },
    { label: copy.secondsLabel, value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="save-the-date"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#F7E6CD] border-b border-[#8B1313]/20"
    >
      {/* Full-bleed 9:16 Ornate Parchment with Floral Corners & Golden Arch Background */}
      {!bgError ? (
        <img
          src={ORNATE_PARCHMENT_BG_PATH}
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

      {/* Container-sized 9:16 inner safe-area layout centered cleanly inside the arch, double border & lotus corners */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(10px,2cqh,16px)] px-[9.5cqw] pt-[12cqh] pb-[16cqh]">
          {/* Section Heading — centered inside the golden arch */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center max-w-[68cqw]">
            <p className="text-[clamp(9px,2.45cqw,11px)] font-semibold tracking-wider text-[#8B1313] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.4cqh] text-[clamp(1.12rem,5.1cqw,1.45rem)] font-bold text-[#8B1313] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(80px,24cqw,112px)] h-auto mt-[0.4cqh]" />
            <p className="mt-[0.6cqh] text-[clamp(9.5px,2.65cqw,12px)] text-[#5C291E] leading-[1.38]">
              {copy.lead}
            </p>
          </Reveal>

          {/* Ornate Calendar-Style Date Showcase Card */}
          <Reveal delay={0.15} className="relative w-full bg-[#FBF1DC]/92 ceremonial-dotted-frame rounded-xl px-[4cqw] py-[2cqh] shadow-[0_8px_22px_rgba(74,10,10,0.08)]">
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[5cqw] h-[5cqw] opacity-65" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[5cqw] h-[5cqw] opacity-65" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[5cqw] h-[5cqw] opacity-65" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[5cqw] h-[5cqw] opacity-65" />

            <div className="relative z-10 px-[0.8cqw]">
              {/* Month Banner */}
              <div className="flex flex-col items-center text-center pb-[1.1cqh] border-b border-dashed border-[#8B1313]/25">
                <div className="inline-flex items-center justify-center gap-1.5">
                  <LeafFlourish className="w-[clamp(14px,4cqw,20px)] h-auto shrink-0" />
                  <h3 className="font-serif text-[clamp(0.92rem,4.2cqw,1.16rem)] font-bold text-[#8B1313] tracking-wide leading-none">
                    {copy.monthTitle}
                  </h3>
                  <LeafFlourish flip className="w-[clamp(14px,4cqw,20px)] h-auto shrink-0" />
                </div>
                <p className="mt-[0.45cqh] text-[clamp(9px,2.45cqw,11px)] font-semibold text-[#9C5C14] leading-none">
                  {copy.bengaliMonth}
                </p>
              </div>

              {/* Weekday Header Strip */}
              <div className="mt-[1.1cqh] grid grid-cols-7 gap-x-0.5 rounded-md bg-[#8B1313]/8 py-[0.65cqh] text-center">
                {copy.weekdays.map((day, idx) => (
                  <span
                    key={day}
                    className={`text-[clamp(8px,2.3cqw,10px)] font-bold leading-none whitespace-nowrap ${
                      idx === 4 ? 'text-[#8B1313]' : 'text-[#5C291E]'
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>

              {/* Crisp Calendar Dates Grid (February 2027) — 11th (Thursday) Highlighted */}
              <div
                role="grid"
                aria-label={copy.monthTitle}
                className="mt-[0.9cqh] grid grid-cols-7 gap-x-0.5 gap-y-[0.55cqh] text-center"
              >
                {Array.from({ length: FEB_2027_LEADING_EMPTY }).map((_, i) => (
                  <div key={`empty-${i}`} role="gridcell" aria-hidden="true" className="h-[clamp(22px,3.8cqh,31px)]" />
                ))}
                {FEB_2027_DAYS.map((day) => {
                  const isCelebrationDay = HIGHLIGHTED_DAYS.has(day);

                  return (
                    <div
                      key={day}
                      role="gridcell"
                      aria-selected={isCelebrationDay}
                      className="h-[clamp(22px,3.8cqh,31px)] flex items-center justify-center"
                    >
                      {isCelebrationDay ? (
                        <span className="inline-flex items-center justify-center w-[clamp(21px,6cqw,28px)] h-[clamp(21px,6cqw,28px)] rounded-full bg-[#8B1313] border-[1.5px] border-[#E0AE49] text-[#FFF9EF] text-[clamp(10px,2.85cqw,12.5px)] font-bold leading-none tabular-nums shadow-xs">
                          {day}
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-[clamp(21px,6cqw,28px)] h-[clamp(21px,6cqw,28px)] text-[clamp(10px,2.85cqw,12.5px)] font-semibold text-[#3A1711] leading-none tabular-nums">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Live Ceremonial Countdown */}
          <Reveal delay={0.25} className="w-full text-center flex flex-col items-center">
            <LotusDivider className="mb-[1cqh] w-full max-w-[66cqw]" />

            <div className="inline-flex items-center justify-center gap-1.5">
              <LeafFlourish className="w-[clamp(13px,3.8cqw,18px)] h-auto shrink-0" />
              <p className="text-[clamp(9px,2.5cqw,11px)] font-bold tracking-[0.12em] uppercase text-[#8B1313] whitespace-nowrap">
                {copy.countdownHeadingUpcoming}
              </p>
              <LeafFlourish flip className="w-[clamp(13px,3.8cqw,18px)] h-auto shrink-0" />
            </div>

            <div
              aria-hidden="true"
              className="mt-[1.1cqh] h-[1px] w-full bg-gradient-to-r from-transparent via-[#C48A26]/70 to-transparent"
            />

            <dl
              aria-live="off"
              className="w-full py-[1.4cqh] grid grid-cols-4 items-center divide-x divide-[#8B1313]/20"
            >
              {timerUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center px-0.5">
                  <dd className="font-serif text-[clamp(1.18rem,5.7cqw,1.7rem)] font-bold text-[#8B1313] leading-none tracking-tight tabular-nums">
                    {unit.value}
                  </dd>
                  <span
                    aria-hidden="true"
                    className="mt-[0.6cqh] h-[1.5px] w-4 bg-gradient-to-r from-transparent via-[#C48A26] to-transparent"
                  />
                  <dt className="mt-[0.5cqh] text-[clamp(8px,2.2cqw,10px)] font-semibold tracking-[0.12em] uppercase text-[#5C291E]">
                    {unit.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div
              aria-hidden="true"
              className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C48A26]/70 to-transparent"
            />
          </Reveal>

        </div>

        {/* Traditional Bengali Piri Stand anchored at bottom */}
        <div className="absolute bottom-[4.2cqh] left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none">
          <Reveal delay={0.35} className="flex justify-center">
            <img
              src={standImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="w-[clamp(120px,40cqw,185px)] h-auto object-contain"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
