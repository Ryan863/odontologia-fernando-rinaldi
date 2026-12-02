"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { CLINIC_INFO, UNITS, getWhatsAppUrl } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function UnitsAndContact() {
  const sectionRef = useRef<HTMLElement>(null);
  const tubaraoUnit = UNITS[0];
  const imbitubaUnit = UNITS[1];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".unit-card", {
          scrollTrigger: {
            trigger: ".units-grid",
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
      id="unidades"
      ref={sectionRef}
      className="relative bg-[#F8F7F4] text-[#0F1E2E] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7D5A28] mb-3">
            Unidades &amp; Agendamento
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#0D1B2A] text-balance">
            Atendimento presencial em Tubarão e Imbituba, com hora marcada.
          </h2>
        </div>

        {/* Split Comparison */}
        <div className="units-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Unidade Tubarão (Principal) */}
          <article className="unit-card lg:col-span-7 rounded-xl border border-slate-900/10 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#0D1B2A] text-[#D1AE79] text-[11px] font-semibold tracking-[0.16em] uppercase">
                  {tubaraoUnit.badge}
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7D5A28]">
                  {tubaraoUnit.city}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
                {tubaraoUnit.title}
              </h3>

              <div className="mt-5 space-y-3.5 text-sm text-[#0F1E2E]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#7D5A28] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium leading-relaxed">
                      {tubaraoUnit.address}
                    </p>
                    {tubaraoUnit.reference && (
                      <p className="text-xs text-[#4A5A6A] mt-0.5">
                        {tubaraoUnit.reference}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#7D5A28] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="tabular-nums">
                    <p className="font-medium">{tubaraoUnit.hours}</p>
                    <p className="text-xs text-[#4A5A6A] mt-0.5">
                      {tubaraoUnit.hoursDetail}
                    </p>
                  </div>
                </div>
              </div>

              {/* Ações Tubarão */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl(tubaraoUnit.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0D1B2A] hover:bg-[#1C3550] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[44px]"
                >
                  <span>Agendar em Tubarão</span>
                  <ArrowRight className="w-4 h-4 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href={tubaraoUnit.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-900/15 bg-[#F8F7F4] hover:bg-[#EFECE5] text-[#0D1B2A] text-xs font-semibold tracking-[0.12em] uppercase transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-[#7D5A28]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Abrir Rota GPS</span>
                </a>
              </div>
            </div>

            {/* Iframe Google Maps Interativo */}
            {tubaraoUnit.embedUrl && (
              <div className="mt-7 rounded-xl overflow-hidden border border-slate-900/10 bg-[#EFECE5] h-[280px] sm:h-[310px]">
                <iframe
                  title="Mapa da Odontologia Fernando Rinaldi em Tubarão - SC"
                  src={tubaraoUnit.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            )}
          </article>

          {/* Unidade Imbituba + Contato Direto */}
          <aside
            id="contato"
            className="unit-card lg:col-span-5 rounded-xl border border-white/10 bg-[#0D1B2A] text-white p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#B48A4E]/15 border border-[#B48A4E]/35 text-[#D1AE79] text-[11px] font-semibold tracking-[0.16em] uppercase">
                  {imbitubaUnit.badge}
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D1AE79]">
                  {imbitubaUnit.city}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                {imbitubaUnit.title}
              </h3>

              <div className="mt-5 space-y-3.5 text-sm text-white/85">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#D1AE79] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium leading-relaxed">
                      {imbitubaUnit.address}
                    </p>
                    {imbitubaUnit.reference && (
                      <p className="text-xs text-white/65 mt-0.5">
                        {imbitubaUnit.reference}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#D1AE79] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">{imbitubaUnit.hours}</p>
                    <p className="text-xs text-white/65 mt-0.5">
                      {imbitubaUnit.hoursDetail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={getWhatsAppUrl(imbitubaUnit.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[44px]"
                >
                  <span>Agendar em Imbituba</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href={imbitubaUnit.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ver Localização</span>
                </a>
              </div>
            </div>

            {/* Bloco de Contato Direto e Pagamentos */}
            <div className="mt-10 pt-7 border-t border-white/10 space-y-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D1AE79] mb-2">
                  Central de Agendamento
                </p>
                <a
                  href={CLINIC_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-xl sm:text-2xl font-serif font-semibold text-white hover:text-[#D1AE79] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-5 h-5 text-[#B48A4E]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneIntl}</span>
                </a>
                <div className="mt-2">
                  <a
                    href={`tel:+${CLINIC_INFO.whatsappNumber}`}
                    className="inline-flex items-center gap-2 text-xs text-white/70 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Ligar para {CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#13263A] p-4 flex items-start gap-3">
                <CreditCard
                  className="w-5 h-5 text-[#D1AE79] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-white">
                    Formas de Pagamento
                  </p>
                  <p className="text-xs text-white/75 mt-1 leading-relaxed">
                    Cartão de crédito, cartão de débito, pagamento por
                    aproximação (NFC) e PIX.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
