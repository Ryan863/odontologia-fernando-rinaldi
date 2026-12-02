"use client";

import { MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export default function FloatingWhatsAppCTA() {
  return (
    <aside
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={CLINIC_INFO.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar avaliação pelo WhatsApp da Odontologia Fernando Rinaldi"
        className="group relative flex items-center justify-center w-14 h-14 sm:w-auto sm:px-5 sm:h-12 rounded-full bg-[#0D1B2A] hover:bg-[#13263A] text-white border border-[#B48A4E]/60 shadow-xl shadow-black/30 transition-transform duration-200 active:scale-95"
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B48A4E] opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#D1AE79]" />
        </span>
        <MessageCircle
          className="w-6 h-6 sm:w-5 sm:h-5 sm:mr-2.5 text-[#D1AE79]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-xs font-semibold tracking-[0.14em] uppercase">
          Agendar WhatsApp
        </span>
      </a>
    </aside>
  );
}
