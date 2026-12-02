import Image from "next/image";
import { AtSign, ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08121D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identificação Institucional com Logo Oficial */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#conteudo"
              aria-label="Odontologia Fernando Rinaldi - Topo"
              className="inline-flex items-center gap-3.5 group"
            >
              <Image
                src="/images/logo-clinica.png"
                alt="Símbolo oficial Odontologia Fernando Rinaldi"
                width={1001}
                height={654}
                className="h-11 sm:h-12 w-auto object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  Odontologia Fernando Rinaldi
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C8A46B] mt-1">
                  Tubarão • SC
                </span>
              </span>
            </a>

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
              Atendimento em Tubarão – SC
            </p>

            <div className="flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 text-[#B48A4E] shrink-0 mt-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="leading-relaxed">{CLINIC_INFO.addressShort}</p>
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
