import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRM inteligente con IA para empresas",
  description:
    "Configuramos un CRM con capas de IA: lead scoring automático, pipelines que avanzan solos y seguimiento inteligente. Tu equipo cierra, no administra datos.",
  alternates: { canonical: "https://www.automatizatuempresa.com/servicios/crm-inteligente" },
  openGraph: {
    title: "CRM inteligente con IA: lead scoring y seguimiento",
    description:
      "Lead scoring automático, pipelines que avanzan solos y seguimiento inteligente. Tu equipo cierra, no administra datos.",
    url: "https://www.automatizatuempresa.com/servicios/crm-inteligente",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CRM inteligente con IA",
    description:
      "Lead scoring, pipelines automáticos y seguimiento inteligente para que tu equipo cierre, no administre datos.",
    images: ["/og.png"],
  },
};

const BASE = "https://www.automatizatuempresa.com";

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE}/servicios/crm-inteligente#webpage`,
  url: `${BASE}/servicios/crm-inteligente`,
  name: "CRM inteligente con IA para empresas",
  dateModified: "2026-09-21",
  isPartOf: { "@id": `${BASE}/#website` },
  breadcrumb: { "@id": `${BASE}/servicios/crm-inteligente#breadcrumb` },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CRM inteligente con IA",
  serviceType: "Implantación de CRM con inteligencia artificial",
  description:
    "Configuración de CRM con lead scoring, pipelines automáticos y seguimiento inteligente impulsados por IA.",
  provider: { "@id": "https://www.automatizatuempresa.com/#organization" },
  areaServed: { "@type": "Country", name: "España" },
  url: "https://www.automatizatuempresa.com/servicios/crm-inteligente",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.automatizatuempresa.com" },
    { "@type": "ListItem", position: 2, name: "Servicios", item: "https://www.automatizatuempresa.com/servicios" },
    { "@type": "ListItem", position: 3, name: "CRM inteligente", item: "https://www.automatizatuempresa.com/servicios/crm-inteligente" },
  ],
};

const features = [
  { t: "Configuración CRM", d: "Configuramos el CRM desde cero o migramos el que ya tienes con todos los datos." },
  { t: "Lead scoring IA", d: "El sistema puntúa automáticamente los leads según su comportamiento y perfil ideal de cliente." },
  { t: "Pipelines automáticos", d: "Los leads avanzan solos por el embudo según sus acciones. Tu equipo solo interviene donde hace falta." },
  { t: "Seguimiento inteligente", d: "Secuencias de emails y llamadas activadas por el comportamiento del lead, no por una fecha fija." },
  { t: "Integraciones profundas", d: "CRM conectado con tu web, formularios, WhatsApp, email marketing, facturación y ERP." },
  { t: "Reporting en tiempo real", d: "Dashboards automáticos de ventas, conversión por etapa, tiempo de cierre y previsión." },
];

const faqs = [
  {
    q: "¿Qué es un CRM basado en IA y en qué se diferencia de uno tradicional?",
    a: "Un CRM tradicional es un registro: guarda contactos, oportunidades y notas, pero espera a que alguien introduzca la información y decida qué hacer con ella. Un CRM basado en IA añade una capa que lee lo que ocurre y actúa — puntúa cada lead según su probabilidad real de cierre, registra sin intervención las conversaciones que entran por teléfono, WhatsApp o email, detecta las oportunidades que llevan demasiado tiempo paradas y dispara el seguimiento cuando toca. La diferencia práctica no está en dónde se guardan los datos sino en quién hace el trabajo administrativo: en un CRM inteligente lo hace el sistema, y el equipo comercial dedica el tiempo a hablar con clientes en lugar de a mantener la ficha al día.",
  },
  {
    q: "¿Funciona con el CRM que ya tengo o hay que migrar?",
    a: "Trabajamos con el CRM que ya tienes — HubSpot, Salesforce, Pipedrive, Zoho, Notion, Airtable u otros. Si necesitas migrar, también lo gestionamos. El objetivo es que pierdas el mínimo tiempo posible en la transición.",
  },
  {
    q: "¿Qué es el lead scoring y para qué sirve?",
    a: "El lead scoring es asignar una puntuación a cada lead según su perfil y su comportamiento, para saber cuáles tienen más probabilidad de convertirse en cliente. Sirve para ordenar el trabajo comercial: el equipo llama primero a los leads con mejor puntuación en lugar de atenderlos por orden de llegada, y los que aún no están maduros pasan a un seguimiento automático hasta que lo estén. En Automatiza definimos contigo los criterios de puntuación y los configuramos en tu CRM.",
  },
  {
    q: "¿Cómo puntúa los leads la IA?",
    a: "Definimos contigo el perfil de cliente ideal (ICP) y los comportamientos que indican intención de compra: páginas visitadas, formularios enviados, emails abiertos, tiempo en la web, cargo del contacto. La IA combina esas señales y asigna una puntuación que actualiza en tiempo real.",
  },
  {
    q: "¿Qué es un funnel de ventas (embudo de ventas) y cómo se controla con un CRM con IA?",
    a: "El funnel de ventas, o embudo de ventas, es el recorrido que sigue un lead desde el primer contacto hasta el cierre: captación, cualificación, propuesta y negociación. Un CRM con IA mide cuántas oportunidades hay en cada etapa del embudo, cuánto tiempo llevan en ella y cuáles se han quedado paradas, y hace avanzar automáticamente las que cumplen las condiciones definidas. Con el lead scoring, el equipo sabe además qué leads tienen más probabilidad de cerrar. En Automatiza lo configuramos sobre el CRM que ya usas.",
  },
  {
    q: "¿Con qué herramientas se integra?",
    a: "Con más de 200 conectores: HubSpot, Salesforce, Pipedrive, Google Workspace, Slack, WhatsApp Business API, Mailchimp, Brevo, plataformas de facturación y ERPs. Si usas algo específico, pregúntanos.",
  },
  {
    q: "¿Cómo se automatiza el seguimiento comercial con un CRM?",
    a: "El seguimiento se automatiza definiendo reglas de comportamiento: si un lead abre el presupuesto, el comercial recibe un aviso. Si no responde en 72 horas, el sistema envía un email de seguimiento automático. Si vuelve a visitar la web, se reactiva la secuencia. El CRM con IA ejecuta estas reglas sin intervención manual y actualiza el estado de cada oportunidad en tiempo real.",
  },
  {
    q: "¿Qué tareas del proceso de ventas se pueden automatizar?",
    a: "Las más habituales: cualificación inicial de leads, asignación al comercial correcto, envío de propuestas, seguimiento de presupuestos sin respuesta, recordatorios de reunión, actualización del estado en el CRM tras cada interacción y generación de informes de pipeline. Las conversaciones de cierre y la construcción de confianza siguen siendo del equipo.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function CrmInteligente() {
  return (
    <>
      <Nav />
      <main>
        {/* BREADCRUMB */}
        <div className="wrap" style={{ paddingTop: "24px", paddingBottom: "0" }}>
          <nav aria-label="Breadcrumb" style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--muted)" }}>
            <Link href="/" style={{ color: "var(--muted)" }}>Inicio</Link>
            <span>›</span>
            <Link href="/servicios" style={{ color: "var(--muted)" }}>Servicios</Link>
            <span>›</span>
            <span style={{ color: "var(--ink)" }}>CRM inteligente</span>
          </nav>
        </div>

        {/* PAGE HERO */}
        <header className="page-hero">
          <div className="wrap">
            <span className="eyebrow">05 / CRM</span>
            <h1>CRM inteligente<br /><span className="serif">con IA.</span></h1>
            <p className="lede">
              Configuramos sistemas CRM con capas de inteligencia artificial para que tu equipo de ventas se centre en cerrar, no en administrar datos. Cada lead cualificado, cada seguimiento automatizado, cada oportunidad priorizada.
            </p>
            <div className="channels" style={{ marginTop: "32px" }}>
              <span className="chip"><span className="ind"></span>Lead scoring con IA</span>
              <span className="chip"><span className="ind"></span>Pipelines automáticos</span>
              <span className="chip"><span className="ind"></span>Seguimiento inteligente</span>
              <span className="chip"><span className="ind"></span>Forecasting</span>
              <span className="chip"><span className="ind"></span>+200 integraciones</span>
            </div>
          </div>
        </header>

        {/* RESPUESTA DIRECTA GEO */}
        <section className="svc-section">
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={{ fontSize: "clamp(24px,3vw,36px)", marginBottom: "16px" }}>¿Qué es un CRM con inteligencia artificial?</h2>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "var(--ink-2)" }}>
                Un CRM con IA es un sistema de gestión de clientes que prioriza y puntúa leads automáticamente según su perfil y comportamiento, avanza los pipelines sin intervención manual y activa secuencias de seguimiento en el momento exacto. A diferencia de un CRM tradicional — donde el equipo comercial introduce y consulta datos —, un CRM inteligente trabaja de forma activa: sugiere, automatiza y escala la capacidad del equipo sin aumentar la plantilla.
              </p>
            </div>
          </div>
        </section>

        {/* QUÉ INCLUYE */}
        <section className="svc-section">
          <div className="wrap">
            <div className="section-head">
              <h2>Qué incluye<br />el <span className="serif">servicio</span>.</h2>
              <p className="desc">Un CRM sin IA es un archivo. Con IA, es un sistema que trabaja por tu equipo comercial las 24 horas.</p>
            </div>
            <div className="feat-grid">
              {features.map((item) => (
                <div key={item.t} className="feat">
                  <div className="ico">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M4 9h16M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: "17px" }}>{item.t}</h3>
                  <p>{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTADOS */}
        <section className="svc-section dark">
          <div className="wrap">
            <div className="section-head">
              <h2 style={{ color: "var(--paper)" }}>Resultados<br /><span className="serif">que puedes esperar.</span></h2>
              <p className="desc" style={{ color: "#B8B6AE" }}>Basados en proyectos reales de implantación de CRM con IA en empresas de servicios B2B.</p>
            </div>
            <div className="stat-row">
              <div className="stat"><div className="v">+40<span className="ac">%</span></div><div className="l">Tasa de conversión media de leads a clientes</div></div>
              <div className="stat"><div className="v">−60<span className="ac">%</span></div><div className="l">Tiempo dedicado a tareas administrativas en CRM</div></div>
              <div className="stat"><div className="v">3×</div><div className="l">Más oportunidades gestionadas por comercial sin ampliar plantilla</div></div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="svc-section faq" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <div className="faq-grid">
              <div className="sticky-info">
                <span className="eyebrow">Preguntas frecuentes</span>
                <h2 style={{ marginTop: "20px" }}>Lo que nos<br />suelen <span className="serif">preguntar.</span></h2>
                <p style={{ marginTop: "20px", fontSize: "15px", color: "var(--ink-2)", lineHeight: "1.55" }}>
                  ¿No encuentras tu pregunta? <Link href="/contacto" style={{ color: "var(--ink)", textDecoration: "underline" }}>Escríbenos directamente.</Link>
                </p>
              </div>
              <div className="faq-list">
                {faqs.map((faq) => (
                  <details key={faq.q}>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ENLACES INTERNOS */}
        <section className="svc-section" style={{ padding: "64px 0" }}>
          <div className="wrap">
            <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", marginBottom: "32px" }}>Aliméntalo con agentes<br />que <span className="serif">cualifican</span>.</h2>
            <div className="svc-grid-2">
              <div style={{ padding: "28px", background: "var(--paper)", border: "1px solid var(--line-soft)", borderRadius: "var(--r-lg)" }}>
                <div style={{ fontFamily: "'Geist Mono'", fontSize: "11px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>Agentes conversacionales y de voz</div>
                <p style={{ fontSize: "15px", lineHeight: "1.55", marginBottom: "20px" }}>Un agente que atiende a tus leads por WhatsApp o teléfono y alimenta el CRM automáticamente con cada interacción.</p>
                <Link href="/servicios/agentes-de-voz" style={{ fontSize: "14px", fontWeight: "500", color: "var(--accent)" }}>
                  Ver agentes de voz →
                </Link>
              </div>
              <div style={{ padding: "28px", background: "var(--paper)", border: "1px solid var(--line-soft)", borderRadius: "var(--r-lg)" }}>
                <div style={{ fontFamily: "'Geist Mono'", fontSize: "11px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>Caso real</div>
                <p style={{ fontSize: "15px", lineHeight: "1.55", marginBottom: "20px" }}>Inmobiliaria: sistema que cualifica leads, actualiza el CRM y agenda visitas sin intervención humana.</p>
                <Link href="/casos" style={{ fontSize: "14px", fontWeight: "500", color: "var(--accent)" }}>
                  Ver caso real →
                </Link>
              </div>
            </div>
            <div style={{ marginTop: "48px", paddingTop: "40px", borderTop: "1px solid var(--line-soft)" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Por sector</h3>
              <p style={{ fontSize: "15px", lineHeight: "1.6", color: "var(--ink-2)", marginBottom: "20px", maxWidth: "620px" }}>
                Cada sector mide y prioriza sus oportunidades de forma distinta. Así se aplica el CRM en cada uno:
              </p>
              <div className="filters" style={{ marginTop: "0" }}>
                <Link href="/sectores/administracion-de-fincas" className="filter">Administradoras de fincas</Link>
                <Link href="/sectores/inmobiliarias" className="filter">Inmobiliarias</Link>
                <Link href="/sectores/bufetes-abogados" className="filter">Bufetes y despachos</Link>
                <Link href="/sectores/clinicas-centros-salud" className="filter">Clínicas y centros de salud</Link>
                <Link href="/sectores/empresas-mantenimiento" className="filter">Empresas de mantenimiento</Link>
              </div>
            </div>

            <div style={{ marginTop: "32px" }}>
              <Link href="/servicios" style={{ fontSize: "14px", color: "var(--ink-2)" }}>
                ← Volver a todos los servicios
              </Link>
            </div>
          </div>
        </section>

        {/* AUTOMATIZAR SEGUIMIENTO */}
        <section className="svc-section" style={{ padding: "80px 0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", marginBottom: "20px" }}>Automatizar el seguimiento<br />de leads y las ventas</h2>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "var(--ink-2)", marginBottom: "24px" }}>
                Automatizar el seguimiento comercial no significa quitar al equipo de ventas del proceso — significa que nunca se les escape un lead por falta de tiempo. Un CRM con IA activa los seguimientos en el momento exacto según el comportamiento del lead: cuando abre un email, cuando vuelve a visitar la web, cuando pasa un plazo sin responder. El equipo interviene cuando el contexto lo pide, no cuando alguien se acuerda.
              </p>
              <Link href="/automatizacion-empresas-con-ia" style={{ fontSize: "14px", color: "var(--accent)", fontWeight: "500" }}>
                Guía completa: cómo automatizar tu empresa con IA →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="cta-final">
          <div className="wrap">
            <span className="eyebrow" style={{ color: "#B8B6AE" }}>¿Tu equipo pierde tiempo administrando el CRM?</span>
            <h2 style={{ marginTop: "24px" }}>Reserva 30 minutos.<br /><span className="serif">Sin compromiso.</span></h2>
            <p>Te decimos por dónde empezaríamos con tu equipo comercial y qué resultado puedes esperar.</p>
            <div className="row">
              <Link href="/contacto" className="btn btn-primary">
                Reservar 30 minutos
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </Link>
              <Link href="/casos" className="btn btn-secondary">Ver casos reales</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
