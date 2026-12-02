"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  AtSign,
  Award,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function SpecialistSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".spec-media", {
          scrollTrigger: {
            trigger: ".spec-grid",
            start: "top 85%",
            once: true,
          },
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".spec-content", {
          scrollTrigger: {
            trigger: ".spec-grid",
            start: "top 85%",
            once: true,
          },
          y: 26,
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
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
      id="especialista"
      ref={sectionRef}
      className="relative bg-[#0D1B2A] text-white py-20 lg:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-clinical-grain pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="spec-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Coluna Fotográfica */}
          <div className="spec-media lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#13263A]">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/planejamento-clinico.jpg"
                  alt="Planejamento digital odontológico em Implantodontia e Ortodontia na Odontologia Fernando Rinaldi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08121D]/90 via-transparent to-transparent" />
              </div>

              {/* Placa Arquitetônica de Identificação */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-[#08121D]/90 backdrop-blur-md p-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D1AE79] tabular-nums">
                  Responsável Técnico • {CLINIC_INFO.cro}
                </p>
                <p className="font-serif text-xl font-semibold text-white mt-1">
                  {CLINIC_INFO.doctor}
                </p>
                <p className="text-xs text-white/75 mt-0.5">
                  Atuação dedicada em {CLINIC_INFO.specialties}
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Editorial */}
          <div className="spec-content lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D1AE79] mb-3">
              O Especialista &amp; Padrão de Atendimento
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-white text-balance">
              Experiência clínica em Implantodontia e Ortodontia guiada pelo
              rigor em biossegurança.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed">
              À frente da Odontologia Fernando Rinaldi, o{" "}
              <strong className="font-semibold text-white">
                {CLINIC_INFO.doctor} ({CLINIC_INFO.cro})
              </strong>{" "}
              conduz cada reabilitação oral e planejamento ortodôntico com
              atenção criteriosa ao diagnóstico, à funcionalidade mastigatória e
              à naturalidade estética.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#13263A]/80 p-5">
                <div className="flex items-center gap-2.5 text-[#D1AE79] mb-2">
                  <ShieldCheck className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-white">
                    Biossegurança &amp; Higiene
                  </h3>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">
                  Protocolos rigorosos de esterilização, organização clínica e
                  controle de ambiente reconhecidos pelos próprios pacientes.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#13263A]/80 p-5">
                <div className="flex items-center gap-2.5 text-[#D1AE79] mb-2">
                  <Award className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-white">
                    Atendimento sem Pressa
                  </h3>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">
                  Consultas exclusivamente com hora marcada em Tubarão e
                  Imbituba, explicando cada etapa técnica com clareza e ética.
                </p>
              </div>
            </div>

            {/* Links de Autoridade (Doctoralia & Instagram) */}
            <div className="mt-8 pt-7 border-t border-white/10 flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.doctoralia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:border-[#B48A4E] text-xs font-medium text-white transition-colors min-h-[44px]"
              >
                <span>Perfil no Doctoralia</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href={CLINIC_INFO.instagramClinic}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:border-[#B48A4E] text-xs font-medium text-white transition-colors min-h-[44px]"
              >
                <AtSign className="w-3.5 h-3.5 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                <span>{CLINIC_INFO.instagramClinicHandle}</span>
                <ExternalLink className="w-3 h-3 text-white/55" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href={CLINIC_INFO.instagramDoctor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:border-[#B48A4E] text-xs font-medium text-white transition-colors min-h-[44px]"
              >
                <AtSign className="w-3.5 h-3.5 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
                <span>{CLINIC_INFO.instagramDoctorHandle}</span>
                <ExternalLink className="w-3 h-3 text-white/55" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7">
              <a
                href={CLINIC_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px]"
              >
                <span>Agendar Avaliação com Dr. Fernando</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
