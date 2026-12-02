"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check } from "lucide-react";
import { PROCEDURES, getWhatsAppUrl } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function ProceduresSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const flagships = PROCEDURES.filter((p) => p.isFlagship);
  const complementary = PROCEDURES.filter((p) => !p.isFlagship);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".proc-header", {
          scrollTrigger: {
            trigger: ".proc-header",
            start: "top 86%",
            once: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".proc-card", {
          scrollTrigger: {
            trigger: ".proc-grid",
            start: "top 84%",
            once: true,
          },
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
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
      id="tratamentos"
      ref={sectionRef}
      className="relative bg-[#F8F7F4] text-[#0F1E2E] py-20 lg:py-28 border-b border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Editorial */}
        <div className="proc-header grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
              Tratamentos &amp; Especialidades
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
              Lentes em porcelana e implantodontia como pilares centrais do seu
              sorriso.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4A5A6A] leading-relaxed">
              Do planejamento estético em porcelana ultrafina à reabilitação fixa
              sobre implantes, cada tratamento é conduzido com rigor técnico,
              conforto e estética fiel ao dente natural.
            </p>
          </div>
        </div>

        {/* Carros-Chefe (Destaque Principal) */}
        <div className="proc-grid space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {flagships.map((proc) => (
              <article
                key={proc.id}
                className="proc-card lg:col-span-6 group flex flex-col justify-between rounded-xl border border-[#B48A4E]/35 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE5]">
                    <Image
                      src={proc.image}
                      alt={proc.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#0D1B2A]/95 backdrop-blur-sm border border-white/15 font-serif text-sm font-semibold tracking-wider text-[#D1AE79] tabular-nums">
                        {proc.index}
                      </span>
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#B48A4E] text-[#0D1B2A] text-[10px] font-bold tracking-[0.16em] uppercase">
                        {proc.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#7D5A28]">
                      {proc.eyebrow}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D1B2A]">
                      {proc.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#4A5A6A] leading-relaxed">
                      {proc.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-900/10 pt-4">
                      {proc.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1E2E]"
                        >
                          <Check
                            className="w-4 h-4 text-[#7D5A28] shrink-0 mt-0.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 pt-2">
                  <a
                    href={getWhatsAppUrl(proc.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-3 px-5 py-4 rounded-xl bg-[#0D1B2A] hover:bg-[#1C3550] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors min-h-[48px]"
                  >
                    <span>Agendar Avaliação — {proc.title}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#D1AE79] shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Serviços Complementares */}
          <div className="pt-2">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-4">
              Serviços Complementares
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {complementary.map((proc) => (
                <article
                  key={proc.id}
                  className="proc-card lg:col-span-6 group rounded-xl border border-slate-900/10 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-5 overflow-hidden bg-[#EFECE5] min-h-[200px]">
                    <Image
                      src={proc.image}
                      alt={proc.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 22vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-lg bg-[#0D1B2A]/90 border border-white/15">
                      <span className="font-serif text-xs font-semibold text-[#D1AE79] tabular-nums">
                        {proc.index}
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#7D5A28]">
                        {proc.eyebrow}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#0D1B2A]">
                        {proc.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A5A6A] leading-relaxed">
                        {proc.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-900/10">
                      <a
                        href={getWhatsAppUrl(proc.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between w-full gap-2 px-4 py-3 rounded-xl border border-slate-900/15 bg-[#F8F7F4] hover:bg-[#0D1B2A] text-[#0D1B2A] hover:text-white text-xs font-semibold tracking-[0.13em] uppercase transition-colors min-h-[44px]"
                      >
                        <span>Agendar {proc.title}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
