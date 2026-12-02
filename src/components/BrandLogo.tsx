"use client";

import { useId } from "react";

interface BrandLogoProps {
  variant?: "navbar" | "footer" | "drawer";
  showSubtitle?: boolean;
}

export default function BrandLogo({
  variant = "navbar",
  showSubtitle = false,
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const goldGradId = `fr-gold-${uid}`;
  const bgGradId = `fr-bg-${uid}`;

  const markSize =
    variant === "footer"
      ? "w-12 h-12"
      : variant === "drawer"
      ? "w-11 h-11"
      : "w-10 h-10 sm:w-11 sm:h-11";

  return (
    <span className="inline-flex items-center gap-3.5 group select-none">
      {/* Emblema Arquitetônico SVG */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0 transition-transform duration-300 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={goldGradId}
            x1="8"
            y1="6"
            x2="40"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#EAD3A8" />
            <stop offset="50%" stopColor="#B48A4E" />
            <stop offset="100%" stopColor="#9A723A" />
          </linearGradient>
          <linearGradient
            id={bgGradId}
            x1="0"
            y1="0"
            x2="48"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#162C42" />
            <stop offset="100%" stopColor="#09131F" />
          </linearGradient>
        </defs>

        {/* Base & Moldura Arquitetônica */}
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="11.5"
          fill={`url(#${bgGradId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.25"
        />
        <rect
          x="4.5"
          y="4.5"
          width="39"
          height="39"
          rx="8.5"
          stroke={`url(#${goldGradId})`}
          strokeOpacity="0.28"
          strokeWidth="0.75"
        />

        {/* Ponto de Precisão Superior */}
        <path
          d="M24 8.5L25.3 10.2L24 11.9L22.7 10.2L24 8.5Z"
          fill={`url(#${goldGradId})`}
        />

        {/* Monograma F */}
        <path
          d="M14.5 30.5V15.5H22.2M14.5 22.8H20.6"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Monograma R */}
        <path
          d="M25.2 30.5V15.5H30.2C32.4 15.5 34 16.95 34 19.15C34 21.35 32.4 22.8 30.2 22.8H25.2M29.4 22.8L34.2 30.5"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Arco de Harmonia / Sorriso Minimalista */}
        <path
          d="M13 35.2C16.3 37.8 20.1 39 24 39C27.9 39 31.7 37.8 35 35.2"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>

      {/* Tipografia Editorial da Marca */}
      <span className="flex flex-col leading-none">
        <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D1AE79]">
          Odontologia
        </span>
        <span
          className={`font-serif font-semibold tracking-[0.04em] text-white mt-1 ${
            variant === "footer"
              ? "text-xl sm:text-2xl"
              : "text-base sm:text-[19px]"
          }`}
        >
          Fernando Rinaldi
        </span>
        {showSubtitle && (
          <span className="text-[10px] tracking-[0.14em] uppercase text-white/55 mt-1.5">
            Implantodontia &amp; Ortodontia
          </span>
        )}
      </span>
    </span>
  );
}
