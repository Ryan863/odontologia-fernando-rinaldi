"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { CLINIC_INFO, PORTFOLIO_CASES, PortfolioCase } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type FilterOption = "all" | "lentes" | "implantes";

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "Todos os Casos" },
  { id: "lentes", label: "Lentes em Porcelana" },
  { id: "implantes", label: "Implantodontia" },
];

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleCases =
    activeFilter === "all"
      ? PORTFOLIO_CASES
      : PORTFOLIO_CASES.filter((item) => item.category === activeFilter);

  const selectedCase: PortfolioCase | null =
    selectedIndex !== null ? visibleCases[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCases.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCases.length) % visibleCases.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedIndex, visibleCases.length]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".portfolio-header", {
          scrollTrigger: {
            trigger: ".portfolio-header",
            start: "top 86%",
            once: true,
          },
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".portfolio-card", {
          scrollTrigger: {
            trigger: ".portfolio-grid",
            start: "top 85%",
            once: true,
          },
          y: 24,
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
      id="portfolio"
      ref={sectionRef}
      className="relative bg-white text-[#0F1E2E] py-20 lg:py-28 border-b border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filtros */}
        <div className="portfolio-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
              Casos Reais Documentados
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
              Resultados &amp; Portfólio Clínico
            </h2>
            <p className="mt-4 text-base text-[#4A5A6A] leading-relaxed">
              Casos selecionados de lentes em porcelana e implantodontia
              conduzidos pelo {CLINIC_INFO.doctor} ({CLINIC_INFO.cro}). Clique
              em qualquer registro para ampliar.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar casos por especialidade"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedIndex(null);
                    setActiveFilter(filter.id);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-[0.12em] uppercase transition-colors min-h-[44px] border ${
                    isActive
                      ? "bg-[#0D1B2A] text-[#D1AE79] border-[#0D1B2A]"
                      : "bg-[#F8F7F4] text-[#0D1B2A] border-slate-900/15 hover:border-[#7D5A28]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Galeria Responsiva */}
        <div
          className={`portfolio-grid grid grid-cols-1 md:grid-cols-2 gap-6 ${
            activeFilter === "all"
              ? "lg:grid-cols-6"
              : visibleCases.length === 2
              ? "lg:grid-cols-2"
              : "lg:grid-cols-3"
          }`}
        >
          {visibleCases.map((item, idx) => {
            const colSpanClass =
              activeFilter === "all"
                ? idx < 2
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
                : "";

            return (
              <article
                key={item.id}
                className={`portfolio-card ${colSpanClass} group rounded-xl border border-slate-900/10 bg-[#F8F7F4] overflow-hidden flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Ampliar caso clínico: ${item.title}`}
                  className="relative aspect-square w-full overflow-hidden bg-[#0D1B2A] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B48A4E]"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes={
                      activeFilter === "all" && idx < 2
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 1024px) 100vw, 33vw"
                    }
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 right-3.5 w-10 h-10 rounded-xl bg-[#0D1B2A]/85 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:border-[#B48A4E] transition-all">
                    <Maximize2 className="w-4 h-4 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#7D5A28]">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#0D1B2A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A5A6A] leading-relaxed">
                      {item.clinicalFocus}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Nota Ética + CTA de Conversão */}
        <div className="mt-10 rounded-xl border border-slate-900/10 bg-[#0D1B2A] text-white p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D1AE79]">
              Avaliação Clínica Individualizada • {CLINIC_INFO.cro}
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-white">
              Quer avaliar o seu caso com o Dr. Fernando?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed">
              Registros clínicos ilustrativos de atendimentos reais. Cada
              indicação depende de exame clínico e planejamento individualizado.
            </p>
          </div>

          <a
            href={CLINIC_INFO.whatsappPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px]"
          >
            <span>Agendar Avaliação pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Modal / Lightbox */}
      {selectedCase && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${selectedCase.title}`}
          className="fixed inset-0 z-50 bg-[#08121D]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-xl border border-white/15 bg-[#0D1B2A] text-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="min-w-0 pr-4">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D1AE79]">
                  {selectedCase.categoryLabel}
                </p>
                <p className="font-serif text-lg sm:text-xl font-semibold text-white truncate">
                  {selectedCase.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/5 hover:border-[#B48A4E] text-white shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full h-[55vh] sm:h-[62vh] bg-[#08121D]">
              <Image
                src={selectedCase.image}
                alt={selectedCase.imageAlt}
                fill
                sizes="90vw"
                className="object-contain p-2 sm:p-4"
              />

              {visibleCases.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleCases.length) %
                          visibleCases.length
                      )
                    }
                    aria-label="Caso anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D1B2A]/85 border border-white/20 hover:border-[#B48A4E] text-white flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleCases.length)
                    }
                    aria-label="Próximo caso"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D1B2A]/85 border border-white/20 hover:border-[#B48A4E] text-white flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {selectedCase.clinicalFocus}
              </p>
              <a
                href={CLINIC_INFO.whatsappPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.14em] uppercase transition-colors min-h-[44px]"
              >
                <span>Avaliar Meu Caso</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
