import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Agencia de automatización con IA en Asturias | Automatiza" },
  description: "Consultora de automatización con IA en Gijón, Asturias. Dos personas que diseñan y construyen los sistemas — hablas con quien hace el trabajo.",
  openGraph: {
    title: "Agencia de automatización con IA en Asturias | Automatiza tu Empresa",
    description: "Consultora de automatización con IA en Gijón, Asturias. Dos personas que diseñan y construyen los sistemas — hablas con quien hace el trabajo.",
    url: "https://www.automatizatuempresa.com/nosotros",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agencia de automatización con IA en Asturias | Automatiza tu Empresa",
    description: "Consultora de automatización con IA en Gijón, Asturias. Hablas con quien diseña y construye el sistema.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: "https://www.automatizatuempresa.com/nosotros",
  },
};

const socios = [
  {
    nombre: "David Jiménez",
    tags: ["Agentes IA", "Automatización", "Arquitectura", "Customer Journey"],
    foto: "/assets/David.jpeg",
    iniciales: "DJ",
  },
  {
    nombre: "Danna Andrade",
    tags: ["Diagnóstico de procesos", "Optimización operativa", "CRM"],
    foto: "/assets/Danna.png",
    iniciales: "DA",
  },
];

/**
 * Preguntas de intencion local. Cada respuesta esta tomada del texto que ya
 * existe mas abajo en la pagina: ninguna afirma nada que no estuviera dicho.
 */
const faqs = [
  {
    q: "¿Dónde estáis?",
    a: "En Gijón, Asturias. Somos dos personas y trabajamos desde aquí para empresas de toda España.",
  },
  {
    q: "¿Trabajáis solo con empresas de Asturias?",
    a: "No. Nos desplazamos cuando el proyecto lo pide, pero la mayor parte del trabajo es remoto. De nuestros clientes, unos están a veinte minutos y otros en Madrid o Valencia.",
  },
  {
    q: "¿Sois una agencia de IA o una consultora de automatización?",
    a: "Las dos cosas. Somos una agencia de IA en Gijón, Asturias, y lo que entregamos son sistemas que funcionan: agentes conversacionales y de voz, automatización de procesos y CRM con capas de IA. También formamos al equipo que los va a usar, porque un sistema que nadie sabe usar no sirve de nada.",
  },
  {
    q: "¿Con quién hablo si os contrato?",
    a: "Con quien diseña y construye el sistema. No hay comercial, ni gestor de cuenta, ni un equipo al que explicarle otra vez lo que ya contaste.",
  },
  {
    q: "¿Cuántas personas sois?",
    a: "Dos: David Jiménez y Danna Andrade. Es una agencia pequeña a propósito — no cogemos veinte proyectos a la vez.",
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
              trabajamos para empresas de toda España. Venimos del marketing digital. Eso nos dio algo que la mayoría de equipos técnicos no tienen: entender el negocio antes de tocar una línea de código. Cuando sumamos esa visión a la capa de automatización e IA, el resultado es distinto — sistemas que encajan con cómo funciona realmente una empresa, no con cómo debería funcionar en teoría.
            </p>

            {/*
              Indice, no seccion de venta. Quien llega aqui buscando proveedor
              —"agencia automatizacion asturias" es la consulta que mas clics
              trae a la web— se encontraba dos biografias antes de saber que
              vendemos. Esto va deliberadamente seco: tres destinos y una linea
              cada uno.
            */}
            <nav className="nosotros-indice" aria-label="Qué hacemos">
              <Link href="/servicios">
                <span className="ti">Servicios →</span>
                <span className="de">Agentes de voz y conversacionales, automatización de procesos, CRM con IA y formación.</span>
              </Link>
              <Link href="/sectores">
                <span className="ti">Sectores →</span>
                <span className="de">Administración de fincas, inmobiliarias, despachos, clínicas y mantenimiento.</span>
              </Link>
              <Link href="/casos">
                <span className="ti">Casos →</span>
                <span className="de">Tres proyectos reales: el problema de partida y lo que cambió.</span>
              </Link>
            </nav>
          </div>
        </header>

        {/* SOCIOS */}
        <section style={{ paddingBottom: "100px" }}>
          <div className="wrap">
            <div className="socios-grid">
              {socios.map((s) => (
                <div key={s.nombre} className="socio-card">
                  <div className="socio-foto">
                    {s.foto ? (
                      <Image
                        src={s.foto}
                        alt={`${s.nombre} — ${s.tags[0]} en Automatiza tu Empresa, Gijón`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 592px"
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    ) : (
                      <div className="socio-placeholder">{s.iniciales}</div>
                    )}
                  </div>
                  <div className="socio-info">
                    <h2 className="socio-nombre">{s.nombre}</h2>
                    <div className="socio-tags">
                      {s.tags.map((t) => (
                        <span key={t} className="socio-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AGENCIA PEQUEÑA */}
        <section className="svc-section" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "760px" }}>
              <span className="eyebrow">Cómo trabajamos</span>
              <h2 style={{ marginTop: "20px", fontSize: "clamp(32px,4vw,52px)", marginBottom: "28px" }}>
                Somos una agencia pequeña.<br /><span className="serif">A propósito.</span>
              </h2>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "var(--ink-2)", marginBottom: "20px" }}>
                Dos personas trabajando desde Gijón para empresas de toda España. Eso significa
                que quien te atiende en la primera llamada es quien diseña el sistema y quien lo
                construye — no hay comercial, ni gestor de cuenta, ni un equipo al que explicarle
                otra vez lo que ya contaste.
              </p>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "var(--ink-2)" }}>
                También significa que no cogemos veinte proyectos a la vez. Si en el diagnóstico
                vemos que lo tuyo no encaja con cómo trabajamos, te lo decimos y te ahorramos el
                presupuesto.
              </p>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "var(--ink-2)", marginTop: "20px" }}>
                Estamos en Asturias y nos desplazamos cuando el proyecto lo pide, pero la mayor
                parte del trabajo es remoto: de nuestros clientes, unos están a veinte minutos y
                otros en Madrid o Valencia.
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
