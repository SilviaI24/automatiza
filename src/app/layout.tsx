import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import WhatsappFloat from "@/components/WhatsappFloat";
import CookieBanner from "@/components/CookieBanner";
import { CLAVE_CONSENTIMIENTO } from "@/lib/consent";
import AnalyticsEvents from "@/components/AnalyticsEvents";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});


/**
 * ID de medicion de GA4. Vive en una variable para que cambiar de propiedad no
 * exija editar este fichero. Aviso: NEXT_PUBLIC_* se incrusta durante
 * `next build`, asi que cambiarla en Vercel obliga a volver a desplegar — no
 * basta con guardar la variable.
 *
 * El respaldo es la propiedad 402813474, que mide desde el 2026-07-30. Si la
 * variable falta, la medicion sigue funcionando como hasta ahora.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-SQWY9MS3RR";

const BASE_URL = "https://www.automatizatuempresa.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Automatización con IA para empresas | Automatiza tu Empresa",
    template: "%s | Automatiza tu Empresa",
  },
  description:
    "Automatizamos procesos con agentes IA, CRM inteligente y diagnóstico de operaciones a medida para empresas en España. Del análisis a la implementación.",
  authors: [{ name: "Automatiza tu Empresa" }],
  creator: "Automatiza tu Empresa",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Automatización con IA para empresas | Automatiza tu Empresa",
    description:
      "Agentes IA, automatización de procesos y CRM inteligente a medida para empresas. Reserva 30 min y te decimos qué automatizaríamos primero.",
    url: BASE_URL,
    siteName: "Automatiza tu Empresa",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Automatiza tu Empresa — Agentes IA y Automatización de Procesos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Automatización con IA para empresas | Automatiza tu Empresa",
    description:
      "Agentes IA, automatización de procesos y CRM inteligente. Reserva 30 min y descubre qué automatizaríamos en tu empresa.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: "uFWGCA8wlu8Ee2XCZwobX62iUvefAIAny_QJBj8MUjY",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Automatiza tu Empresa",
      description: "Automatización empresarial con IA para empresas en España.",
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "es-ES",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/servicios` },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Automatiza tu Empresa",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/assets/logo.svg`,
      },
      email: "hablemos@automatizatuempresa.com",
      areaServed: "ES",
      description:
        "Automatización empresarial con IA: agentes de voz, agentes conversacionales, automatización de procesos y CRM inteligente para empresas en España.",
      sameAs: [
        "https://www.linkedin.com/company/automatiza-tuempresa/",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hablemos@automatizatuempresa.com",
        contactType: "customer service",
        areaServed: "ES",
        availableLanguage: "Spanish",
      },
      knowsAbout: [
        "Automatización de procesos empresariales",
        "Agentes de inteligencia artificial",
        "CRM inteligente",
        "Diagnóstico de operaciones",
        "Customer journey",
      ],
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${BASE_URL}/#business`,
      name: "Automatiza tu Empresa",
      url: BASE_URL,
      image: `${BASE_URL}/og.png`,
      telephone: "+34653134705",
      email: "hablemos@automatizatuempresa.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gijón",
        addressRegion: "Asturias",
        addressCountry: "ES",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 43.5453,
        longitude: -5.6615,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Asturias" },
        { "@type": "Country", name: "España" },
      ],
      priceRange: "€€€",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de automatización con IA",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Diagnóstico de procesos" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automatización de procesos" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Agentes conversacionales y de voz" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "CRM inteligente" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software a medida" } },
        ],
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        {/*
          Consent Mode v2. Tiene que empapar dataLayer ANTES que el `config`
          de gtag, por eso va aqui y no en un <Script>: este se ejecuta
          mientras el navegador parsea el HTML, y los de abajo son
          afterInteractive. Todo arranca denegado.

          Las senales publicitarias se declaran porque Consent Mode v2 lo
          exige, pero nunca se conceden: esta web no tiene Google Ads ni
          remarketing. Aceptar solo abre analytics_storage.

          La eleccion previa se restaura aqui mismo, sincrona, para que quien
          ya dijo que si se mida desde el primer pageview y no desde que
          hidrata React.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{if(localStorage.getItem('${CLAVE_CONSENTIMIENTO}')==='aceptado'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}`,
          }}
        />
        {children}
        <WhatsappFloat />
        <CookieBanner />
        <AnalyticsEvents />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}</Script>
      </body>
    </html>
  );
}
