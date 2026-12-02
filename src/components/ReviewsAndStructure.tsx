"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Accessibility,
  ArrowUpRight,
  Car,
  Clock,
  CreditCard,
  Quote,
  Star,
} from "lucide-react";
import {
  CLINIC_INFO,
  FACILITY_PILLARS,
  GOOGLE_REVIEWS,
} from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const ICON_MAP = {
  car: Car,
  accessibility: Accessibility,
  clock: Clock,
  creditCard: CreditCard,
} as const;

function GoogleBrandMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.28a12 12 0 0 0 0 10.78l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.09c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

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
          stagger: 0.1,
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
        {/* Cabeçalho da Seção com Selo Oficial Nota 5.0 no Google */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
              Prova Social &amp; Infraestrutura Clínica
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
              Avaliações reais de pacientes atendidos em Tubarão – SC.
            </h2>
          </div>

          <div className="shrink-0 inline-flex items-center gap-4 rounded-xl bg-[#0D1B2A] text-white px-5 py-4 border border-slate-900/10">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white">
              <GoogleBrandMark className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-semibold text-white tabular-nums leading-none">
                  Nota {CLINIC_INFO.googleRating}
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label="Nota 5.0 de 5 estrelas no Google"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#C8A46B] text-[#C8A46B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <p className="text-[11px] tracking-[0.08em] uppercase text-white/75 mt-1">
                Avaliações verificadas no Google • Tubarão - SC
              </p>
            </div>
          </div>
        </div>

        {/* 3 Cards das Avaliações Reais do Google */}
        <div className="review-grid grid grid-cols-1 lg:grid-cols-3 gap-6 mb-9">
          {GOOGLE_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="review-block rounded-xl bg-[#F8F7F4] border border-slate-900/10 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} de 5 estrelas`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#C8A46B] text-[#C8A46B]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <GoogleBrandMark className="w-4 h-4 shrink-0" />
                </div>

                <Quote
                  className="w-6 h-6 text-[#C8A46B] mb-3"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <blockquote className="text-sm sm:text-[15px] text-[#0F1E2E] leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 pt-5 border-t border-slate-900/10 flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0D1B2A] leading-tight">
                    {review.author}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#7D5A28]">
                    <GoogleBrandMark className="w-3.5 h-3.5" />
                    <span>{review.badge}</span>
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Botão Real para o Perfil no Google */}
        <div className="flex justify-center mb-14">
          <a
            href={CLINIC_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border-2 border-[#C8A46B] bg-[#0D1B2A] hover:bg-[#13263A] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px] shadow-sm"
          >
            <GoogleBrandMark className="w-4 h-4 shrink-0" />
            <span>Ver todas as avaliações no Google</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#C8A46B] shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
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
