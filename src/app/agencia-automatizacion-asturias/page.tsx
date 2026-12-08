import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

const BASE = "https://www.automatizatuempresa.com";
const URL_PAGINA = `${BASE}/agencia-automatizacion-asturias`;
const TITULO = "Agencia de IA y automatización en Asturias | Automatiza";
const DESCRIPCION =
  "Agencia de automatización con IA en Gijón, Asturias: agentes de voz, procesos y CRM para empresas. Empieza con un diagnóstico de 30 minutos.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: URL_PAGINA },
  openGraph: {
    title: "Agencia de automatización e inteligencia artificial en Asturias | Automatiza tu Empresa",
    description: DESCRIPCION,
    url: URL_PAGINA,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agencia de IA y automatización en Asturias | Automatiza tu Empresa",
    description: "Agentes de voz, automatización de procesos y CRM con IA desde Gijón, Asturias.",
    images: ["/og.png"],
  },
};

const servicios = [
  {
    href: "/servicios/agentes-de-voz",
    t: "Agentes de voz y conversacionales",
    d: "Para despachos, clínicas y administraciones de fincas que no pueden atender el teléfono a todas horas: recogen la consulta, la clasifican y la pasan a quien corresponde.",
  },
  {
    href: "/servicios/automatizacion-de-procesos",
    t: "Automatización de procesos",
    d: "Conectamos las herramientas que ya usas (CRM, correo, facturación, calendario) para que dejen de pasarse datos a mano.",
  },
  {
    href: "/servicios/crm-inteligente",
    t: "CRM inteligente con IA",
    d: "Seguimiento comercial para equipos pequeños que hoy llevan los leads en hojas de cálculo. El sistema puntúa cada lead para que sepas a quién llamar primero y hace avanzar las oportunidades por el embudo de ventas, avisándote de las que llevan demasiado tiempo paradas.",
  },
  {
    href: "/servicios/formacion-ia-empresas",
    t: "Formación en IA para equipos",
    d: "Taller presencial de 3 horas sobre las tareas reales de tu equipo, en Asturias y Madrid.",
  },
];

// PENDIENTE (David): 2-3 datos locales reales que se puedan respaldar (sectores o zonas
// de Asturias, alianzas, eventos). No se inventan; añadir aquí cuando existan.

const problemas = [
  "Llamadas y consultas que se pierden fuera de horario.",
  "Leads sin priorizar: no sabes cuáles tienen más probabilidad de cerrar.",
  "Un embudo de ventas que no ves: no sabes en qué fase se paran las oportunidades.",
  "Información repetida en tres herramientas distintas.",
  "Un equipo que dedica horas a gestión en vez de a su trabajo.",
];

const pasos = [
  { n: "01", t: "Diagnóstico de 30 minutos", d: "Analizamos cómo funciona tu empresa y qué procesos consumen más tiempo." },
  { n: "02", t: "Hoja de ruta priorizada", d: "Los procesos a automatizar, ordenados por impacto. Es tuya, trabajes después con nosotros o no." },
  { n: "03", t: "Construcción y puesta en marcha", d: "Montamos el sistema sobre las herramientas que ya usas y lo dejamos funcionando." },
  { n: "04", t: "Seguimiento y mejora", d: "Revisamos cómo funciona una vez en marcha y lo ajustamos." },
];

const sectores = [
  { href: "/sectores/administracion-de-fincas", t: "Administración de fincas" },
  { href: "/sectores/inmobiliarias", t: "Inmobiliarias" },
  { href: "/sectores/bufetes-abogados", t: "Despachos de abogados" },
  { href: "/sectores/clinicas-centros-salud", t: "Clínicas y centros de salud" },
  { href: "/sectores/empresas-mantenimiento", t: "Empresas de mantenimiento" },
];

const socios = [
  { nombre: "David Jiménez", linkedin: "https://www.linkedin.com/in/david-jimenez-automatizacion/" },
  { nombre: "Danna Andrade", linkedin: "https://www.linkedin.com/in/danna-automatizacion/" },
];

const faqs = [
  {
    q: "¿Qué hace una agencia de automatización con IA?",
    a: "Una agencia de automatización con IA diseña y pone en marcha sistemas que hacen solos el trabajo repetitivo de una empresa: atender llamadas y consultas con un agente de voz, conectar herramientas para que no haya que copiar datos a mano, o ordenar el seguimiento comercial en un CRM. En Automatiza lo hacemos desde Gijón sobre las herramientas que tu empresa ya usa.",
  },
  {
    q: "¿Por dónde empieza una empresa que nunca ha automatizado nada?",
    a: "Por un diagnóstico de procesos. En 30 minutos analizamos cómo funciona tu empresa, detectamos qué procesos consumen más tiempo y los ordenamos por impacto en una hoja de ruta. Esa hoja de ruta es tuya, la construyas con Automatiza o no, y te permite empezar por lo que más rinde en lugar de automatizarlo todo a la vez.",
  },
  {
    q: "¿Trabajáis presencialmente en Asturias o todo es online?",
    a: "Trabajamos principalmente de forma presencial en Gijón y Asturias. En los proyectos que merecen la pena, nos desplazamos o los gestionamos online, estén donde estén.",
  },
  {
    q: "¿Qué tipo de empresas atendéis?",
    a: "Trabajamos sobre todo con administraciones de fincas, inmobiliarias, despachos de abogados, clínicas y empresas de mantenimiento, aunque el criterio no es el sector sino el proceso: si hay trabajo repetitivo que consume tiempo del equipo, probablemente se puede automatizar. Somos selectivos con los proyectos para mantener un trabajo a medida.",
  },
  {
    q: "¿Qué pasa con los datos de mi empresa?",
    a: "Antes de empezar definimos contigo qué datos entran en cada sistema y quién puede acceder a ellos. Los datos que nos facilitas a través de la web se tratan según nuestra política de privacidad.",
    enlace: { href: "/politica-de-privacidad", texto: "Política de privacidad →" },
  },
  {
    q: "¿Cuánto tarda y cuánto cuesta automatizar un proceso?",
    a: "Depende de qué se automatice: un recordatorio automático puede funcionar en días y un agente que atiende consultas y se integra con tus sistemas es un proyecto mayor. No publicamos precios de proyecto; damos una estimación orientativa sobre tu caso en la sesión de 30 minutos.",
  },
];

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL_PAGINA}#webpage`,
    url: URL_PAGINA,
    name: "Agencia de automatización e inteligencia artificial en Asturias",
    description: DESCRIPCION,
    inLanguage: "es-ES",
    isPartOf: { "@id": `${BASE}/#website` },
    about: { "@id": `${BASE}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
      { "@type": "ListItem", position: 2, name: "Agencia de automatización en Asturias", item: URL_PAGINA },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const p = { fontSize: "16px", lineHeight: "1.65", color: "var(--ink-2)", marginBottom: "20px" } as const;
const li = { fontSize: "16px", lineHeight: "1.6", color: "var(--ink-2)", marginBottom: "10px" } as const;
const flecha = (
  <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
);

export default function AgenciaAsturias() {
  return (
    <>
      <Nav />
      <main>
        <header className="page-hero">
          <div className="wrap">
            <span className="eyebrow">Gijón, Asturias</span>
            <h1 className="h1-largo">Agencia de automatización e inteligencia artificial en <span className="serif">Asturias</span>.</h1>
            <p className="lede">
              Diseñamos agentes de voz, automatización de procesos y CRM con IA para empresas. Trabajamos principalmente en Gijón y Asturias y, en los proyectos que lo merecen, nos desplazamos.
            </p>
            <div className="row" style={{ marginTop: "36px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link href="/contacto" className="btn btn-primary">
                Solicita un diagnóstico de 30 minutos
                {flecha}
              </Link>
              <Link href="/calculadora-automatizacion" className="btn btn-secondary">Calcula cuánto puede ahorrar tu empresa</Link>
            </div>
          </div>
        </header>

        <section className="svc-section" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <span className="eyebrow">Qué hacemos</span>
            <h2 style={{ marginTop: "20px", fontSize: "clamp(32px,4vw,52px)" }}>
              Cuatro servicios,<br /><span className="serif">un mismo método.</span>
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
          </div>
        </section>

        <section className="svc-section" style={{ padding: "80px 0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", marginBottom: "24px" }}>Problemas que resolvemos</h2>
              <ul style={{ paddingLeft: "20px" }}>
                {problemas.map((t) => (
                  <li key={t} style={li}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="svc-section" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Cómo trabajamos</span>
                <h2 style={{ marginTop: "18px" }}>Hablas con quien<br /><span className="serif">diseña tu sistema.</span></h2>
              </div>
              <p className="desc">Desde la primera llamada. Somos selectivos con los proyectos para mantener un trabajo a medida.</p>
            </div>
            <div className="process-grid" style={{ marginTop: "48px" }}>
              {pasos.map((s) => (
                <div key={s.n} className="step">
                  <span className="n">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="svc-section" style={{ padding: "80px 0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", marginBottom: "24px" }}>Dónde trabajamos</h2>
              <p style={p}>
                Nuestra base está en Gijón y trabajamos principalmente en Asturias. En los proyectos que merecen la pena, nos desplazamos.
              </p>
              {/* PENDIENTE (David): mencionar Oviedo y Avilés solo si se confirma que se desplazan allí. Sin páginas por ciudad. */}
              <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", margin: "40px 0 24px" }}>Sectores con los que trabajamos</h2>
              <p style={p}>
                {sectores.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && (i === sectores.length - 1 ? " y " : ", ")}
                    <Link href={s.href} style={{ color: "var(--ink)", textDecoration: "underline" }}>{s.t}</Link>
                  </span>
                ))}
                .
              </p>
            </div>
          </div>
        </section>

        <section className="svc-section" style={{ background: "var(--bg-2)", padding: "80px 0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={{ fontSize: "clamp(28px,3.5vw,44px)", marginBottom: "24px" }}>Cómo se ve el resultado</h2>
              <p style={p}>
                En <Link href="/casos" style={{ color: "var(--ink)", textDecoration: "underline" }}>la página de casos</Link> explicamos, para cada proyecto, el problema de partida y qué sistema montamos.
              </p>
              {/* PENDIENTE (David): caso o testimonio local con permiso del cliente. */}
              <p style={p}>
                Detrás de Automatiza estamos{" "}
                {socios.map((s, i) => (
                  <span key={s.linkedin}>
                    {i > 0 && " y "}
                    <a href={s.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", textDecoration: "underline" }}>{s.nombre}</a>
                  </span>
                ))}
                . Puedes ver quiénes somos en <Link href="/nosotros" style={{ color: "var(--ink)", textDecoration: "underline" }}>nuestra página de equipo</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="svc-section faq">
          <div className="wrap">
            <div className="faq-grid">
              <div className="sticky-info">
                <span className="eyebrow">Preguntas frecuentes</span>
                <h2 style={{ marginTop: "20px" }}>Automatizar con IA<br />en <span className="serif">Asturias.</span></h2>
              </div>
              <div className="faq-list">
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                    {f.enlace && (
                      <p><Link href={f.enlace.href} style={{ color: "var(--ink)", textDecoration: "underline" }}>{f.enlace.texto}</Link></p>
                    )}
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="cta-final">
          <div className="wrap">
            <span className="eyebrow" style={{ color: "#B8B6AE" }}>¿Hablamos?</span>
            <h2 style={{ marginTop: "24px" }}>30 minutos para ver<br />si <span className="serif">tiene sentido.</span></h2>
            <p>Nos cuentas cómo funciona tu empresa y te decimos qué automatizar primero y qué no.</p>
            <div className="row">
              <Link href="/contacto" className="btn btn-primary">
                Solicita un diagnóstico de 30 minutos
                {flecha}
              </Link>
              <Link href="/servicios" className="btn btn-secondary">Ver servicios</Link>
              <Link href="/casos" className="btn btn-secondary">Ver casos</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </>
  );
}
