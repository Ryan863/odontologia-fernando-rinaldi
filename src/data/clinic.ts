export interface ProcedureItem {
  id: string;
  index: string;
  isFlagship: boolean;
  badge: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface PortfolioCase {
  id: string;
  category: "lentes" | "implantes";
  categoryLabel: string;
  title: string;
  clinicalFocus: string;
  image: string;
  imageAlt: string;
}

export interface FacilityPillar {
  id: string;
  title: string;
  description: string;
  iconName: "mapPin" | "car" | "clock" | "creditCard";
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  badge: string;
}

export const CLINIC_INFO = {
  name: "Odontologia Fernando Rinaldi",
  shortName: "Fernando Rinaldi",
  doctor: "Dr. Fernando da Silva Rinaldi",
  cro: "CRO-SC 7778",
  city: "Tubarão – SC",
  specialties: "Lentes em Porcelana, Implantodontia e Ortodontia",
  proposition:
    "Lentes e facetas em porcelana, implantodontia e ortodontia de alta precisão em Tubarão – SC — unindo experiência clínica, estética natural e atendimento humanizado.",
  whatsappNumber: "5548984065153",
  phoneDisplay: "(48) 98406-5153",
  phoneIntl: "+55 (48) 98406-5153",
  whatsappDefaultUrl:
    "https://wa.me/5548984065153?text=Ol%C3%A1%2C+Odontologia+Fernando+Rinaldi%21+Vim+pelo+site+e+gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o.",
  whatsappPortfolioUrl:
    "https://wa.me/5548984065153?text=Ol%C3%A1%2C+Dr.+Fernando%21+Vi+os+resultados+no+site+e+gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o.",
  instagramClinic: "https://www.instagram.com/odontologiafernandorinaldi/",
  instagramClinicHandle: "@odontologiafernandorinaldi",
  doctoralia: "https://www.doctoralia.com.br/perfil/fernando-da-silva-rinaldi",
  googleRating: "5.0",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Odontologia+Fernando+Rinaldi+Av.+Jos%C3%A9+Ac%C3%A1cio+Moreira+1743+Tubar%C3%A3o+SC",
  realReview:
    "Ótimo trabalho em todos os detalhes: da higiene do local, experiência profissional e atendimento facilitado, além de estar localizado perto de tudo. Gostei bastante do resultado....nota 100.",
  realReviewAuthor: "Marcelo Rinaldi • Google Reviews",
  address:
    "Av. José Acácio Moreira, 1743 – 1º andar, Bairro Dehon, Tubarão – SC, CEP 88704-557",
  addressShort:
    "Av. José Acácio Moreira, 1743 – 1º andar, Dehon, Tubarão – SC, CEP 88704-557",
  addressReference:
    "Em cima da Casa das Linhas • Estacionamento pago disponível bem ao lado do consultório para sua comodidade.",
  hoursTitle: "Segunda a sexta-feira",
  hoursSummary: "09h00 às 12h00 e 14h00 às 20h00 (com hora marcada)",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Av.+Jos%C3%A9+Ac%C3%A1cio+Moreira,+1743+-+Dehon,+Tubar%C3%A3o+-+SC,+88704-557",
  embedUrl:
    "https://maps.google.com/maps?q=Av.%20Jos%C3%A9%20Ac%C3%A1cio%20Moreira%2C%201743%20-%20Dehon%2C%20Tubar%C3%A3o%20-%20SC%2C%2088704-557&t=&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) {
    return CLINIC_INFO.whatsappDefaultUrl;
  }
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    customMessage
  )}`;
}

export const NAV_LINKS = [
  { label: "Tratamentos", href: "#tratamentos", index: "01" },
  { label: "Portfólio", href: "#portfolio", index: "02" },
  { label: "O Especialista", href: "#especialista", index: "03" },
  { label: "Avaliações", href: "#avaliacoes", index: "04" },
  { label: "Localização", href: "#localizacao", index: "05" },
] as const;

export const PROCEDURES: ProcedureItem[] = [
  {
    id: "lentes-porcelana",
    index: "01",
    isFlagship: true,
    badge: "Carro-Chefe",
    eyebrow: "Estética Dental de Alta Naturalidade",
    title: "Lentes e Facetas em Porcelana",
    description:
      "Planejamento estético personalizado com lentes ultrafinas e facetas em porcelana de alta naturalidade para harmonizar forma, cor e proporção do sorriso com mínima intervenção.",
    highlights: [
      "Lentes ultrafinas com translucidez fiel ao esmalte",
      "Planejamento estético personalizado para o seu rosto",
      "Mínima intervenção com alta estabilidade de cor",
    ],
    image: "/images/reabilitacao-oral.jpg",
    imageAlt:
      "Lentes e facetas cerâmicas em porcelana translúcida de alta naturalidade",
    whatsappMessage:
      "Olá, Dr. Fernando! Vim pelo site e gostaria de agendar uma avaliação para Lentes e Facetas em Porcelana.",
  },
  {
    id: "implantodontia",
    index: "02",
    isFlagship: true,
    badge: "Carro-Chefe",
    eyebrow: "Unitários • Múltiplos • Protocolos Fixos",
    title: "Implantodontia (Implantes Dentários)",
    description:
      "Reabilitação fixa com segurança, estética natural e recuperação total da mastigação, utilizando planejamento cirúrgico preciso para implantes unitários, múltiplos e protocolos.",
    highlights: [
      "Reabilitação fixa segura e confortável",
      "Recuperação plena da função mastigatória",
      "Próteses sobre implantes com integração natural",
    ],
    image: "/images/implantes-dentarios.jpg",
    imageAlt:
      "Implante dentário de titânio e pilar cerâmico sobre bandeja clínica",
    whatsappMessage:
      "Olá, Dr. Fernando! Vim pelo site e gostaria de agendar uma avaliação para Implantes Dentários.",
  },
  {
    id: "ortodontia",
    index: "03",
    isFlagship: false,
    badge: "Serviço Complementar",
    eyebrow: "Alinhadores Invisíveis • Aparelhos Fixos",
    title: "Ortodontia",
    description:
      "Alinhamento estético e funcional do sorriso para jovens e adultos, com acompanhamento individualizado e previsibilidade clínica.",
    highlights: [
      "Alinhadores transparentes discretos e removíveis",
      "Aparelhos fixos de precisão clínica",
      "Equilíbrio funcional da mordida em jovens e adultos",
    ],
    image: "/images/ortodontia-alinhadores.jpg",
    imageAlt:
      "Alinhadores ortodônticos transparentes em bancada clínica iluminada",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de agendar uma avaliação em Ortodontia.",
  },
  {
    id: "clinica-geral",
    index: "04",
    isFlagship: false,
    badge: "Serviço Complementar",
    eyebrow: "Prevenção • Profilaxia • Restaurações",
    title: "Clínica Geral",
    description:
      "Prevenção, limpeza (profilaxia), restaurações estéticas e acompanhamento odontológico completo para preservar a saúde bucal em todas as fases.",
    highlights: [
      "Diagnóstico clínico preventivo completo",
      "Profilaxia profissional e saúde gengival",
      "Restaurações estéticas minimamente invasivas",
    ],
    image: "/images/clinica-geral-prevencao.jpg",
    imageAlt:
      "Instrumental odontológico esterilizado para profilaxia e diagnóstico preventivo",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de agendar uma consulta de Clínica Geral e Prevenção.",
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: "caso-lentes-fratura",
    category: "lentes",
    categoryLabel: "Lentes & Estética Dental",
    title: "Reconstrução e Harmonização do Sorriso",
    clinicalFocus:
      "Restabelecimento de bordas incisais, simetria dental e textura natural após fratura anterior.",
    image: "/images/caso-lentes-fratura.jpg",
    imageAlt:
      "Caso clínico real de reconstrução estética anterior com naturalidade realizado pelo Dr. Fernando Rinaldi",
  },
  {
    id: "caso-lentes-harmonia",
    category: "lentes",
    categoryLabel: "Lentes & Facetas em Porcelana",
    title: "Substituição de Coroas e Alinhamento Estético",
    clinicalFocus:
      "Uniformização de forma, cor e contorno gengival com porcelana de alta naturalidade.",
    image: "/images/caso-lentes-harmonia.jpg",
    imageAlt:
      "Caso clínico real de harmonização estética e substituição protética em porcelana",
  },
  {
    id: "caso-lentes-sorriso",
    category: "lentes",
    categoryLabel: "Lentes & Facetas em Porcelana",
    title: "Reabilitação Estética do Sorriso Superior",
    clinicalFocus:
      "Proporção áurea, volume labial preservado e transição cromática natural sob iluminação real.",
    image: "/images/caso-lentes-sorriso.jpg",
    imageAlt:
      "Resultado clínico real de reabilitação estética do sorriso superior",
  },
  {
    id: "caso-implante-reabilitacao",
    category: "implantes",
    categoryLabel: "Implantodontia",
    title: "Reabilitação Fixa em Região Anterior",
    clinicalFocus:
      "Recuperação da estética do sorriso e estabilidade mastigatória com prótese sobre implante.",
    image: "/images/caso-implante-reabilitacao.jpg",
    imageAlt:
      "Caso clínico real de reabilitação fixa anterior sobre implantes dentários",
  },
  {
    id: "caso-implante-protocolo",
    category: "implantes",
    categoryLabel: "Implantodontia",
    title: "Protocolo Total Fixo sobre Implantes",
    clinicalFocus:
      "Prótese total parafusada sobre implantes devolvendo suporte facial, fonética e mastigação segura.",
    image: "/images/caso-implante-protocolo.jpg",
    imageAlt:
      "Caso clínico real de prótese protocolo total fixa sobre implantes dentários",
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "review-paciente-verificada",
    author: "Paciente Verificada",
    rating: 5,
    text: "Excelente atendimento, com profissionalismo, atenção e cuidado em cada etapa. Uma experiência que transmite confiança e segurança ao paciente. Fiquei muito satisfeita e recomendo o trabalho do Dr. Fernando Rinaldi.",
    badge: "Avaliação verificada no Google",
  },
  {
    id: "review-rodrigo-carvalho",
    author: "Rodrigo Carvalho",
    rating: 5,
    text: "Excelente profissional! O Dr. Fernando é muito atencioso, competente e cuidadoso em todo o atendimento. Explica os procedimentos com clareza, transmite muita segurança e demonstra grande profissionalismo. Fiquei muito satisfeito com o resultado e com a qualidade do atendimento. Recomendo sem dúvidas!",
    badge: "Avaliação verificada no Google",
  },
  {
    id: "review-marcelo-rinaldi",
    author: "Marcelo Rinaldi",
    rating: 5,
    text: "Ótimo trabalho em todos os detalhes: da higiene do local, experiência profissional e atendimento facilitado, além de estar localizado perto de tudo. Gostei bastante do resultado....nota 100.",
    badge: "Avaliação verificada no Google",
  },
];

export const FACILITY_PILLARS: FacilityPillar[] = [
  {
    id: "localizacao-privilegiada",
    title: "Localização Privilegiada",
    description:
      "Av. José Acácio Moreira, 1743 – 1º andar (em cima da Casa das Linhas), próximo a tudo no Bairro Dehon.",
    iconName: "mapPin",
  },
  {
    id: "estacionamento-ao-lado",
    title: "Estacionamento ao Lado",
    description:
      "Estacionamento pago disponível bem ao lado do consultório para sua comodidade.",
    iconName: "car",
  },
  {
    id: "horario-estendido",
    title: "Horário Estendido até 20h00",
    description:
      "Atendimento com hora marcada de segunda a sexta — ideal para quem precisa após o expediente.",
    iconName: "clock",
  },
  {
    id: "pagamentos",
    title: "Pagamentos Facilitados",
    description:
      "Aceitamos cartão de crédito, cartão de débito, pagamento por aproximação (NFC) e PIX.",
    iconName: "creditCard",
  },
];
