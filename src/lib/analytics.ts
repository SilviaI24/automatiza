type ParametrosEvento = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (comando: "event", nombre: string, parametros?: ParametrosEvento) => void;
  }
}

/**
 * Envía un evento a GA4.
 *
 * No hace nada si gtag todavía no ha cargado o si el navegador lo bloquea, así
 * que es seguro llamarla desde cualquier sitio sin comprobaciones previas.
 *
 * No se registran datos personales: solo el tipo de acción y la página desde la
 * que se produjo.
 */
export function track(nombre: string, parametros: ParametrosEvento = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", nombre, parametros);
}

/**
 * Registra un lead con el nombre que GA4 espera.
 *
 * Se envía ADEMÁS del evento propio (form_contacto_enviado,
 * diagnostico_enviado), nunca en su lugar: esos nombres acumulan datos desde
 * que se instaló la medición y renombrarlos partiría la serie histórica.
 *
 * El motivo de duplicar es que `generate_lead` está en la lista de eventos
 * recomendados de GA4. Un nombre propio obliga a configurar a mano cada
 * informe y no se puede importar a Google Ads como conversión; el recomendado
 * lo reconocen los informes nativos sin tocar nada.
 *
 * No lleva `value` ni `currency` a propósito: no sabemos cuánto vale un lead
 * y poner una cifra inventada contaminaría los informes de ingresos.
 *
 * Queda pendiente marcarlo como evento clave en la propiedad 402813474
 * (Administrar › Eventos). Hasta que eso se haga, se registra pero no cuenta
 * como conversión.
 */
export function trackLead(origen: "formulario_contacto" | "calculadora") {
  track("generate_lead", { origen });
}
