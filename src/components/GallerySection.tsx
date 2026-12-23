import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import { GoldenBrushFlourish } from './CardOrnaments';
import { Reveal } from './Reveal';
import coupleWeddingPortrait from '../assets/couple-images/couple_wedding_portrait_1797027833187.jpg';
import coupleGayeHolud from '../assets/couple-images/couple_gaye_holud_1797027832708.jpg';
import coupleShubhoDrishti from '../assets/couple-images/couple_shubho_drishti_1797027838250.jpg';
import coupleMalaBodol from '../assets/couple-images/couple_mala_bodol_1797027835493.jpg';

const SLIDE_IMAGES = [
  coupleWeddingPortrait,
  coupleGayeHolud,
  coupleShubhoDrishti,
  coupleMalaBodol,
];

const swipeVariants = {
  enter: (dir: number) => ({ x: dir * 60, opacity: 0, scale: 0.95 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir * -60, opacity: 0, scale: 0.95 }),
};

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [bgError, setBgError] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const copy = WEDDING_COPY.gallery;
  const slides = copy.slides;
  const total = slides.length;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };
  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (deltaX > 40) {
      handlePrev();
    } else if (deltaX < -40) {
      handleNext();
    }
  };

  const renderPhotoCard = (slideIndex: number, isCenter: boolean) => {
    const slide = slides[slideIndex];
    const imageSrc = SLIDE_IMAGES[slideIndex % SLIDE_IMAGES.length];

    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#F3DFBF] ${isCenter
            ? 'rounded-2xl border-2 border-[#C48A26] ring-1 ring-inset ring-[#FFF9EF]/40'
            : 'rounded-xl border border-[#C48A26]/75'
          }`}
      >
        <img
          src={imageSrc}
          alt={`${slide.title} — ${slide.subtitle}`}
          loading="lazy"
          className={`w-full h-full object-cover object-top transition-transform duration-500 ${isCenter ? 'scale-[1.01]' : 'scale-100 brightness-[0.94]'
            }`}
        />
        {!isCenter && (
          <div
            className="absolute inset-0 bg-[#5C1A0E]/12 pointer-events-none"
            aria-hidden="true"
          />
        )}
      </div>
    );
  };

  return (
    <section
      id="gallery"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#F8EAD2] border-b border-[#8B1313]/18"
    >
      {/* Full-bleed 9:16 Golden Jasmine Wedding Memories Scrapbook Background */}
      {!bgError ? (
        <img
          src={GALLERY_BG_IMAGE_PATH}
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

      {/* Safe inner 9:16 content area centered cleanly between top hanging polaroids & bottom polaroid stacks/heart drape */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center gap-[clamp(10px,2.2cqh,18px)] px-[8.5cqw] pt-[14.5cqh] pb-[18cqh]">
          {/* Heading */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center max-w-[68cqw]">
            <p className="text-[clamp(9px,2.45cqw,11px)] font-semibold tracking-wider text-[#8B1313] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.4cqh] text-[clamp(1.12rem,5.1cqw,1.45rem)] font-bold text-[#8B1313] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(80px,24cqw,112px)] h-auto mt-[0.4cqh]" />
            <p className="mt-[0.65cqh] text-[clamp(9.5px,2.7cqw,12px)] text-[#5C291E] leading-[1.38]">
              {copy.lead}
            </p>
          </Reveal>

          {/* Inset 3-Card Peeking Carousel (side cards stay cleanly inside horizontal margins) */}
          <Reveal delay={0.15} className="w-full">
            <div
              className="relative h-[37.5cqh] w-full flex items-center justify-center touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
            {/* 3-Card Peeking Carousel — each slide animates smoothly between left, center, and right */}
            {slides.map((slide, idx) => {
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isVisible = isCenter || isLeft || isRight;

              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={{
                    x: isCenter ? '0%' : isLeft ? '-48%' : isRight ? '48%' : offset < 0 ? '-85%' : '85%',
                    scale: isCenter ? 1 : 0.7,
                    opacity: isCenter ? 1 : isVisible ? 0.9 : 0,
                    zIndex: isCenter ? 20 : isVisible ? 10 : 0,
                  }}
                  transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  onClick={() => {
                    if (isLeft) handlePrev();
                    else if (isRight) handleNext();
                  }}
                  className={`absolute w-[61%] h-[36.5cqh] rounded-2xl overflow-hidden ${isCenter
                      ? ''
                      : isVisible
                        ? 'cursor-pointer'
                        : 'pointer-events-none'
                    }`}
                >
                  {renderPhotoCard(idx, isCenter)}
                </motion.div>
              );
            })}
            </div>
          </Reveal>

          {/* Carousel Controls centered cleanly in the open valley between bottom polaroid stacks & above the heart ribbon */}
          <div className="flex items-center justify-center gap-[clamp(10px,3cqw,16px)]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-[clamp(30px,8cqw,36px)] h-[clamp(30px,8cqw,36px)] inline-flex items-center justify-center rounded-full bg-[#FBF1DF]/95 border border-[#8B1313]/35 text-[#8B1313] hover:bg-[#8B1313] hover:text-[#FFF9EF] transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronLeft className="w-[clamp(14px,3.6cqw,16px)] h-[clamp(14px,3.6cqw,16px)]" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Gallery slides">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={slide.title}
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`h-[clamp(6px,1.6cqw,8px)] rounded-full transition-all cursor-pointer ${idx === activeIndex
                      ? 'w-[clamp(18px,5.2cqw,24px)] bg-[#8B1313]'
                      : 'w-[clamp(6px,1.6cqw,8px)] bg-[#8B1313]/30 hover:bg-[#8B1313]/55'
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-[clamp(30px,8cqw,36px)] h-[clamp(30px,8cqw,36px)] inline-flex items-center justify-center rounded-full bg-[#FBF1DF]/95 border border-[#8B1313]/35 text-[#8B1313] hover:bg-[#8B1313] hover:text-[#FFF9EF] transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronRight className="w-[clamp(14px,3.6cqw,16px)] h-[clamp(14px,3.6cqw,16px)]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
