import React from 'react';
import leavesImg from '../assets/elements/leaves.png';

/**
 * Top ceremonial Bengali Topor crest flanked by tapering sindoor dots,
 * faithful to the top centerpiece of the reference card.
 */
export const ToporCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Left tapering arc of crimson dots */}
    <circle cx="52" cy="40" r="1.6" fill="#8B1313" opacity="0.72" />
    <circle cx="64" cy="34" r="2.1" fill="#8B1313" opacity="0.82" />
    <circle cx="77" cy="29" r="2.6" fill="#8B1313" opacity="0.9" />
    <circle cx="91" cy="26" r="3.1" fill="#8B1313" />
    <circle cx="106" cy="24" r="3.5" fill="#8B1313" />

    {/* Right tapering arc of crimson dots */}
    <circle cx="174" cy="24" r="3.5" fill="#8B1313" />
    <circle cx="189" cy="26" r="3.1" fill="#8B1313" />
    <circle cx="203" cy="29" r="2.6" fill="#8B1313" opacity="0.9" />
    <circle cx="216" cy="34" r="2.1" fill="#8B1313" opacity="0.82" />
    <circle cx="228" cy="40" r="1.6" fill="#8B1313" opacity="0.72" />

    {/* Stylized Bengali Topor Spire */}
    <path
      d="M140 5C142.2 8.5 142.6 11.2 140 13.4C137.4 11.2 137.8 8.5 140 5Z"
      fill="#8B1313"
    />
    <path
      d="M140 13.5C134 15.8 131 19 133.5 22.5C126.5 24 123.8 28.5 127 32.5C120.5 34.5 118 40 119.5 45.5C128 41.5 134.8 44 140 48.2C145.2 44 152 41.5 160.5 45.5C162 40 159.5 34.5 153 32.5C156.2 28.5 153.5 24 146.5 22.5C149 19 146 15.8 140 13.5Z"
      stroke="#8B1313"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M132.5 22.5C137 20.8 143 20.8 147.5 22.5"
      stroke="#8B1313"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M127.5 32.5C135.2 29.8 144.8 29.8 152.5 32.5"
      stroke="#8B1313"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Curved golden calligraphic brush underline beneath the main Bengali title.
 */
export const GoldenBrushFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 16C78 4.5 182 4.5 244 16"
      stroke="url(#goldBrushGrad)"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
    <path
      d="M66 19C108 12.5 152 12.5 194 19"
      stroke="#C48A26"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.7"
    />
    <defs>
      <linearGradient id="goldBrushGrad" x1="16" y1="12" x2="244" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C48A26" stopOpacity="0.15" />
        <stop offset="0.25" stopColor="#D89E30" />
        <stop offset="0.5" stopColor="#B87A18" />
        <stop offset="0.75" stopColor="#D89E30" />
        <stop offset="1" stopColor="#C48A26" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Delicate hairline crimson rule interrupted by a hand-drawn lotus blossom.
 */
export const LotusDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2 w-full ${className}`} aria-hidden="true">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C48A26]/70 to-[#C48A26]" />
    <img
      src={leavesImg}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className="h-[clamp(18px,3.6cqh,30px)] w-auto object-contain shrink-0"
    />
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C48A26]/70 to-[#C48A26]" />
  </div>
);

/**
 * Golden botanical sprig flanking couple names and ceremonial plaques.
 */
export const LeafFlourish: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 54 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path d="M50 16C37 16 23 16 8 16" stroke="#C48A26" strokeWidth="1.4" strokeLinecap="round" />
    <path
      d="M42 16C39 10 34 6 27 5.5C30 11 35 15 42 16Z"
      fill="#C9902A"
      opacity="0.92"
    />
    <path
      d="M42 16C39 22 34 26 27 26.5C30 21 35 17 42 16Z"
      fill="#C9902A"
      opacity="0.92"
    />
    <path
      d="M31 16C28 11 23 8 17 8C20 12.5 25 15.5 31 16Z"
      fill="#D8A23C"
    />
    <path
      d="M31 16C28 21 23 24 17 24C20 19.5 25 16.5 31 16Z"
      fill="#D8A23C"
    />
    <path
      d="M19 16C15 13 10 12.2 5 16C10 19.8 15 19 19 16Z"
      fill="#C48A26"
    />
  </svg>
);

/**
 * Golden ornamental mandala wreath encircling the '&' between Sayan Basak and Madhumita Ghosh.
 */
export const GoldenAmpersandWreath: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative inline-flex items-center justify-center w-14 h-14 shrink-0 ${className}`}>
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full"
    >
      <circle cx="40" cy="40" r="24" stroke="#D19932" strokeWidth="1.5" fill="#FBF1DF" />
      <circle cx="40" cy="40" r="29" stroke="#C48A26" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
      {/* 8 mandala lotus tips around wreath */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 40 40)`}>
          <path
            d="M40 5C42.5 9.5 42.5 12.5 40 15C37.5 12.5 37.5 9.5 40 5Z"
            fill={deg % 90 === 0 ? '#C48A26' : '#DDA944'}
          />
        </g>
      ))}
    </svg>
    <span className="relative font-serif text-[clamp(1rem,3.6cqw,1.3rem)] font-bold text-[#8B1313] leading-none select-none">
      &amp;
    </span>
  </div>
);

/**
 * Scalloped deep crimson ceremonial badge matching the "শুভ বিবাহ" plaque in the card.
 */
export const ScallopedPlaque: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => (
  <div className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 ${className}`}>
    <LeafFlourish className="w-[clamp(22px,7cqw,38px)] h-auto shrink-0" />
    <div className="relative inline-flex items-center justify-center px-[clamp(1.2rem,6cqw,2rem)] py-[clamp(0.28rem,0.9cqh,0.48rem)]">
      <svg
        viewBox="0 0 260 64"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full drop-shadow-sm"
      >
        {/* Outer gold-crimson scalloped cartouche */}
        <path
          d="M28 6H232C232 14.5 239.5 20 250 20V44C239.5 44 232 49.5 232 58H28C28 49.5 20.5 44 10 44V20C20.5 20 28 14.5 28 6Z"
          fill="#8B1313"
          stroke="#C48A26"
          strokeWidth="1.6"
        />
        <path
          d="M32 10.5H228C228.5 17.5 235 23 245 23.8V40.2C235 41 228.5 46.5 228 53.5H32C31.5 46.5 25 41 15 40.2V23.8C25 23 31.5 17.5 32 10.5Z"
          stroke="#F8E9D2"
          strokeWidth="0.9"
          opacity="0.55"
        />
      </svg>
      <span className="relative z-10 text-[clamp(0.95rem,min(4.5cqw,2.35cqh),1.25rem)] font-bold tracking-wide text-[#FFF9EF] leading-tight whitespace-nowrap">
        {label}
      </span>
    </div>
    <LeafFlourish flip className="w-[clamp(22px,7cqw,38px)] h-auto shrink-0" />
  </div>
);

/**
 * Interactive scalloped crimson-and-gold ceremonial button styled directly after
 * the hero section's Shubho Bibaho scalloped cartouche and golden leaf flourishes.
 */
export const ScallopedActionButton: React.FC<{
  onClick?: () => void;
  href?: string;
  label: string;
  icon?: React.ReactNode;
  className?: string;
}> = ({ onClick, href, label, icon, className = '' }) => {
  const sharedClasses = `group inline-flex items-center justify-center gap-[clamp(4px,1.6cqw,8px)] cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-[#8B1313] focus-visible:outline-offset-4 ${className}`;

  const innerContent = (
    <>
      <LeafFlourish className="w-[clamp(18px,5.6cqw,28px)] h-auto shrink-0 transition-transform group-hover:-translate-x-0.5" />
      <span className="relative inline-flex items-center justify-center gap-[clamp(5px,1.5cqw,8px)] px-[clamp(18px,6cqw,28px)] py-[clamp(6px,1.1cqh,9px)] min-h-[clamp(34px,5.2cqh,42px)]">
        <svg
          viewBox="0 0 280 64"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full drop-shadow-sm"
        >
          <path
            d="M28 6H252C252 14.5 259.5 20 270 20V44C259.5 44 252 49.5 252 58H28C28 49.5 20.5 44 10 44V20C20.5 20 28 14.5 28 6Z"
            className="fill-[#8B1313] group-hover:fill-[#6D0D0D] transition-colors"
            stroke="#C48A26"
            strokeWidth="1.8"
          />
          <path
            d="M32 10.5H248C248.5 17.5 255 23 265 23.8V40.2C255 41 248.5 46.5 248 53.5H32C31.5 46.5 25 41 15 40.2V23.8C25 23 31.5 17.5 32 10.5Z"
            stroke="#F8E9D2"
            strokeWidth="0.9"
            opacity="0.58"
          />
        </svg>
        {icon && <span className="relative z-10 text-[#F4CA74] shrink-0">{icon}</span>}
        <span className="relative z-10 text-[clamp(10.5px,2.9cqw,13px)] font-bold tracking-wide text-[#FFF9EF] whitespace-nowrap">
          {label}
        </span>
      </span>
      <LeafFlourish flip className="w-[clamp(18px,5.6cqw,28px)] h-auto shrink-0 transition-transform group-hover:translate-x-0.5" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {innerContent}
    </button>
  );
};

/**
 * Corner Bengali Alpona ornament for the ceremonial rectangular frame.
 */
export const CornerAlpona: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const transformMap = {
    tl: '',
    tr: '-scale-x-100',
    bl: '-scale-y-100',
    br: '-scale-x-100 -scale-y-100',
  };
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-12 h-12 pointer-events-none ${transformMap[position]} ${className}`}
    >
      <path d="M4 4H58" stroke="#8B1313" strokeWidth="1.6" />
      <path d="M4 4V58" stroke="#8B1313" strokeWidth="1.6" />
      <path
        d="M8 8C20 8 30 12 34 22C24 22 18 28 18 38C10 34 8 22 8 8Z"
        fill="#8B1313"
        fillOpacity="0.12"
        stroke="#8B1313"
        strokeWidth="1.2"
      />
      <path
        d="M12 12C19 14 23 19 25 25"
        stroke="#C48A26"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="15" cy="15" r="2.2" fill="#8B1313" />
      <circle cx="30" cy="12" r="1.5" fill="#C48A26" />
      <circle cx="12" cy="30" r="1.5" fill="#C48A26" />
    </svg>
  );
};

/**
 * Left-side illustrated Banana Leaves, cascading Jasmine Garland (Mala), and Red Hibiscus,
 * evoking the lush left edge of the card.
 */
export const BananaLeafGarland: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Upper lush banana leaf */}
    <g className="animate-sway">
      <path
        d="M-6 52C28 24 88 8 150 18C124 62 78 100 10 112C2 96 -6 72 -6 52Z"
        fill="url(#bananaLeaf1)"
        stroke="#2E4A11"
        strokeWidth="1.5"
      />
      <path d="M0 78C48 56 96 36 144 20" stroke="#7EA432" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 62L62 32M64 50L92 22M92 38L116 18M44 62L78 72M74 48L104 54" stroke="#3B5B17" strokeWidth="1" opacity="0.55" />

      {/* Lower overlapping banana leaf */}
      <path
        d="M-4 110C48 92 114 96 156 128C114 148 58 148 4 134C-2 126 -4 118 -4 110Z"
        fill="url(#bananaLeaf2)"
        stroke="#2E4A11"
        strokeWidth="1.5"
      />
      <path d="M0 120C54 114 104 116 148 128" stroke="#89AD38" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Cascading white jasmine/rajanigandha mala */}
    <g>
      <path d="M34 128V384" stroke="#6B8E23" strokeWidth="2" opacity="0.45" />
      {[146, 166, 186, 206, 226, 278, 298, 318, 338, 358, 378].map((cy, idx) => (
        <g key={cy} transform={`translate(${idx % 2 === 0 ? 30 : 38}, ${cy})`}>
          <circle cx="-8" cy="-4" r="6" fill="#FFFDF7" stroke="#DFC89C" strokeWidth="0.9" />
          <circle cx="8" cy="-4" r="6" fill="#FFFDF7" stroke="#DFC89C" strokeWidth="0.9" />
          <circle cx="0" cy="-10" r="6" fill="#FFFBF0" stroke="#DFC89C" strokeWidth="0.9" />
          <circle cx="-5" cy="5" r="6" fill="#FFFBF0" stroke="#DFC89C" strokeWidth="0.9" />
          <circle cx="6" cy="5" r="6" fill="#FFFDF7" stroke="#DFC89C" strokeWidth="0.9" />
          <circle cx="0" cy="-1" r="2.6" fill="#E3AD3B" />
        </g>
      ))}
    </g>

    {/* Vibrant Red Hibiscus (Jaba Phul) nestled in the garland */}
    <g transform="translate(46, 246)">
      <path
        d="M0 -4C-16 -24 -4 -42 12 -32C24 -24 14 -6 0 -4Z"
        fill="url(#hibiscusGrad)"
        stroke="#7D120D"
        strokeWidth="1.2"
      />
      <path
        d="M4 0C26 -14 42 2 30 16C20 26 4 14 4 0Z"
        fill="url(#hibiscusGrad)"
        stroke="#7D120D"
        strokeWidth="1.2"
      />
      <path
        d="M2 4C18 24 0 42 -12 28C-20 18 -8 4 2 4Z"
        fill="url(#hibiscusGrad)"
        stroke="#7D120D"
        strokeWidth="1.2"
      />
      <path
        d="M-4 2C-26 14 -40 -2 -26 -16C-16 -26 -2 -12 -4 2Z"
        fill="url(#hibiscusGrad)"
        stroke="#7D120D"
        strokeWidth="1.2"
      />
      <path
        d="M-2 -4C-24 -12 -22 -34 -6 -32C8 -30 4 -10 -2 -4Z"
        fill="url(#hibiscusGrad)"
        stroke="#7D120D"
        strokeWidth="1.2"
      />
      {/* Deep crimson center & golden stamen */}
      <circle cx="0" cy="0" r="6" fill="#6E0B0B" />
      <path d="M0 0L18 -14" stroke="#F4C44E" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="19" cy="-15" r="2.2" fill="#FFF2A8" />
      <circle cx="16" cy="-18" r="1.8" fill="#F4C44E" />
      <circle cx="21" cy="-11" r="1.8" fill="#F4C44E" />
    </g>

    <defs>
      <linearGradient id="bananaLeaf1" x1="0" y1="16" x2="148" y2="108" gradientUnits="userSpaceOnUse">
        <stop stopColor="#5C8223" />
        <stop offset="0.55" stopColor="#779E2F" />
        <stop offset="1" stopColor="#436417" />
      </linearGradient>
      <linearGradient id="bananaLeaf2" x1="0" y1="98" x2="150" y2="142" gradientUnits="userSpaceOnUse">
        <stop stopColor="#496D19" />
        <stop offset="0.5" stopColor="#6D932A" />
        <stop offset="1" stopColor="#3B5B13" />
      </linearGradient>
      <radialGradient id="hibiscusGrad" cx="0.3" cy="0.3" r="0.8">
        <stop stopColor="#EF4E23" />
        <stop offset="0.65" stopColor="#C92214" />
        <stop offset="1" stopColor="#8E100B" />
      </radialGradient>
    </defs>
  </svg>
);

/**
 * Top-right crimson & ivory-gold draped Banarasi ceremonial curtain.
 */
export const BanarasiDrape: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Deep crimson silk fold */}
    <path
      d="M44 0H180V196C146 176 116 138 92 92C72 56 58 26 44 0Z"
      fill="url(#drapeCrimson)"
    />
    {/* Secondary ivory-gold pleated silk sash */}
    <path
      d="M84 0H142C146 56 158 106 180 148V176C144 140 112 88 84 0Z"
      fill="url(#drapeIvory)"
    />
    {/* Zari gold border lines */}
    <path
      d="M58 0C76 42 104 94 142 140C154 154 166 166 180 176"
      stroke="#E5B24C"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M66 0C84 42 112 92 148 136C159 149 170 160 180 168"
      stroke="#FBF1DF"
      strokeWidth="1.2"
      strokeDasharray="4 4"
      opacity="0.85"
    />
    <path
      d="M114 0C128 48 148 96 180 140"
      stroke="#B92B1B"
      strokeWidth="1.6"
      strokeDasharray="3 5"
      opacity="0.7"
    />
    {/* Gold decorative paisley dots on upper corner */}
    <circle cx="158" cy="24" r="3" fill="#E5B24C" opacity="0.85" />
    <circle cx="168" cy="40" r="2.2" fill="#E5B24C" opacity="0.75" />
    <circle cx="146" cy="42" r="2" fill="#E5B24C" opacity="0.7" />
    <defs>
      <linearGradient id="drapeCrimson" x1="60" y1="0" x2="176" y2="188" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9C1414" />
        <stop offset="0.5" stopColor="#770C0C" />
        <stop offset="1" stopColor="#B42214" />
      </linearGradient>
      <linearGradient id="drapeIvory" x1="88" y1="0" x2="176" y2="160" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBF0D9" />
        <stop offset="0.6" stopColor="#F1D5A2" />
        <stop offset="1" stopColor="#DFAD53" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Artisanal illustrated ceremonial trio (Shola Topor, Brass Mangal Ghat, Lit Brass Pradip, Mishti Plate)
 * mirroring the charming Bengali illustrations along the base of the card.
 */
export const CeremonialMotifStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 680 156"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Subtle crimson silk ribbon wave grounding the props */}
    <path
      d="M12 138C140 120 260 152 380 132C490 114 580 142 668 130V152H12V138Z"
      fill="#8B1313"
      fillOpacity="0.1"
    />
    <line x1="20" y1="142" x2="660" y2="142" stroke="#8B1313" strokeWidth="1" strokeOpacity="0.28" />

    {/* 1. Traditional Shola Topor (left) */}
    <g transform="translate(86, 26)">
      <ellipse cx="48" cy="112" rx="44" ry="8" fill="#D9B78C" opacity="0.4" />
      <path
        d="M48 8L54 20H42L48 8Z"
        fill="#FFFBF2"
        stroke="#8B1313"
        strokeWidth="1.4"
      />
      <path
        d="M36 22C36 18 60 18 60 22L66 42H30L36 22Z"
        fill="#FFFBF2"
        stroke="#B37D3B"
        strokeWidth="1.4"
      />
      <path
        d="M26 44C26 39 70 39 70 44L78 72H18L26 44Z"
        fill="#FFF9EC"
        stroke="#B37D3B"
        strokeWidth="1.4"
      />
      <path
        d="M14 74C14 68 82 68 82 74L90 106C62 114 34 114 6 106L14 74Z"
        fill="#FFFDF7"
        stroke="#8B1313"
        strokeWidth="1.5"
      />
      {/* Red & gold alpona scallops */}
      <path d="M18 86Q28 78 38 86T58 86T78 86" stroke="#A31616" strokeWidth="1.4" fill="none" />
      <circle cx="28" cy="96" r="2.2" fill="#A31616" />
      <circle cx="48" cy="98" r="2.4" fill="#C48A26" />
      <circle cx="68" cy="96" r="2.2" fill="#A31616" />
      <circle cx="48" cy="58" r="2.2" fill="#A31616" />
    </g>

    {/* 2. Brass Mangal Ghat with Mango Leaves & Coconut */}
    <g transform="translate(248, 22)">
      <ellipse cx="52" cy="116" rx="34" ry="7" fill="#D9B78C" opacity="0.45" />
      {/* Mango leaves fanning out */}
      <path d="M52 46C34 22 18 16 10 22C20 34 34 46 52 46Z" fill="#5D8423" stroke="#2F4A11" strokeWidth="1.2" />
      <path d="M52 46C42 18 36 8 44 4C52 16 54 30 52 46Z" fill="#719A2D" stroke="#2F4A11" strokeWidth="1.2" />
      <path d="M52 46C62 18 68 8 60 4C52 16 50 30 52 46Z" fill="#5D8423" stroke="#2F4A11" strokeWidth="1.2" />
      <path d="M52 46C70 22 86 16 94 22C84 34 70 46 52 46Z" fill="#4B6E1F" stroke="#2F4A11" strokeWidth="1.2" />
      {/* Coconut */}
      <ellipse cx="52" cy="40" rx="14" ry="12" fill="#7D4927" stroke="#4D2A13" strokeWidth="1.2" />
      {/* Brass Pot */}
      <path
        d="M34 52H70C68 58 70 62 76 68C84 78 84 96 74 108C66 116 38 116 30 108C20 96 20 78 28 68C34 62 36 58 34 52Z"
        fill="url(#brassGrad)"
        stroke="#804E10"
        strokeWidth="1.5"
      />
      <rect x="31" y="47" width="42" height="6" rx="3" fill="#E4B34C" stroke="#804E10" strokeWidth="1.2" />
      {/* Auspicious Swastika mark */}
      <g stroke="#8B1313" strokeWidth="2.1" strokeLinecap="round">
        <path d="M52 74V96M41 85H63" />
        <path d="M52 74H61M63 85V94M52 96H43M41 85V76" />
      </g>
    </g>

    {/* 3. Tall Brass Pradip (Ceremonial Lamp) with warm glowing flames */}
    <g transform="translate(418, 16)">
      <ellipse cx="38" cy="122" rx="28" ry="6" fill="#D9B78C" opacity="0.45" />
      {/* Soft glow halo */}
      <circle cx="38" cy="30" r="24" fill="#F2B84B" opacity="0.22" />
      {/* Flames */}
      <g className="animate-flame">
        <path d="M16 40C16 33 20 27 20 27C20 27 24 33 24 40C24 43 16 43 16 40Z" fill="#E87A14" />
        <path d="M18.2 40C18.2 36 20 32 20 32C20 32 21.8 36 21.8 40Z" fill="#FFF3B0" />
        <path d="M52 40C52 33 56 27 56 27C56 27 60 33 60 40C60 43 52 43 52 40Z" fill="#E87A14" />
        <path d="M54.2 40C54.2 36 56 32 56 32C56 32 57.8 36 57.8 40Z" fill="#FFF3B0" />
      </g>
      {/* Lamp crown & bowl */}
      <path d="M38 14C42 22 44 28 38 36C32 28 34 22 38 14Z" fill="#E0AE49" stroke="#804E10" strokeWidth="1.3" />
      <path d="M12 44H64C60 54 50 58 38 58C26 58 16 54 12 44Z" fill="url(#brassGrad)" stroke="#804E10" strokeWidth="1.4" />
      {/* Stem & pedestal */}
      <path d="M34 58H42L45 108H31L34 58Z" fill="url(#brassGrad)" stroke="#804E10" strokeWidth="1.4" />
      <circle cx="38" cy="78" r="5" fill="#E9BC5B" stroke="#804E10" strokeWidth="1.2" />
      <path d="M18 118C22 108 54 108 58 118H18Z" fill="url(#brassGrad)" stroke="#804E10" strokeWidth="1.4" />
    </g>

    {/* 4. Brass Thali of Bengali Mishti / Sondesh */}
    <g transform="translate(534, 82)">
      <ellipse cx="48" cy="54" rx="44" ry="11" fill="url(#brassGrad)" stroke="#804E10" strokeWidth="1.5" />
      <ellipse cx="48" cy="51" rx="36" ry="7" fill="#F2CB70" stroke="#9B661B" strokeWidth="1" />
      {/* Mishti / Ladoo spheres */}
      <circle cx="32" cy="44" r="10.5" fill="#FCE5B0" stroke="#BA8232" strokeWidth="1.2" />
      <circle cx="50" cy="45" r="10.5" fill="#FFF0C8" stroke="#BA8232" strokeWidth="1.2" />
      <circle cx="66" cy="44" r="10.5" fill="#FCE5B0" stroke="#BA8232" strokeWidth="1.2" />
      <circle cx="41" cy="33" r="10" fill="#FFF3D2" stroke="#BA8232" strokeWidth="1.2" />
      <circle cx="57" cy="33" r="10" fill="#FCE7B6" stroke="#BA8232" strokeWidth="1.2" />
      {/* Saffron strands */}
      <circle cx="41" cy="30" r="1.4" fill="#B52214" />
      <circle cx="57" cy="30" r="1.4" fill="#B52214" />
      <circle cx="50" cy="42" r="1.4" fill="#B52214" />
    </g>

    <defs>
      <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#B87718" />
        <stop offset="0.38" stopColor="#F0C665" />
        <stop offset="0.65" stopColor="#D19428" />
        <stop offset="1" stopColor="#9E6211" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Artisanal vintage parchment-and-crimson route map illustration for Kankurgachi, Kolkata.
 */
export const VenueMapIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 540 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustrated route map to Kankurgachi Abhijan Club in Phoolbagan, Kankurgachi, Kolkata"
    className={`w-full h-auto ${className}`}
  >
    {/* Warm parchment map base */}
    <rect width="540" height="360" rx="8" fill="#F8E9D0" />
    <rect x="10" y="10" width="520" height="340" rx="4" stroke="#8B1313" strokeWidth="1.2" strokeOpacity="0.45" />
    <rect
      x="16"
      y="16"
      width="508"
      height="328"
      rx="2"
      stroke="#8B1313"
      strokeWidth="1.5"
      strokeDasharray="2 5"
      strokeOpacity="0.4"
    />

    {/* Hooghly River ribbon on the right */}
    <path
      d="M402 18C388 86 426 142 406 218C392 270 366 306 378 342H468C456 300 478 262 492 206C506 146 472 86 488 18H402Z"
      fill="#DCE5DE"
      stroke="#7C948A"
      strokeWidth="1.2"
    />
    <path
      d="M432 48C422 98 452 146 436 206C424 252 406 284 414 320"
      stroke="#9EB3A9"
      strokeWidth="1.2"
      strokeDasharray="6 6"
    />

    {/* Howrah Main Railway Line (left) */}
    <path d="M118 18L138 342" stroke="#6E4E42" strokeWidth="3" strokeDasharray="10 6" opacity="0.65" />
    <path d="M118 18L138 342" stroke="#6E4E42" strokeWidth="1" opacity="0.8" />

    {/* Grand Trunk (G.T.) Road */}
    <path
      d="M286 18C276 92 296 154 274 230C262 270 250 308 242 342"
      stroke="#C48A26"
      strokeWidth="7"
      strokeOpacity="0.32"
    />
    <path
      d="M286 18C276 92 296 154 274 230C262 270 250 308 242 342"
      stroke="#B37517"
      strokeWidth="2"
    />

    {/* Connecting cross-roads from Station & Bally Bridge */}
    <path d="M130 162C184 162 224 164 282 158" stroke="#8B1313" strokeWidth="2.2" strokeDasharray="4 4" />
    <path d="M254 294C314 294 378 286 486 280" stroke="#9B6622" strokeWidth="5" strokeOpacity="0.35" />
    <path d="M254 294C314 294 378 286 486 280" stroke="#8B5A1E" strokeWidth="1.6" />

    {/* Kankurgachi Old Post Office marker */}
    <circle cx="128" cy="162" r="7" fill="#FBF1DF" stroke="#6E4E42" strokeWidth="2.2" />
    <circle cx="128" cy="162" r="2.8" fill="#6E4E42" />
    <text x="42" y="144" fill="#3A1711" fontSize="12" fontWeight="600">
      Kankurgachi PO
    </text>
    <text x="42" y="184" fill="#6C3F32" fontSize="10.5">
      Mukulbithi School
    </text>

    {/* Phoolbagan approach */}
    <rect x="364" y="271" width="128" height="16" rx="3" fill="#FBF1DF" stroke="#8B5A1E" strokeWidth="1" />
    <text x="428" y="283" textAnchor="middle" fill="#3A1711" fontSize="10.5" fontWeight="600">
      Phoolbagan / Maniktala
    </text>

    {/* River label */}
    <text
      x="448"
      y="124"
      fill="#4D665C"
      fontSize="11"
      fontWeight="600"
      transform="rotate(-82 448 124)"
    >
      Kolkata - 700 054
    </text>

    {/* Road label */}
    <text x="294" y="64" fill="#8C5911" fontSize="11" fontWeight="600">
      Ramkrishna Sarani
    </text>

    {/* Highlighted Venue Pin — Kankurgachi Abhijan Club */}
    <g transform="translate(284, 154)">
      <circle cx="0" cy="0" r="22" fill="#8B1313" fillOpacity="0.12" />
      <circle cx="0" cy="0" r="13" fill="#8B1313" fillOpacity="0.2" />
      <path
        d="M0 -28C-10 -28 -17 -20.5 -17 -11C-17 1 0 14 0 14C0 14 17 1 17 -11C17 -20.5 10 -28 0 -28Z"
        fill="#8B1313"
        stroke="#FBF1DF"
        strokeWidth="2"
      />
      <circle cx="0" cy="-12" r="5" fill="#FBF1DF" />
    </g>

    {/* Venue callout card inside map */}
    <rect
      x="184"
      y="74"
      width="202"
      height="46"
      rx="5"
      fill="#FBF1DF"
      stroke="#8B1313"
      strokeWidth="1.2"
    />
    <text x="285" y="94" textAnchor="middle" fill="#8B1313" fontSize="12.5" fontWeight="700">
      Kankurgachi Abhijan Club
    </text>
    <text x="285" y="111" textAnchor="middle" fill="#6C3F32" fontSize="10.5">
      Phoolbagan, Kolkata - 54
    </text>

    {/* Compass Rose (bottom left) */}
    <g transform="translate(56, 304)">
      <circle cx="0" cy="0" r="18" stroke="#8B1313" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M0 -14L3.5 -3.5L14 0L3.5 3.5L0 14L-3.5 3.5L-14 0L-3.5 -3.5Z" fill="#8B1313" fillOpacity="0.72" />
      <text x="0" y="-21" textAnchor="middle" fill="#8B1313" fontSize="9.5" fontWeight="700">
        N
      </text>
    </g>
  </svg>
);
