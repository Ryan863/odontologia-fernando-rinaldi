"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, AtSign, Menu, Star, X } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Topbar Discreta */}
      <div className="bg-[#08121D] border-b border-white/10 text-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] tracking-[0.06em] tabular-nums">
          <p className="truncate">
            <span className="text-white/95 font-medium">
              {CLINIC_INFO.doctor}
            </span>
            <span className="mx-2 text-[#B48A4E]">•</span>
            <span>{CLINIC_INFO.cro}</span>
            <span className="hidden md:inline mx-2 text-[#B48A4E]">•</span>
            <span className="hidden md:inline">{CLINIC_INFO.city}</span>
          </p>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={CLINIC_INFO.instagramClinic}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-white/75 hover:text-[#D1AE79] transition-colors"
            >
              <AtSign className="w-3 h-3 text-[#B48A4E]" strokeWidth={1.75} aria-hidden="true" />
              <span>odontologiafernandorinaldi</span>
            </a>

            <div className="flex items-center gap-1.5 text-[#D1AE79] font-medium">
              <Star
                className="w-3.5 h-3.5 fill-[#B48A4E] text-[#B48A4E]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Nota {CLINIC_INFO.googleRating}</span>
              <span className="hidden sm:inline text-white/60 font-normal">
                no Google
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar Editorial Clara (Alto Contraste com Logotipo Oficial) */}
      <nav
        aria-label="Navegação principal"
        className="bg-white/95 backdrop-blur-md border-b border-slate-900/10 text-[#0D1B2A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logotipo Oficial */}
          <a
            href="#conteudo"
            aria-label="Odontologia Fernando Rinaldi - Início"
            className="shrink-0 min-h-[44px] flex items-center py-1"
          >
            <Image
              src="/images/logo-clinica.png"
              alt="Logotipo oficial Odontologia Fernando Rinaldi"
              width={1383}
              height={777}
              priority
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </a>

          {/* Links Desktop */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-semibold tracking-[0.11em] uppercase text-[#0D1B2A]/80 hover:text-[#7D5A28] transition-colors py-2 inline-block"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + Botão Mobile */}
          <div className="flex items-center gap-3">
            <a
              href={CLINIC_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D1B2A] hover:bg-[#1C3550] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[44px]"
            >
              <span>Agendar Avaliação</span>
              <ArrowRight className="w-4 h-4 text-[#D1AE79]" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-900/15 bg-[#F8F7F4] text-[#0D1B2A] hover:border-[#7D5A28] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer Fullscreen Mobile */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 bg-[#0D1B2A] text-white flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <Image
              src="/images/logo-clinica.png"
              alt="Odontologia Fernando Rinaldi"
              width={1383}
              height={777}
              className="h-12 w-auto object-contain brightness-0 invert"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu de navegação"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#B48A4E]"
            >
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="my-8">
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 py-3.5 border-b border-white/10 group min-h-[44px]"
                  >
                    <span className="font-serif text-sm text-[#B48A4E] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-serif text-3xl font-medium text-white group-hover:text-[#D1AE79] transition-colors">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.1em] uppercase text-white/70">
              <span>
                {CLINIC_INFO.doctor} • {CLINIC_INFO.cro}
              </span>
              <a
                href={CLINIC_INFO.instagramClinic}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D1AE79] hover:underline"
              >
                {CLINIC_INFO.instagramClinicHandle}
              </a>
            </div>
            <a
              href={CLINIC_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px]"
            >
              <span>Agendar Avaliação no WhatsApp</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
