/**
 * Consentimiento de cookies — Consent Mode v2 de Google.
 *
 * La web solo carga un tercero: GA4. Por eso el banner tiene una sola
 * decisión (analítica sí / analítica no) en vez de categorías. Las señales
 * publicitarias existen porque Consent Mode v2 obliga a declararlas, pero se
 * quedan en "denied" siempre: aquí no hay Google Ads ni remarketing. Si algún
 * día los hay, harán falta dos categorías en el banner — conceder ad_storage
 * con el "sí" de analítica sería recoger más de lo que se pidió.
 */

export const CLAVE_CONSENTIMIENTO = "atu-cookies-v1";
export const EVENTO_CONSENTIMIENTO = "atu:consentimiento";

export type Consentimiento = "aceptado" | "rechazado";

/**
 * Lee la elección guardada.
 *
 * Devuelve null si no hay ninguna, y también si el navegador bloquea
 * localStorage (modo privado, cookies de sitio desactivadas). En ese caso el
 * banner se muestra otra vez, que es el lado seguro del error: preferimos
 * volver a preguntar antes que asumir un "sí" que nadie dio.
 */
export function leerConsentimiento(): Consentimiento | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CLAVE_CONSENTIMIENTO);
    return v === "aceptado" || v === "rechazado" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Aplica la decisión: la guarda, se la comunica a Google y avisa a la UI.
 *
 * El orden importa poco para Google —`consent update` se encola en dataLayer
 * aunque gtag.js aún no haya cargado— pero sí para el usuario: el banner
 * desaparece con el evento, no esperando a nada de red.
 */
export function guardarConsentimiento(valor: Consentimiento) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLAVE_CONSENTIMIENTO, valor);
  } catch {
    // Sin almacenamiento la elección solo dura esta pestaña. Se aplica igual.
  }
  window.gtag?.("consent", "update", {
    analytics_storage: valor === "aceptado" ? "granted" : "denied",
  });
  window.dispatchEvent(new CustomEvent(EVENTO_CONSENTIMIENTO, { detail: valor }));
}

/**
 * Retira el consentimiento y vuelve a preguntar.
 *
 * El RGPD exige que retirarlo sea tan fácil como darlo, así que esto está
 * enlazado desde /cookies. Borrar la clave hace reaparecer el banner.
 */
export function revocarConsentimiento() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CLAVE_CONSENTIMIENTO);
  } catch {
    // Si no se pudo guardar, tampoco hay nada que borrar.
  }
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  window.dispatchEvent(new CustomEvent(EVENTO_CONSENTIMIENTO, { detail: null }));
}

/**
 * Valor que se lee antes de saber nada: durante el render en servidor y en el
 * primer paso de hidratación. No es "no ha elegido" — es "todavía no lo he
 * mirado". La diferencia importa: si se confundieran, el banner saldría en el
 * HTML estático y parpadearía en cada carga a quien ya eligió.
 */
export const DESCONOCIDO = "desconocido";

export type Lectura = Consentimiento | null | typeof DESCONOCIDO;

/** Instantánea para el servidor. Siempre la misma referencia. */
export function instantaneaServidor(): Lectura {
  return DESCONOCIDO;
}

/**
 * Suscripción para useSyncExternalStore.
 *
 * Escucha el evento propio (misma pestaña) y `storage` (otras pestañas): si
 * alguien retira el consentimiento en una pestaña, las demás se enteran.
 */
export function suscribirse(alCambiar: () => void): () => void {
  window.addEventListener(EVENTO_CONSENTIMIENTO, alCambiar);
  window.addEventListener("storage", alCambiar);
  return () => {
    window.removeEventListener(EVENTO_CONSENTIMIENTO, alCambiar);
    window.removeEventListener("storage", alCambiar);
  };
}
