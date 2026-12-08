import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Agencia de automatización con IA en Asturias | Automatiza" },
  description: "Agencia de automatización con IA en Gijón, Asturias: agentes de voz, automatización de procesos y CRM con IA, con trato directo con quien diseña tu proyecto.",
  openGraph: {
    title: "Agencia de automatización con IA en Asturias | Automatiza tu Empresa",
    description: "Agencia de automatización con IA en Gijón, Asturias: agentes de voz, automatización de procesos y CRM con IA, con trato directo con quien diseña tu proyecto.",
    url: "https://www.automatizatuempresa.com/nosotros",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agencia de automatización con IA en Asturias | Automatiza tu Empresa",
    description: "Agencia de automatización con IA en Gijón, Asturias. Trato directo con quien diseña tu proyecto.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: "https://www.automatizatuempresa.com/nosotros",
  },
};

const socios = [
  {
    nombre: "David Jiménez",
    linkedin: "https://www.linkedin.com/in/david-jimenez-automatizacion/",
    rol: "Agentes IA, automatización y la arquitectura de los sistemas.",
    tags: ["Agentes IA", "Automatización", "Arquitectura", "Customer Journey"],
    foto: "/assets/David.jpeg",
    iniciales: "DJ",
  },
  {
    nombre: "Danna Andrade",
    linkedin: "https://www.linkedin.com/in/danna-automatizacion/",
    rol: "Diagnóstico de procesos, optimización operativa y CRM.",
    tags: ["Diagnóstico de procesos", "Optimización operativa", "CRM"],
    foto: "/assets/Danna.png",
    iniciales: "DA",
  },
];

const servicios = [
  { href: "/servicios/agentes-de-voz", t: "Agentes de voz y conversacionales", d: "Atienden, cualifican y resuelven por teléfono, WhatsApp y chat." },
  { href: "/servicios/automatizacion-de-procesos", t: "Automatización de procesos", d: "Flujos que conectan tus herramientas: leads, onboarding, facturación y reportes sin trabajo manual." },
  { href: "/servicios/crm-inteligente", t: "CRM inteligente con IA", d: "Seguimiento comercial y pipelines que avanzan solos, para que tu equipo cierre en vez de administrar datos." },
  { href: "/servicios/formacion-ia-empresas", t: "Formación en IA para equipos", d: "Taller presencial sobre las tareas de tu equipo, con flujos suyos ya funcionando." },
];

/**
 * Preguntas de intencion local. Cada respuesta esta tomada del texto que ya
 * existe mas abajo en la pagina: ninguna afirma nada que no estuviera dicho.
 */
const faqs = [
  {
    q: "¿Dónde estáis?",
    a: "En Gijón, Asturias. Trabajamos principalmente aquí y, en los proyectos que lo merecen, nos desplazamos o trabajamos online con empresas de toda España.",
  },
  {
    q: "¿Trabajáis solo con empresas de Asturias?",
    a: "No. Nuestra base y la mayor parte del trabajo presencial están en Asturias, pero en los proyectos que merecen la pena nos desplazamos o los gestionamos online, para empresas de toda España.",
  },
  {
    q: "¿Sois una agencia de IA o una consultora de automatización?",
    a: "Las dos cosas. Somos una agencia de IA en Gijón, Asturias, y lo que entregamos son sistemas que funcionan: agentes conversacionales y de voz, automatización de procesos y CRM con capas de IA. También formamos al equipo que los va a usar, porque un sistema que nadie sabe usar no sirve de nada.",
  },
  {
    q: "¿Con quién hablo si os contrato?",
    a: "Con quien diseña tu sistema, desde la primera llamada. No te pasamos de un comercial a un gestor de cuenta ni te hacemos explicar otra vez lo que ya contaste.",
  },
  {
    q: "¿Qué pasa si mi proyecto no encaja con vosotros?",
    a: "Te lo decimos en el diagnóstico y te ahorramos el presupuesto. Preferimos no hacer un proyecto que construir algo inútil.",
  },
];

export default function Nosotros() {
  return (
    <>
      <Nav />
      <main>
        <header className="page-hero">
          <div className="wrap">
            <span className="eyebrow">Nosotros · Gijón, Asturias</span>
            <h1>Agencia de automatización<br />con IA en Asturias.<br />Detrás, <span className="serif">personas</span>.</h1>
            <p className="lede">
              Somos una agencia de automatización con IA con base en Gijón, Asturias, y
              trabajamos principalmente en Asturias y, en los proyectos que lo merecen, para empresas de toda España. Venimos del marketing digital. Eso nos dio algo que la mayoría de equipos técnicos no tienen: entender el negocio antes de tocar una línea de código. Cuando sumamos esa visión a la capa de automatización e IA, el resultado es distinto — sistemas que encajan con cómo funciona realmente una empresa, no con cómo debería funcionar en teoría.
            </p>

            <div className="row" style={{ marginTop: "36px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link href="/contacto" className="btn btn-primary">
                Reservar 30 min
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </Link>
              <Link href="/casos" className="btn btn-secondary">Ver casos</Link>
            </div>
          </div>
        </header>

        {/* SERVICIOS: resumen que enlaza, no copia de /servicios */}
        <section className="svc-section" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <span className="eyebrow">Qué hacemos</span>
            <h2 style={{ marginTop: "20px", fontSize: "clamp(32px,4vw,52px)" }}>
              Sistemas que funcionan,<br /><span className="serif">no demos.</span>
            </h2>
            <div className="svc-cards-home svc-cards-4">
              {servicios.map((x) => (
                <Link key={x.href} href={x.href} className="svc-card-home">
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                  <span className="svc-card-link">Ver servicio →</span>
                </Link>
              ))}
            </div>
            <p style={{ marginTop: "28px", fontSize: "15px", color: "var(--ink-2)" }}>
              Trabajamos sobre todo con <Link href="/sectores" style={{ color: "var(--ink)", textDecoration: "underline" }}>administraciones de fincas, inmobiliarias, despachos, clínicas y empresas de mantenimiento</Link>. Más sobre lo que hacemos desde Gijón: <Link href="/agencia-automatizacion-asturias" style={{ color: "var(--ink)", textDecoration: "underline" }}>agencia de automatización e inteligencia artificial en Asturias</Link>.
            </p>
          </div>
        </section>

        {/* CÓMO TRABAJAMOS */}
        <section className="svc-section">
          <div className="wrap">
            <div style={{ maxWidth: "760px" }}>
              <span className="eyebrow">Cómo trabajamos</span>
              <h2 style={{ marginTop: "20px", fontSize: "clamp(32px,4vw,52px)", marginBottom: "28px" }}>
                Hablas con quien diseña <span className="serif">tu sistema.</span>
              </h2>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "var(--ink-2)", marginBottom: "20px" }}>
                Quien te atiende en la primera llamada es quien diseña el sistema y lleva el
                proyecto de principio a fin — sin pasar por un comercial ni un gestor de
                cuenta, y sin explicar otra vez lo que ya contaste.
              </p>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "var(--ink-2)" }}>
                Somos selectivos con los proyectos que aceptamos para mantener un trabajo a
                medida. Si en el
                diagnóstico vemos que lo tuyo no encaja, te lo decimos y te ahorramos el
                presupuesto.
              </p>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "var(--ink-2)", marginTop: "20px" }}>
                Trabajamos principalmente en Gijón y Asturias. En los proyectos que merecen la
                pena nos desplazamos o los gestionamos online, estén donde estén.
              </p>
            </div>
          </div>
        </section>

        {/* POR QUÉ EXISTE ESTO */}
        <section className="block process" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow" style={{ color: "#B8B6AE" }}>Nuestra forma de trabajar</span>
                <h2 style={{ marginTop: "18px", color: "var(--paper)" }}>
                  No vendemos herramientas.<br />
                  <span className="serif">Resolvemos operaciones.</span>
                </h2>
              </div>
              <p className="desc" style={{ color: "#B8B6AE" }}>
                Años trabajando en marketing digital nos enseñaron a ver el negocio completo: el customer journey, los cuellos de botella, dónde se pierde dinero y dónde se gana. La tecnología vino después — y esa combinación es lo que nos permite automatizar con criterio, no solo con código.
              </p>
            </div>

            <div className="process-grid process-grid-3" style={{ marginTop: "48px" }}>
              <div className="step">
                <span className="n">De dónde venimos</span>
                <h3>Marketing digital primero</h3>
                <p>Antes de automatizar procesos, aprendimos a leer negocios: qué mueve el crecimiento, cómo se comportan los clientes, dónde se rompe el journey. Eso cambia cómo se diseña un sistema.</p>
              </div>
              <div className="step">
                <span className="n">Qué nos diferencia</span>
                <h3>Visión de negocio + capa tech</h3>
                <p>No somos solo desarrolladores que automatizan tareas. Entendemos el funnel, la retención y el margen. Los sistemas que construimos sirven al negocio, no al revés.</p>
              </div>
              <div className="step step-last">
                <span className="n">Cómo trabajamos</span>
                <h3>Directos y sin rodeos</h3>
                <p>Si algo no va a funcionar, te lo decimos antes de empezar. Preferimos no hacer un proyecto que construir algo inútil.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PERSONAS */}
        <section style={{ padding: "80px 0" }}>
          <div className="wrap">
            <span className="eyebrow">Quiénes somos</span>
            <div className="socios-grid socios-compact">
              {socios.map((x) => (
                <div key={x.nombre} className="socio-card">
                  <div className="socio-foto">
                    {x.foto ? (
                      <Image
                        src={x.foto}
                        alt={`${x.nombre} — ${x.tags[0]} en Automatiza tu Empresa, Gijón`}
                        fill
                        sizes="160px"
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    ) : (
                      <div className="socio-placeholder">{x.iniciales}</div>
                    )}
                  </div>
                  <div className="socio-info">
                    <h2 className="socio-nombre">{x.nombre}</h2>
                    <p className="socio-rol">{x.rol}</p>
                    <div className="socio-tags">
                      {x.tags.map((t) => (
                        <span key={t} className="socio-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* {{PENDIENTE: testimonio con permiso del cliente. Hasta que exista, solo se enlaza a /casos.}} */}
            <p style={{ marginTop: "32px", fontSize: "16px", color: "var(--ink-2)" }}>
              Qué problema había y qué cambió en cada proyecto: <Link href="/casos" style={{ color: "var(--ink)", textDecoration: "underline" }}>ver los casos</Link>.
            </p>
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
                  ¿Tu caso es distinto? <Link href="/contacto" style={{ color: "var(--ink)", textDecoration: "underline" }}>Cuéntanoslo.</Link>
                </p>
              </div>
              <div className="faq-list">
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-final">
          <div className="wrap">
            <span className="eyebrow" style={{ color: "#B8B6AE" }}>¿Hablamos?</span>
            <h2 style={{ marginTop: "24px" }}>
              30 minutos para ver<br />si <span className="serif">tiene sentido.</span>
            </h2>
            <p>Sin propuestas de 80 páginas. Sin venta dura. Solo una conversación honesta sobre lo que podemos hacer juntos.</p>
            <div className="row">
              <Link href="/contacto" className="btn btn-primary">
                Reservar 30 minutos
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </Link>
              <Link href="/casos" className="btn btn-secondary">Ver casos reales</Link>
              <Link href="/servicios" className="btn btn-secondary">Ver servicios</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.automatizatuempresa.com" },
              { "@type": "ListItem", position: 2, name: "Quiénes somos", item: "https://www.automatizatuempresa.com/nosotros" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      {/* AboutPage apunta al LocalBusiness de layout.tsx, igual que ContactPage en /contacto. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": "https://www.automatizatuempresa.com/nosotros#webpage",
            url: "https://www.automatizatuempresa.com/nosotros",
            name: "Quiénes somos — Automatiza tu Empresa",
            isPartOf: { "@id": "https://www.automatizatuempresa.com/#website" },
            about: { "@id": "https://www.automatizatuempresa.com/#business" },
            mainEntity: { "@id": "https://www.automatizatuempresa.com/#business" },
          }),
        }}
      />
      {/*
        Las dos personas como entidades propias. Sin jobTitle: la pagina no
        atribuye cargos a nadie y no vamos a inventarlos aqui.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": socios.map((s) => ({
              "@type": "Person",
              "@id": `https://www.automatizatuempresa.com/nosotros#${s.iniciales.toLowerCase()}`,
              name: s.nombre,
              image: `https://www.automatizatuempresa.com${s.foto}`,
              knowsAbout: s.tags,
              ...(s.linkedin && { sameAs: [s.linkedin] }),
              worksFor: { "@id": "https://www.automatizatuempresa.com/#organization" },
              workLocation: {
                "@type": "Place",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Gijón",
                  addressRegion: "Asturias",
                  addressCountry: "ES",
                },
              },
            })),
          }),
        }}
      />
    </>
  );
}
