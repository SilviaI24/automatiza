import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

const BASE = "https://www.automatizatuempresa.com";
const URL_GUIA = `${BASE}/automatizar-despacho-de-abogados`;
const URL_SECTOR = `${BASE}/sectores/bufetes-abogados`;
const ORG = { "@id": `${BASE}/#organization` };

export const metadata: Metadata = {
  title: "Cómo automatizar un despacho de abogados",
  description:
    "Qué automatizar primero en un despacho, qué dejar siempre al abogado y qué preguntar sobre confidencialidad y RGPD antes de dar acceso a ningún sistema.",
  alternates: { canonical: URL_GUIA },
  openGraph: {
    title: "Cómo automatizar un despacho de abogados | Automatiza tu Empresa",
    description:
      "Por dónde empezar, qué no automatizar nunca y qué preguntar sobre secreto profesional y RGPD. Guía práctica para despachos.",
    url: URL_GUIA,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cómo automatizar un despacho de abogados",
    description: "Qué automatizar primero, qué dejar al abogado y qué preguntar sobre RGPD.",
    images: ["/og.png"],
  },
};

const faqs = [
  {
    q: "¿Qué es lo primero que conviene automatizar en un despacho de abogados?",
    a: "La recogida y el filtrado de consultas entrantes, y justo después el seguimiento de presupuestos. Son las dos tareas con más repetición y menos riesgo: no implican criterio jurídico y cualquier error se detecta en horas, no en meses. El onboarding del cliente (hoja de encargo, documentación, expediente) va en tercer lugar.",
  },
  {
    q: "¿Se puede usar IA en un despacho sin vulnerar el secreto profesional?",
    a: "Sí, si se decide con criterio qué datos entran en cada sistema y bajo qué condiciones. El secreto profesional y el RGPD no prohíben usar herramientas externas, pero exigen saber dónde se tratan los datos, si se usan para entrenar modelos, qué subencargados intervienen y que exista un contrato de encargado de tratamiento. Más abajo tienes la lista de preguntas para exigírselas a cualquier proveedor.",
  },
  {
    q: "¿Puede un agente de IA dar asesoramiento jurídico a un cliente potencial?",
    a: "No debería. Su función es recoger la consulta, identificar el área y los datos básicos, y derivar al abogado que corresponda. Cualquier valoración sobre el fondo del asunto, sus posibilidades o su coste definitivo es criterio jurídico y se reserva al abogado.",
  },
  {
    q: "¿Hay que avisar al cliente de que está hablando con una IA?",
    a: "Sí. El Reglamento europeo de IA obliga a informar a las personas de que interactúan con un sistema de IA, salvo que sea evidente por el contexto. Aunque no existiera esa obligación, es la práctica correcta con quien te confía un asunto legal. Consulta con tu asesor las fechas de aplicación concretas.",
  },
  {
    q: "¿Cuánto cuesta automatizar un despacho?",
    a: "Depende de qué se automatice. Un recordatorio de presupuestos sin respuesta es un flujo sencillo; un agente que atiende consultas y se integra con tu gestor de expedientes es un proyecto mayor. No publicamos precios de proyecto porque cambian demasiado de un despacho a otro: en la sesión de 30 minutos damos una estimación orientativa sobre tu caso.",
  },
];

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${URL_GUIA}#article`,
    headline: "Cómo automatizar un despacho de abogados: guía práctica",
    description:
      "Qué automatizar primero en un despacho, qué dejar siempre al abogado y qué preguntar sobre confidencialidad y RGPD.",
    inLanguage: "es-ES",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    about: "Automatización de despachos de abogados",
    author: ORG,
    publisher: ORG,
    mainEntityOfPage: URL_GUIA,
    isPartOf: { "@id": `${BASE}/#website` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
      { "@type": "ListItem", position: 2, name: "Bufetes y despachos", item: URL_SECTOR },
      { "@type": "ListItem", position: 3, name: "Cómo automatizar un despacho", item: URL_GUIA },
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

const pasos = [
  {
    n: "01",
    t: "Recogida y filtrado de consultas",
    d: "Un formulario, WhatsApp o llamada que recoge el área, la urgencia y los datos básicos, y deriva lo que queda fuera de tu práctica. No opina sobre el fondo. Durante las primeras semanas, un humano revisa también lo descartado.",
  },
  {
    n: "02",
    t: "Seguimiento de presupuestos",
    d: "Recordatorios a los presupuestos y hojas de encargo sin respuesta. Es lo más barato de montar y casi nunca necesita IA: basta un flujo con reglas simples.",
  },
  {
    n: "03",
    t: "Onboarding tras aceptar el asunto",
    d: "Hoja de encargo para firma electrónica, lista de documentación según el tipo de asunto, carpeta del expediente y asignación al abogado responsable.",
  },
  {
    n: "04",
    t: "Recordatorios y estado del expediente",
    d: "Avisos internos de tareas pendientes y vista única del estado de cada asunto. Ojo: los plazos procesales críticos nunca deben depender solo de un automatismo.",
  },
  {
    n: "05",
    t: "Informe de captación",
    d: "Consultas por área y por mes, porcentaje que acaba en cliente y tiempo hasta la primera respuesta. Es lo que permite decidir en qué especializarse y dónde invertir en captación.",
  },
];

const noAutomatizar = [
  "El análisis del caso, la estrategia y la valoración de posibilidades.",
  "La redacción de escritos sin revisión íntegra del abogado.",
  "Los plazos procesales como única salvaguarda: un aviso automático complementa a la agenda del despacho, no la sustituye.",
  "La comunicación de decisiones difíciles o de malas noticias al cliente.",
];

const preguntasProveedor = [
  "¿Dónde se alojan y se tratan los datos, y qué subencargados intervienen?",
  "¿Se usan los datos del despacho o de sus clientes para entrenar modelos? Debe constar por escrito que no.",
  "¿Hay contrato de encargado de tratamiento (art. 28 RGPD) y qué dice?",
  "¿Quién puede ver qué? Acceso por roles y registro de quién consulta cada dato.",
  "¿Cuánto tiempo se conservan las conversaciones y cómo se borran?",
  "¿Se informa al cliente de que habla con una IA desde el primer mensaje?",
];

const p = { fontSize: "16px", lineHeight: "1.65", color: "var(--ink-2)", marginBottom: "20px" } as const;
const h2s = { fontSize: "clamp(28px,3.5vw,44px)", marginBottom: "24px" } as const;
const li = { fontSize: "16px", lineHeight: "1.6", color: "var(--ink-2)", marginBottom: "10px" } as const;

export default function GuiaDespachoPage() {
  return (
    <>
      <Nav />
      <main>
        <div className="wrap" style={{ paddingTop: "24px", paddingBottom: "0" }}>
          <nav aria-label="Breadcrumb" style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--muted)" }}>
            <Link href="/" style={{ color: "var(--muted)" }}>Inicio</Link>
            <span>›</span>
            <Link href="/sectores/bufetes-abogados" style={{ color: "var(--muted)" }}>Bufetes y despachos</Link>
            <span>›</span>
            <span style={{ color: "var(--ink)" }}>Cómo automatizar un despacho</span>
          </nav>
        </div>

        <header className="page-hero">
          <div className="wrap">
            <span className="eyebrow">Guía · Despachos de abogados</span>
            <h1>Cómo automatizar un <span className="serif">despacho</span>.</h1>
            <p className="lede">
              Un despacho se automatiza empezando por la gestión que rodea al trabajo jurídico, nunca por el trabajo jurídico en sí: recoger y filtrar consultas, hacer seguimiento de presupuestos, abrir el expediente y pedir la documentación. Esta guía explica en qué orden hacerlo, qué queda siempre en manos del abogado y qué preguntar sobre confidencialidad antes de dar acceso a ningún sistema.
            </p>
            <p style={{ marginTop: "20px", fontSize: "13px", color: "var(--muted)" }}>
              Actualizado el 8 de diciembre de 2026 · Automatiza tu Empresa, Gijón
            </p>
          </div>
        </header>

        <section className="svc-section" style={{ padding: "80px 0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={h2s}>Antes de tocar nada: mide una semana</h2>
              <p style={p}>
                La mayoría de los despachos no sabe cuántas consultas entran, cuántas no encajan con su práctica ni cuántas horas se van en gestión. Sin esos tres números no se puede decidir qué automatizar ni comprobar después si ha servido.
              </p>
              <p style={p}>
                Durante una semana, apunta cada consulta que llega (por qué canal, de qué área, si encaja o no y quién la gestionó) y cuánto tiempo costó. Con eso ya sabes si tu problema es el filtrado, el seguimiento o el alta de clientes. No hace falta herramienta alguna: vale una hoja de cálculo.
              </p>
            </div>
          </div>
        </section>

        <section className="svc-section" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Orden recomendado</span>
                <h2 style={{ marginTop: "18px" }}>Qué automatizar<br /><span className="serif">primero</span>.</h2>
              </div>
              <p className="desc">Ordenado de menos a más riesgo y de más a menos repetición. Empieza por el primero que te duela y no avances al siguiente hasta que el anterior funcione.</p>
            </div>
            <div className="process-grid" style={{ marginTop: "48px", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))" }}>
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
              <h2 style={h2s}>Lo que no se automatiza</h2>
              <p style={p}>
                La frontera es sencilla: todo lo que requiere la titulación, la experiencia o la responsabilidad del abogado se queda con el abogado. Una herramienta puede preparar el terreno, pero no decide.
              </p>
              <ul style={{ paddingLeft: "20px", marginBottom: "20px" }}>
                {noAutomatizar.map((t) => (
                  <li key={t} style={li}>{t}</li>
                ))}
              </ul>
              <h2 style={{ ...h2s, marginTop: "56px" }}>¿Hace falta IA o basta un flujo simple?</h2>
              <p style={p}>
                Muchas veces basta un flujo con reglas: un recordatorio, una firma electrónica, una carpeta que se crea sola. La IA aporta cuando hay texto libre que interpretar, como una consulta escrita por un cliente que hay que clasificar por área. Poner un agente donde bastaba una regla añade coste y fallos posibles sin ganar nada. Puedes ver los niveles en la{" "}
                <Link href="/automatizacion-empresas-con-ia" style={{ color: "var(--accent)", fontWeight: 500 }}>guía general de automatización con IA</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="svc-section dark">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow" style={{ color: "#B8B6AE" }}>Confidencialidad y RGPD</span>
                <h2 style={{ marginTop: "18px", color: "var(--paper)" }}>Seis preguntas<br /><span className="serif">para el proveedor</span>.</h2>
              </div>
              <p className="desc" style={{ color: "#B8B6AE" }}>El secreto profesional no impide usar herramientas externas, pero te obliga a saber qué pasa con cada dato. Exige respuesta escrita a estas preguntas a cualquier proveedor.</p>
            </div>
            <div className="process-grid process-grid-3" style={{ marginTop: "48px" }}>
              {preguntasProveedor.map((q, i) => (
                <div key={q} className="step">
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <p>{q}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: "32px", fontSize: "14px", color: "#B8B6AE", maxWidth: "720px" }}>
              Esto es información general, no asesoramiento jurídico. Valida las condiciones concretas con tu delegado de protección de datos o tu asesor.
            </p>
          </div>
        </section>

        <section className="svc-section" style={{ padding: "80px 0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "720px" }}>
              <h2 style={h2s}>Cuánto cuesta y cuánto tarda</h2>
              <p style={p}>
                Depende de qué se automatice, y por eso no publicamos precios de proyecto. Un recordatorio de presupuestos puede estar funcionando en días; un agente que atiende consultas y se integra con tu gestor de expedientes lleva semanas. Antes de construir nada hacemos un diagnóstico de procesos, y su resultado es una hoja de ruta priorizada que puedes ejecutar con nosotros o sin nosotros.
              </p>
              <p style={p}>
                Si quieres una estimación sobre tu caso, la damos en una sesión de 30 minutos sin compromiso.
              </p>
            </div>
          </div>
        </section>

        <section className="svc-section faq" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <div className="faq-grid">
              <div className="sticky-info">
                <span className="eyebrow">Preguntas frecuentes</span>
                <h2 style={{ marginTop: "20px" }}>Lo que nos<br />suelen <span className="serif">preguntar.</span></h2>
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

        <section className="cta-final">
          <div className="wrap">
            <span className="eyebrow" style={{ color: "#B8B6AE" }}>¿Por dónde empezaría tu despacho?</span>
            <h2 style={{ marginTop: "24px" }}>30 minutos para<br /><span className="serif">ordenar el camino.</span></h2>
            <p>Nos cuentas cómo entra una consulta nueva y qué pasa hasta que se convierte en cliente. Te decimos qué automatizar primero y qué no.</p>
            <div className="row">
              <Link href="/contacto" className="btn btn-primary">
                Reservar 30 minutos
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </Link>
              <Link href="/sectores/bufetes-abogados" className="btn btn-secondary">Solución para despachos →</Link>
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
