"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, Star, X } from "lucide-react";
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] tracking-[0.06em] tabular-nums">
          <p className="truncate">
            <span className="text-white/95 font-medium">
              {CLINIC_INFO.doctor}
            </span>
            <span className="mx-2 text-[#B48A4E]">•</span>
            <span>{CLINIC_INFO.cro}</span>
            <span className="hidden md:inline mx-2 text-[#B48A4E]">•</span>
            <span className="hidden md:inline">Tubarão e Imbituba - SC</span>
          </p>
          <div className="flex items-center gap-1.5 shrink-0 text-[#D1AE79] font-medium">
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

      {/* Navbar Editorial Principal */}
      <nav
        aria-label="Navegação principal"
        className="bg-[#0D1B2A]/92 backdrop-blur-md border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo Editorial */}
          <a
            href="#conteudo"
            className="flex items-center gap-3.5 group shrink-0 min-h-[44px]"
          >
            <span className="w-10 h-10 rounded-xl border border-[#B48A4E]/60 bg-[#13263A] flex items-center justify-center font-serif text-base font-semibold tracking-wider text-[#D1AE79] transition-colors group-hover:border-[#D1AE79]">
              FR
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-white">
                Odontologia
              </span>
              <span className="text-[11px] sm:text-xs font-serif tracking-[0.14em] uppercase text-[#D1AE79] mt-1">
                Fernando Rinaldi
              </span>
            </span>
          </a>

          {/* Links Desktop */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-medium tracking-[0.1em] uppercase text-white/80 hover:text-[#D1AE79] transition-colors py-2 inline-block"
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
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B48A4E] hover:bg-[#D1AE79] text-[#0D1B2A] text-xs font-semibold tracking-[0.15em] uppercase transition-colors min-h-[44px]"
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
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white hover:border-[#B48A4E] transition-colors"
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
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl border border-[#B48A4E]/60 bg-[#13263A] flex items-center justify-center font-serif text-base font-semibold text-[#D1AE79]">
                FR
              </span>
              <div className="leading-none">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
                  Odontologia
                </p>
                <p className="text-xs font-serif tracking-[0.14em] uppercase text-[#D1AE79] mt-1">
                  Fernando Rinaldi
                </p>
              </div>
            </div>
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
            <p className="text-xs tracking-[0.1em] uppercase text-white/70">
              {CLINIC_INFO.doctor} • {CLINIC_INFO.cro}
            </p>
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
