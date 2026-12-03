"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const HERO_METRICS = [
  {
    icon: ShieldCheck,
    label: "CRO-SC 7778 • Tubarão – SC",
    detail: "Lentes em Porcelana & Implantodontia",
  },
  {
    icon: Star,
    label: "Nota 5.0 ★ no Google",
    detail: "Avaliação máxima dos pacientes",
  },
  {
    icon: Clock,
    label: "Atendimento até às 20h00",
    detail: "Segunda a sexta com hora marcada",
  },
  {
    icon: MapPin,
    label: "Localização Privilegiada",
    detail: "Av. José Acácio Moreira, 1743 • Em cima da Casa das Linhas",
  },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".hero-metric", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.35,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Apresentação Odontologia Fernando Rinaldi"
      className="relative bg-[#0D1B2A] text-white overflow-hidden"
    >
      {/* Background Photography */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Consultório odontológico contemporâneo da Odontologia Fernando Rinaldi em Tubarão - SC"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hidden md:block object-cover object-center"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Ambiente clínico da Odontologia Fernando Rinaldi em Tubarão"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="block md:hidden object-cover object-center"
        />
        {/* Architectural contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/95 via-[#0D1B2A]/82 to-[#0D1B2A]/35 hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/92 via-[#0D1B2A]/82 to-[#0D1B2A]/90 md:hidden" />
        <div className="absolute inset-0 bg-clinical-grain" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl">
          <p className="hero-stagger inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#D1AE79] mb-6">
            <span className="w-7 h-px bg-[#B48A4E]" aria-hidden="true" />
            <span>
              Lentes em Porcelana • Implantodontia • Tubarão - SC •{" "}
              {CLINIC_INFO.cro}
            </span>
          </p>

          <h1 className="hero-stagger font-serif text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.02] text-white text-balance">
            Lentes em porcelana e implantes com precisão clínica e naturalidade.
          </h1>

          <p className="hero-stagger mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
            Atendimento odontológico individualizado com hora marcada em Tubarão
            – SC — referência em lentes e facetas em porcelana, implantodontia,
            ortodontia e clínica geral.
          </p>

          <div className="hero-stagger mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href={CLINIC_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px]"
            >
              <span>Agendar Avaliação pelo WhatsApp</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px]"
            >
              <span>Ver Resultados Reais</span>
              <ArrowRight className="w-4 h-4 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Real Metrics Bar */}
        <div className="mt-14 lg:mt-18 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {HERO_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="hero-metric flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#08121D]/65 backdrop-blur-sm p-4"
              >
                <div className="p-2.5 rounded-lg bg-[#B48A4E]/15 text-[#D1AE79] shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white tabular-nums">
                    {metric.label}
                  </p>
                  <p className="text-xs text-white/70 mt-0.5 leading-snug">
                    {metric.detail}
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
