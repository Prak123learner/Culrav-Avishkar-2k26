import React, { useState, memo } from "react";
import { ExternalLink } from "lucide-react";

const CardSponsor = memo(
  ({
    name,
    tierName,
    logo,
    website,
    logoBg = "dark",
    featured = false,
    eager = false,
  }) => {
    const [hasError, setHasError] = useState(false);
    const hasValidLogo = !hasError && Boolean(logo);

    return (
      <div
        className={`group relative flex flex-col overflow-hidden rounded-md bg-gradient-to-b from-[#2a170a] via-[#1a0e05] to-[#120803] transition-all duration-400 ease-out hover:z-20 hover:-translate-y-1.5 select-none ${
          featured
            ? "border-2 border-[#d4a259]/80 shadow-[0_12px_32px_rgba(44,29,12,0.22)] hover:border-[#f3cf8a] hover:shadow-[0_16px_38px_rgba(184,140,75,0.28)]"
            : "border-2 border-[#b88c4b]/50 shadow-[0_5px_12px_rgba(44,29,12,0.1)] hover:border-[#f3cf8a] hover:shadow-[0_10px_20px_rgba(184,140,75,0.18)]"
        }`}
      >
        {/* Classical Double Inset Fillet Border */}
        <div
          className={`pointer-events-none absolute inset-1.5 z-20 rounded-xs border transition-colors duration-300 ${
            featured
              ? "border-[#f3cf8a]/40 group-hover:border-[#f3cf8a]/75"
              : "border-[#f3cf8a]/25 group-hover:border-[#f3cf8a]/60"
          }`}
        />

        {/* Top Roman Corner Ornaments */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 text-[9px] text-[#f3cf8a]/65 transition-colors group-hover:text-[#f3cf8a]">
          ✦
        </div>
        <div className="pointer-events-none absolute top-2.5 right-2.5 z-20 text-[9px] text-[#f3cf8a]/65 transition-colors group-hover:text-[#f3cf8a]">
          ✦
        </div>

        {/* Sponsor Brand Showcase Plinth */}
        <div
          className={`relative w-full overflow-hidden flex items-center justify-center ${
            featured ? "aspect-[16/9] p-7 sm:p-10" : "aspect-[16/10] p-5 sm:p-6"
          }`}
        >
          {hasValidLogo ? (
            <div
              className={`relative z-10 flex h-full w-full items-center justify-center rounded-sm p-4 sm:p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                logoBg === "light"
                  ? "bg-gradient-to-b from-[#fbf2df] to-[#f2e2c4] border border-[#b88c4b]/40 shadow-[inset_0_1px_8px_rgba(44,29,12,0.12)]"
                  : "bg-[#221207]/85 border border-[#b88c4b]/25"
              }`}
            >
              <img
                src={logo}
                alt={name}
                onError={() => setHasError(true)}
                className="max-h-full max-w-full object-contain transition-all duration-500"
                loading={eager ? "eager" : "lazy"}
                fetchPriority={eager ? "high" : "auto"}
              />
            </div>
          ) : (
            /* Classical Olympian Crest Fallback */
            <div className="flex h-full w-full flex-col items-center justify-center rounded-sm bg-[#251509]/80 px-4 py-5 text-[#d4a259]/70">
              <svg
                viewBox="0 0 120 90"
                className={featured ? "h-20 w-24" : "h-14 w-18"}
                fill="currentColor"
                aria-hidden="true"
              >
                {/* Shield / Medallion Crest */}
                <path
                  d="M60 12 L86 22 V46 C86 64 74 75 60 81 C46 75 34 64 34 46 V22 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  opacity="0.75"
                />
                <path
                  d="M60 20 L79 27.5 V45.5 C79 59 69.5 68 60 73 C50.5 68 41 59 41 45.5 V27.5 Z"
                  opacity="0.18"
                />
                {/* Center Star */}
                <path d="M60 33 L63.5 43.5 L74 47 L63.5 50.5 L60 61 L56.5 50.5 L46 47 L56.5 43.5 Z" />
                {/* Flanking Laurel Sprigs */}
                <path
                  d="M26 68 C16 54 16 34 28 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity="0.55"
                />
                <path
                  d="M94 68 C104 54 104 34 92 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity="0.55"
                />
              </svg>
              <span className="font-cinzel mt-2 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#d4b48d]/70 text-center">
                {tierName || "Patron"}
              </span>
            </div>
          )}

          {/* Top Soft Vignette */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#140b04]/60 via-transparent to-transparent z-10" />
        </div>

        {/* Bottom Inscription Plinth */}
        <div className="relative z-20 border-t border-[#b88c4b]/25 bg-[#140b04]/90 px-3 py-3 sm:px-4 sm:py-3.5 flex flex-col items-center text-center">
          {featured && tierName && (
            <span className="mb-1 font-cinzel text-[10px] font-bold uppercase tracking-[0.26em] text-[#d4a259]">
              ✦ {tierName} ✦
            </span>
          )}
          <h3
            title={name}
            className={`font-cinzel font-bold tracking-wide leading-snug text-[#f7eedc] transition-colors group-hover:text-[#f3cf8a] drop-shadow-md line-clamp-2 max-w-full px-1 ${
              featured
                ? "text-sm sm:text-base lg:text-lg"
                : "text-xs sm:text-[13px] lg:text-sm"
            }`}
          >
            {name}
          </h3>

          {website && (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 font-general text-[10px] font-bold tracking-wider uppercase text-[#f7eedc]/80 transition-colors hover:text-[#f3cf8a]"
              aria-label={`Visit ${name} website`}
            >
              <span>Visit Partner</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          )}

          {/* Underline Flourish on Hover */}
          <div className="mt-1.5 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="h-px w-5 bg-[#b88c4b]/70" />
            <span className="text-[7px] text-[#f3cf8a]">✦</span>
            <div className="h-px w-5 bg-[#b88c4b]/70" />
          </div>
        </div>
      </div>
    );
  }
);

CardSponsor.displayName = "CardSponsor";

export default CardSponsor;
