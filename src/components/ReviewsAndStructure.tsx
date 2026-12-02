"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Accessibility,
  Car,
  Clock,
  CreditCard,
  Quote,
  Star,
} from "lucide-react";
import { CLINIC_INFO, FACILITY_PILLARS } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const ICON_MAP = {
  car: Car,
  accessibility: Accessibility,
  clock: Clock,
  creditCard: CreditCard,
} as const;

export default function ReviewsAndStructure() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".review-block", {
          scrollTrigger: {
            trigger: ".review-grid",
            start: "top 86%",
            once: true,
          },
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".facility-card", {
          scrollTrigger: {
            trigger: ".facility-grid",
            start: "top 86%",
            once: true,
          },
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="avaliacoes"
      ref={sectionRef}
      className="relative bg-white text-[#0F1E2E] py-20 lg:py-28 border-b border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
            Confiança &amp; Infraestrutura Clínica
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
            Reconhecimento real dos pacientes e conforto em cada detalhe.
          </h2>
        </div>

        {/* Prova Social + Nota 5.0 */}
        <div className="review-grid grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Card Nota 5.0 Monumental */}
          <div className="review-block lg:col-span-4 rounded-xl bg-[#0D1B2A] text-white p-8 flex flex-col justify-between border border-slate-900/10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D1AE79]">
                Avaliação no Google
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-6xl sm:text-7xl font-semibold tracking-tight text-white tabular-nums">
                  {CLINIC_INFO.googleRating}
                </span>
                <span className="text-sm text-white/65 font-medium">/ 5.0</span>
              </div>
              <div
                className="mt-3 flex items-center gap-1.5"
                aria-label="Nota 5.0 de 5 estrelas no Google"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#B48A4E] text-[#B48A4E]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <p className="mt-8 pt-5 border-t border-white/10 text-xs text-white/75 leading-relaxed">
              Pontualidade, higiene rigorosa e acesso facilitado na região
              central de Tubarão.
            </p>
          </div>

          {/* Depoimento Público Real */}
          <figure className="review-block lg:col-span-8 rounded-xl bg-[#F8F7F4] border border-slate-900/10 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <Quote
                className="w-8 h-8 text-[#B48A4E] mb-5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <blockquote className="font-serif text-2xl sm:text-3xl font-medium leading-snug text-[#0D1B2A]">
                &ldquo;{CLINIC_INFO.realReview}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-8 pt-5 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7D5A28]">
                {CLINIC_INFO.realReviewAuthor}
              </span>
              <span className="text-xs text-[#4A5A6A] tabular-nums">
                {CLINIC_INFO.name} • {CLINIC_INFO.cro}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* 4 Selos de Comodidade e Acessibilidade */}
        <div className="facility-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACILITY_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <div
                key={pillar.id}
                className="facility-card rounded-xl border border-slate-900/10 bg-[#F8F7F4] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0D1B2A] text-[#D1AE79] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0D1B2A] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5A6A] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
