export interface ProcedureItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface FacilityPillar {
  id: string;
  title: string;
  description: string;
  iconName: "car" | "accessibility" | "clock" | "creditCard";
}

export interface ClinicUnit {
  id: string;
  badge: string;
  city: string;
  title: string;
  address: string;
  reference?: string;
  hours: string;
  hoursDetail: string;
  directionsUrl: string;
  embedUrl?: string;
  whatsappMessage: string;
  isPrimary: boolean;
}

export const CLINIC_INFO = {
  name: "Odontologia Fernando Rinaldi",
  shortName: "Fernando Rinaldi",
  doctor: "Dr. Fernando da Silva Rinaldi",
  cro: "CRO-SC 7778",
  specialties: "Implantodontia e Ortodontia",
  proposition:
    "Reabilitação oral, implantes dentários e ortodontia de alta precisão em Tubarão e Imbituba — unindo experiência clínica, tecnologia e atendimento humanizado.",
  whatsappNumber: "5548984065153",
  phoneDisplay: "(48) 98406-5153",
  phoneIntl: "+55 (48) 98406-5153",
  whatsappDefaultUrl:
    "https://wa.me/5548984065153?text=Ol%C3%A1%2C+Odontologia+Fernando+Rinaldi%21+Vim+pelo+site+e+gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o.",
  instagramClinic: "https://www.instagram.com/odontologiafernandorinaldi/",
  instagramClinicHandle: "@odontologiafernandorinaldi",
  instagramDoctor: "https://www.instagram.com/dentistafernandorinaldi/",
  instagramDoctorHandle: "@dentistafernandorinaldi",
  doctoralia: "https://www.doctoralia.com.br/perfil/fernando-da-silva-rinaldi",
  googleRating: "5.0",
  realReview:
    "Ótimo trabalho em todos os detalhes: da higiene do local, experiência profissional e atendimento facilitado, além de estar localizado perto de tudo.",
  realReviewAuthor: "Paciente verificado • Google Reviews",
  hoursSummary: "Seg a Sex: 09h00 às 12h00 e 14h00 às 20h00",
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
  { label: "Tratamentos", href: "#procedimentos", index: "01" },
  { label: "O Especialista", href: "#especialista", index: "02" },
  { label: "Avaliações & Estrutura", href: "#avaliacoes", index: "03" },
  { label: "Unidades", href: "#unidades", index: "04" },
  { label: "Contato", href: "#contato", index: "05" },
] as const;

export const PROCEDURES: ProcedureItem[] = [
  {
    id: "implantes-dentarios",
    index: "01",
    eyebrow: "Unitários • Múltiplos • Próteses sobre Implantes",
    title: "Implantes Dentários",
    description:
      "Implantes unitários, múltiplos e próteses sobre implantes com planejamento seguro para devolver função mastigatória e naturalidade.",
    highlights: [
      "Planejamento cirúrgico individualizado",
      "Estabilidade mastigatória e conforto funcional",
      "Integração estética fiel ao sorriso natural",
    ],
    image: "/images/implantes-dentarios.jpg",
    imageAlt:
      "Implante dentário de titânio e pilar em zircônia sobre bandeja clínica em pedra travertino",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de agendar uma avaliação para Implantes Dentários.",
  },
  {
    id: "reabilitacao-oral",
    index: "02",
    eyebrow: "Protocolos Completos • Pontes em Zircônia",
    title: "Reabilitação Oral",
    description:
      "Protocolos completos e pontes em zircônia de alta resistência e estética fiel ao dente natural, restaurando equilíbrio oclusal e longevidade.",
    highlights: [
      "Zircônia translúcida de alta resistência",
      "Protocolos totais e parciais planejados",
      "Harmonia funcional entre oclusão e estética",
    ],
    image: "/images/reabilitacao-oral.jpg",
    imageAlt:
      "Coroas e ponte protética em zircônia translúcida sobre superfície clínica minimalista",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de agendar uma avaliação para Reabilitação Oral em Zircônia.",
  },
  {
    id: "ortodontia",
    index: "03",
    eyebrow: "Alinhadores Invisíveis • Aparelhos Fixos",
    title: "Ortodontia",
    description:
      "Aparelhos fixos tradicionais e alinhadores invisíveis para alinhamento funcional e harmonia do sorriso em jovens e adultos.",
    highlights: [
      "Alinhadores transparentes discretos e removíveis",
      "Aparelhos fixos de precisão clínica",
      "Correção funcional para jovens e adultos",
    ],
    image: "/images/ortodontia-alinhadores.jpg",
    imageAlt:
      "Alinhadores ortodônticos transparentes sobre prato de vidro fosco em bancada clínica iluminada",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de agendar uma avaliação em Ortodontia.",
  },
  {
    id: "estetica-dental",
    index: "04",
    eyebrow: "Clareamento Supervisionado • Restaurações",
    title: "Estética Dental",
    description:
      "Clareamento dental supervisionado e restaurações estéticas minimamente invasivas, preservando a estrutura dental e a naturalidade.",
    highlights: [
      "Clareamento com acompanhamento clínico seguro",
      "Restaurações estéticas em resina de alta fidelidade",
      "Preservação máxima do esmalte natural",
    ],
    image: "/images/estetica-dental.jpg",
    imageAlt:
      "Retrato editorial de paciente com sorriso natural e saudável sob iluminação suave de estúdio",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de saber mais sobre Estética Dental e Clareamento.",
  },
  {
    id: "clinica-geral-prevencao",
    index: "05",
    eyebrow: "Diagnóstico • Profilaxia • Periodontia",
    title: "Clínica Geral e Prevenção",
    description:
      "Diagnóstico completo, limpeza e profilaxia profissional e cuidados com a saúde periodontal para manter dentes e implantes saudáveis.",
    highlights: [
      "Check-up clínico e diagnóstico minucioso",
      "Profilaxia e remoção de biofilme com precisão",
      "Prevenção contínua da saúde gengival",
    ],
    image: "/images/clinica-geral-prevencao.jpg",
    imageAlt:
      "Instrumental clínico esterilizado em aço escovado e linho marfim sobre bancada travertino",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Vim pelo site e gostaria de agendar uma consulta de Prevenção e Profilaxia.",
  },
];

export const FACILITY_PILLARS: FacilityPillar[] = [
  {
    id: "estacionamento",
    title: "Estacionamento Próprio no Local",
    description:
      "Chegue com tranquilidade e segurança utilizando o estacionamento privativo da clínica.",
    iconName: "car",
  },
  {
    id: "acessibilidade",
    title: "Acessibilidade Completa",
    description:
      "Estacionamento e banheiro adaptados para cadeirantes, garantindo conforto e autonomia.",
    iconName: "accessibility",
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

export const UNITS: ClinicUnit[] = [
  {
    id: "tubarao",
    badge: "Unidade Principal",
    city: "Tubarão – SC",
    title: "Clínica Odontologia Fernando Rinaldi — Tubarão",
    address:
      "Av. José Acácio Moreira, 1743 – 1º andar, Bairro Dehon, Tubarão – SC, CEP 88704-557",
    reference: "Em cima da Casa das Linhas • Estacionamento próprio no local",
    hours: "Segunda a sexta-feira",
    hoursDetail: "09h00 às 12h00 e 14h00 às 20h00 (hora marcada)",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Av.+Jos%C3%A9+Ac%C3%A1cio+Moreira,+1743+-+Dehon,+Tubar%C3%A3o+-+SC,+88704-557",
    embedUrl:
      "https://maps.google.com/maps?q=Av.%20Jos%C3%A9%20Ac%C3%A1cio%20Moreira%2C%201743%20-%20Dehon%2C%20Tubar%C3%A3o%20-%20SC%2C%2088704-557&t=&z=16&ie=UTF8&iwloc=&output=embed",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Gostaria de agendar uma avaliação na unidade de Tubarão.",
    isPrimary: true,
  },
  {
    id: "imbituba",
    badge: "Vínculo de Atendimento",
    city: "Imbituba – SC",
    title: "Atendimento Odontológico — Imbituba",
    address: "Rua Hercílio Nunes, Quadra 5, Vila Nova Alvorada, Imbituba – SC",
    reference: "Atendimento programado com hora marcada via WhatsApp",
    hours: "Atendimento com hora marcada",
    hoursDetail: "Consulte disponibilidade de agenda pelo WhatsApp (48) 98406-5153",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Rua+Herc%C3%ADlio+Nunes,+Vila+Nova+Alvorada,+Imbituba+-+SC",
    whatsappMessage:
      "Olá, Odontologia Fernando Rinaldi! Gostaria de consultar horários para atendimento na unidade de Imbituba.",
    isPrimary: false,
  },
];
