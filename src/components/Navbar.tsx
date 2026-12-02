"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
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
    <>
      <header className="sticky top-0 z-50 w-full bg-[#0B131E]/85 backdrop-blur-md border-b border-white/10">
        <nav
          aria-label="Navegação principal"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3"
        >
          {/* Marca Legível à Esquerda */}
          <a
            href="#conteudo"
            aria-label="Odontologia Fernando Rinaldi - Início"
            className="min-w-0 flex-1 lg:flex-initial min-h-[44px] flex items-center gap-3 group"
          >
            <Image
              src="/images/logo-clinica.png"
              alt="Símbolo oficial Odontologia Fernando Rinaldi"
              width={1001}
              height={654}
              priority
              className="h-9 sm:h-11 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="flex flex-col leading-none min-w-0">
              <span className="font-serif text-[15px] sm:text-xl font-semibold tracking-tight text-white truncate">
                Odontologia Fernando Rinaldi
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C8A46B] mt-1">
                Tubarão • SC
              </span>
            </span>
          </a>

          {/* Links Centrais */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-medium tracking-[0.12em] uppercase text-slate-200 hover:text-amber-300 transition-colors py-2 inline-block"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Botão CTA + Trigger Mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CLINIC_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8A46B] hover:bg-[#D6B682] text-[#0B131E] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[44px]"
            >
              <span>Agendar Avaliação</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#C8A46B] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Drawer Fullscreen Mobile (fora do backdrop-blur para não prender position:fixed) */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[100] h-[100dvh] w-full bg-[#0B131E] text-white flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo-clinica.png"
                alt="Odontologia Fernando Rinaldi"
                width={1001}
                height={654}
                className="h-9 w-auto object-contain"
              />
              <div className="leading-none">
                <p className="font-serif text-lg font-semibold text-white">
                  Odontologia Fernando Rinaldi
                </p>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C8A46B] mt-1">
                  Tubarão • SC
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu de navegação"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#C8A46B]"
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
                    <span className="font-serif text-sm text-[#C8A46B] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-serif text-3xl font-medium text-white group-hover:text-amber-300 transition-colors">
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
                className="text-[#C8A46B] hover:underline"
              >
                {CLINIC_INFO.instagramClinicHandle}
              </a>
            </div>
            <a
              href={CLINIC_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#C8A46B] hover:bg-[#D6B682] text-[#0B131E] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[48px]"
            >
              <span>Agendar Avaliação no WhatsApp</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
