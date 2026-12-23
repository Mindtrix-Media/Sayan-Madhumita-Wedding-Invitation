import React, { useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  GOOGLE_MAPS_URL,
  VENUE_BG_IMAGE_PATH,
  WEDDING_COPY,
} from '../data/weddingData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
  LotusDivider,
  ScallopedActionButton,
  VenueMapIllustration,
} from './CardOrnaments';
import bengaliVenueEntrance from '../assets/background-images/bengali_venue_entrance_1797084070388.jpg';

export const VenueSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [bgError, setBgError] = useState(false);
  const copy = WEDDING_COPY.venue;
  const contact = WEDDING_COPY.footer;

  return (
    <section
      id="venue"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#F8EAD2] border-b border-[#8B1313]/18"
    >
      {/* Full-bleed 9:16 Draped Floral & Venue Sketch Background */}
      {!bgError ? (
        <img
          src={VENUE_BG_IMAGE_PATH}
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

      {/* Safe inner 9:16 content area centered clear of top symmetrical floral garlands & bottom hall/map artwork */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(10px,2cqh,16px)] px-[8.5cqw] pt-[6.8cqh] pb-[20.5cqh]">
          {/* Section Heading — nestled cleanly between top symmetrical hibiscus clusters */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center max-w-[58cqw]">
            <p className="text-[clamp(8.5px,2.35cqw,10.5px)] font-semibold tracking-wider text-[#8B1313] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.3cqh] text-[clamp(1.08rem,4.8cqw,1.38rem)] font-bold text-[#8B1313] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(74px,22cqw,104px)] h-auto mt-[0.3cqh]" />
            <p className="mt-[0.4cqh] text-[clamp(9px,2.55cqw,11.5px)] text-[#5C291E] leading-[1.32]">
              {copy.lead}
            </p>
          </Reveal>

          {/* Unified Ceremonial Parchment Venue Card */}
          <div className="relative w-full bg-[#FBF1DC]/92  ceremonial-dotted-frame rounded-xl px-[4.4cqw] py-[2.2cqh] shadow-[0_10px_26px_rgba(74,10,10,0.1)]">
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[4.8cqw] h-[4.8cqw] opacity-70" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[4.8cqw] h-[4.8cqw] opacity-70" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[4.8cqw] h-[4.8cqw] opacity-70" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[4.8cqw] h-[4.8cqw] opacity-70" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Double-Matted Gold-Framed Venue Photo inset clear of Corner Alponas */}
              <Reveal delay={0.15} className="w-full">
              <figure className="w-full rounded-xl border-2 border-[#C48A26] bg-[#FFF9EC] p-[0.8cqw] shadow-[0_6px_18px_rgba(74,10,10,0.14)]">
                <div className="rounded-lg overflow-hidden bg-[#F3DFBF]">
                  {!imgError ? (
                    <img
                      src={bengaliVenueEntrance}
                      alt="Radha-Krishna Bibaho Bhaban illuminated evening entrance decorated with marigold garlands, banana trees, and brass lamps"
                      loading="lazy" decoding="async" referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-[18.2cqh] object-cover object-center"
                    />
                  ) : (
                    <VenueMapIllustration />
                  )}
                </div>
              </figure>
              </Reveal>

              {/* Centered Ceremonial Venue Name & Address Only */}
              <Reveal delay={0.25} className="mt-[0.6cqh] w-full text-center flex flex-col items-center">
                <div className="inline-flex items-center justify-center gap-1.5">
                  <LeafFlourish className="w-[clamp(12px,3.3cqw,16px)] h-auto shrink-0" />
                  <p className="text-[clamp(8.5px,2.3cqw,10px)] font-bold tracking-[0.14em] text-[#9C5C14]">
                    {copy.badgeLabel}
                  </p>
                  <LeafFlourish flip className="w-[clamp(12px,3.3cqw,16px)] h-auto shrink-0" />
                </div>

                <h3 className="mt-[0.25cqh] font-serif text-[clamp(0.96rem,4.35cqw,1.2rem)] font-bold text-[#8B1313] leading-snug">
                  {copy.hallName}
                </h3>

                <LotusDivider className="mt-[0.35cqh] w-full max-w-[58cqw]" />

                <p className="mt-[0.7cqh] inline-flex items-start justify-center gap-1.5 text-center text-[clamp(9.5px,2.75cqw,12px)] font-medium text-[#3A1711] leading-snug max-w-[70cqw]">
                  <MapPin
                    className="w-[clamp(11px,3cqw,13px)] h-[clamp(11px,3cqw,13px)] text-[#8B1313] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{copy.addressFull}</span>
                </p>
              </Reveal>

              {/* Tapered Gold Hairline Rule */}
              <div
                aria-hidden="true"
                className="mt-[0.6cqh] h-[1px] w-full bg-gradient-to-r from-transparent via-[#C48A26]/65 to-transparent"
              />

              {/* Stacked Ceremonial Action Buttons Inside Card */}
              <Reveal delay={0.35} className="mt-[0.7cqh] w-full flex flex-col items-center gap-[0.95cqh]">
                <ScallopedActionButton
                  href={GOOGLE_MAPS_URL}
                  label={copy.openMaps}
                  icon={<ExternalLink className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)]" aria-hidden="true" />}
                />
              </Reveal>
            </div>
          </div>

          {/* Family Contact Numbers Directly Below Venue Card, Cleanly Above Hall & Map Artwork */}
          <div className="w-full text-center flex flex-col items-center px-1">
            <p className="text-[clamp(8.5px,2.35cqw,10.5px)] font-bold tracking-[0.1em] text-[#8B1313] leading-tight">
              {contact.contactKicker}
            </p>
            <div className="mt-[0.55cqh] flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[clamp(9.5px,2.65cqw,12px)] font-semibold text-[#3A1711]">
              <a
                href={contact.contactOneHref}
                className="inline-flex items-center gap-1 hover:text-[#8B1313] transition-colors underline decoration-[#C48A26]/75 underline-offset-4"
              >
                <Phone className="w-[clamp(10px,2.7cqw,12px)] h-[clamp(10px,2.7cqw,12px)] text-[#8B1313] shrink-0" aria-hidden="true" />
                <span>{contact.contactOneLabel}</span>
              </a>
              <span aria-hidden="true" className="text-[#8B1313]/45">
                ·
              </span>
              <a
                href={contact.contactTwoHref}
                className="inline-flex items-center gap-1 hover:text-[#8B1313] transition-colors underline decoration-[#C48A26]/75 underline-offset-4"
              >
                <Phone className="w-[clamp(10px,2.7cqw,12px)] h-[clamp(10px,2.7cqw,12px)] text-[#8B1313] shrink-0" aria-hidden="true" />
                <span>{contact.contactTwoLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
