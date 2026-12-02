"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  AtSign,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function UnitsAndContact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".location-card", {
          scrollTrigger: {
            trigger: ".location-grid",
            start: "top 86%",
            once: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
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
      id="localizacao"
      ref={sectionRef}
      className="relative bg-[#F8F7F4] text-[#0F1E2E] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
            Localização &amp; Agendamento — Tubarão / SC
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
            Atendimento presencial no Bairro Dehon, em Tubarão, com hora
            marcada.
          </h2>
        </div>

        {/* Grid Exclusivo Tubarão */}
        <div className="location-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card Principal de Informações & Contato */}
          <article className="location-card lg:col-span-5 rounded-xl border border-slate-900/10 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#0D1B2A] text-[#D1AE79] text-[11px] font-semibold tracking-[0.16em] uppercase">
                  Consultório Tubarão
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7D5A28]">
                  {CLINIC_INFO.city}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
                {CLINIC_INFO.name}
              </h3>

              <div className="mt-6 space-y-4 text-sm text-[#0F1E2E]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#7D5A28] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium leading-relaxed">
                      {CLINIC_INFO.address}
                    </p>
                    <p className="text-xs text-[#4A5A6A] mt-0.5">
                      {CLINIC_INFO.addressReference}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#7D5A28] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="tabular-nums">
                    <p className="font-medium">{CLINIC_INFO.hoursTitle}</p>
                    <p className="text-xs text-[#4A5A6A] mt-0.5">
                      {CLINIC_INFO.hoursSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard
                    className="w-5 h-5 text-[#7D5A28] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">Pagamentos Facilitados</p>
                    <p className="text-xs text-[#4A5A6A] mt-0.5">
                      Cartão de crédito, débito, aproximação (NFC) e PIX.
                    </p>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={CLINIC_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0D1B2A] hover:bg-[#1C3550] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[44px]"
                >
                  <span>Agendar pelo WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-900/15 bg-[#F8F7F4] hover:bg-[#EFECE5] text-[#0D1B2A] text-xs font-semibold tracking-[0.12em] uppercase transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-[#7D5A28]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Abrir Rota GPS</span>
                </a>
              </div>
            </div>

            {/* Central de Contato & Instagram */}
            <div className="mt-8 pt-6 border-t border-slate-900/10 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={CLINIC_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-lg font-serif font-semibold text-[#0D1B2A] hover:text-[#7D5A28] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#7D5A28]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneIntl}</span>
                </a>

                <a
                  href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5A6A] hover:text-[#0D1B2A] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7D5A28]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ligar {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>

              <a
                href={CLINIC_INFO.instagramClinic}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#7D5A28] hover:underline"
              >
                <AtSign className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{CLINIC_INFO.instagramClinicHandle}</span>
              </a>
            </div>
          </article>

          {/* Mapa Interativo de Tubarão */}
          <div className="location-card lg:col-span-7 rounded-xl overflow-hidden border border-slate-900/10 bg-[#EFECE5] h-[340px] sm:h-[420px] lg:h-auto lg:min-h-[480px] shadow-sm">
            <iframe
              title="Mapa da Odontologia Fernando Rinaldi em Tubarão - SC"
              src={CLINIC_INFO.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
