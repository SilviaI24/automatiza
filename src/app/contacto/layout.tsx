import type { Metadata } from "next";

const BASE = "https://www.automatizatuempresa.com";
const URL = `${BASE}/contacto`;

export const metadata: Metadata = {
  title: "Contacto — Hablemos de tu empresa",
  description:
    "Agencia de automatización con IA en Gijón, Asturias. 30 minutos sin compromiso: cuéntanos tu proceso y te decimos qué automatizaríamos primero.",
  openGraph: {
    title: "Contacto — Reserva 30 min | Automatiza tu Empresa",
    description: "Cuéntanos qué hace tu equipo hoy que no debería hacer mañana. 30 minutos, sin compromiso. Te decimos qué automatizaríamos primero.",
    url: URL,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto — Reserva 30 min | Automatiza tu Empresa",
    description: "30 minutos, sin compromiso. Te decimos qué automatizaríamos primero en tu empresa.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: URL,
  },
};

/**
 * ContactPage apunta al LocalBusiness que ya declara layout.tsx en vez de
 * repetir direccion y telefono: un solo sitio que mantener si cambian.
 */
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "Contacto — Automatiza tu Empresa",
    description:
      "Formulario de contacto de Automatiza tu Empresa, agencia de automatización con IA en Gijón, Asturias.",
    isPartOf: { "@id": `${BASE}/#website` },
    about: { "@id": `${BASE}/#business` },
    mainEntity: { "@id": `${BASE}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
      { "@type": "ListItem", position: 2, name: "Contacto", item: URL },
    ],
  },
];

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
