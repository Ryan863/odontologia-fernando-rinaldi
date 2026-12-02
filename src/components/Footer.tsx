import { AtSign, ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08121D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identificação Institucional */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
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

            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              {CLINIC_INFO.proposition}
            </p>

            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D1AE79] tabular-nums">
              {CLINIC_INFO.doctor} • {CLINIC_INFO.cro}
            </p>
          </div>

          {/* Navegação */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D1AE79] mb-4">
              Navegação
            </p>
            <ul className="space-y-2.5 text-sm text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#D1AE79] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato & Redes */}
          <div className="md:col-span-4 space-y-3 text-sm text-white/75">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D1AE79] mb-4">
              Atendimento &amp; Canais
            </p>

            <div className="flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 text-[#B48A4E] shrink-0 mt-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                Av. José Acácio Moreira, 1743 – 1º andar, Dehon, Tubarão – SC,
                CEP 88704-557
              </p>
            </div>

            <div className="flex items-center gap-2.5 tabular-nums">
              <Phone
                className="w-4 h-4 text-[#B48A4E] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <a
                href={CLINIC_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {CLINIC_INFO.phoneIntl}
              </a>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.instagramClinic}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-[#D1AE79] transition-colors py-1"
              >
                <AtSign className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{CLINIC_INFO.instagramClinicHandle}</span>
              </a>
              <a
                href={CLINIC_INFO.doctoralia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-[#D1AE79] transition-colors py-1"
              >
                <span>Doctoralia</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p className="tabular-nums">
            © {currentYear} {CLINIC_INFO.name} • {CLINIC_INFO.doctor} •{" "}
            {CLINIC_INFO.cro}. Todos os direitos reservados.
          </p>
          <p>
            Informações clínicas de caráter orientativo, em conformidade com as
            normas do CFO/CRO.
          </p>
        </div>
      </div>
    </footer>
  );
}
