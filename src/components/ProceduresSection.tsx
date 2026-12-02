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
          y: 28,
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
      id="procedimentos"
      ref={sectionRef}
      className="relative bg-[#F8F7F4] text-[#0F1E2E] py-20 lg:py-28 border-b border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Editorial */}
        <div className="proc-header grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
              Especialidades &amp; Procedimentos
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
              Cinco pilares clínicos dedicados à função mastigatória e à
              estética natural.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4A5A6A] leading-relaxed">
              Cada plano de tratamento nasce de um diagnóstico cuidadoso,
              respeitando a anatomia facial, o conforto mastigatório e a
              previsibilidade biológica em longo prazo.
            </p>
          </div>
        </div>

        {/* Grid Assimétrico Numerado (01-05) */}
        <div className="proc-grid grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROCEDURES.map((proc, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                ? "lg:col-span-5"
                : "lg:col-span-4";

            return (
              <article
                key={proc.id}
                className={`proc-card ${spanClass} group flex flex-col justify-between rounded-xl border border-slate-900/10 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300`}
              >
                <div>
                  {/* Imagem Clínica */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE5]">
                    <Image
                      src={proc.image}
                      alt={proc.imageAlt}
                      fill
                      sizes={
                        idx === 0
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : idx === 1
                          ? "(max-width: 1024px) 100vw, 42vw"
                          : "(max-width: 1024px) 100vw, 33vw"
                      }
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#0D1B2A]/90 backdrop-blur-sm border border-white/15">
                      <span className="font-serif text-sm font-semibold tracking-wider text-[#D1AE79] tabular-nums">
                        {proc.index}
                      </span>
                    </div>
                  </div>

                  {/* Corpo do Card */}
                  <div className="p-6 sm:p-7">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#7D5A28]">
                      {proc.eyebrow}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D1B2A]">
                      {proc.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#4A5A6A] leading-relaxed">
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

                {/* Rodapé do Card com CTA WhatsApp */}
                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <a
                    href={getWhatsAppUrl(proc.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-xl border border-slate-900/15 bg-[#F8F7F4] hover:bg-[#0D1B2A] text-[#0D1B2A] hover:text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors min-h-[44px]"
                  >
                    <span>Agendar {proc.title}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
