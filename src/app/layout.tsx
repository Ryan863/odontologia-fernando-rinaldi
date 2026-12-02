import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CLINIC_INFO, GOOGLE_REVIEWS } from "@/data/clinic";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL = "https://odontologia-fernando-rinaldi.vercel.app";

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Odontologia Fernando Rinaldi | Lentes em Porcelana, Implantes e Ortodontia em Tubarão - SC",
  description:
    "Lentes e facetas em porcelana, implantodontia, ortodontia e clínica geral com Dr. Fernando da Silva Rinaldi (CRO-SC 7778) em Tubarão - SC. Av. José Acácio Moreira, 1743 (CEP 88704-557). Atendimento até 20h00 com estacionamento próprio.",
  keywords: [
    "Odontologia Fernando Rinaldi",
    "Dr. Fernando da Silva Rinaldi",
    "CRO-SC 7778",
    "Lentes em Porcelana Tubarão SC",
    "Facetas em Porcelana Tubarão",
    "Implantes Dentários Tubarão SC",
    "Implantodontia Tubarão",
    "Ortodontia Tubarão SC",
    "Dentista em Tubarão SC",
    "Bairro Dehon Tubarão",
  ],
  authors: [{ name: "Dr. Fernando da Silva Rinaldi — CRO-SC 7778" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: CLINIC_INFO.name,
    title:
      "Odontologia Fernando Rinaldi | Lentes em Porcelana e Implantes em Tubarão - SC",
    description: CLINIC_INFO.proposition,
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1408,
        height: 768,
        alt: "Consultório Odontologia Fernando Rinaldi em Tubarão - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Odontologia Fernando Rinaldi | Lentes em Porcelana, Implantes e Ortodontia em Tubarão - SC",
    description: CLINIC_INFO.proposition,
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness"],
  name: CLINIC_INFO.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  logo: `${SITE_URL}/images/logo-clinica.png`,
  telephone: "+55 48 98406-5153",
  priceRange: "$$",
  medicalSpecialty: [
    "Dentistry",
    "CosmeticDentistry",
    "Implantology",
    "Orthodontics",
  ],
  description: CLINIC_INFO.proposition,
  founder: {
    "@type": "Person",
    name: CLINIC_INFO.doctor,
    jobTitle:
      "Cirurgião-Dentista — Lentes em Porcelana, Implantodontia e Ortodontia",
    identifier: CLINIC_INFO.cro,
    sameAs: [CLINIC_INFO.doctoralia, CLINIC_INFO.instagramClinic],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. José Acácio Moreira, 1743 – 1º andar, Bairro Dehon",
    addressLocality: "Tubarão",
    addressRegion: "SC",
    postalCode: "88704-557",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -28.4826,
    longitude: -49.0175,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Tubarão",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "20:00",
    },
  ],
  paymentAccepted: "Cartão de Crédito, Cartão de Débito, NFC, PIX",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Estacionamento próprio no local",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Estacionamento e banheiro acessíveis para cadeirantes",
      value: true,
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    ratingCount: String(GOOGLE_REVIEWS.length),
  },
  review: GOOGLE_REVIEWS.map((item) => ({
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(item.rating),
      bestRating: "5",
    },
    author: {
      "@type": "Person",
      name: item.author,
    },
    reviewBody: item.text,
  })),
  sameAs: [CLINIC_INFO.instagramClinic, CLINIC_INFO.doctoralia],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="antialiased selection:bg-[#B48A4E] selection:text-[#0D1B2A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
