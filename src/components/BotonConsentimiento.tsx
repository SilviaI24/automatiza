"use client";

import { useSyncExternalStore } from "react";
import {
  Consentimiento,
  DESCONOCIDO,
  instantaneaServidor,
  leerConsentimiento,
  revocarConsentimiento,
  suscribirse,
} from "@/lib/consent";

const ETIQUETA: Record<Consentimiento, string> = {
  aceptado: "Ahora mismo has aceptado la cookie de analítica.",
  rechazado: "Ahora mismo has rechazado la cookie de analítica.",
};

/**
 * Estado actual del consentimiento y botón para retirarlo.
 *
 * El RGPD exige que retirarlo sea tan fácil como darlo. Vive en /cookies, que
 * está enlazada desde el footer de todas las páginas y desde el propio banner.
 *
 * Mientras la lectura vale DESCONOCIDO no se pinta nada: afirmar un estado
 * que aún no se ha leído sería mentirle al usuario sobre sus propios datos.
 */
export default function BotonConsentimiento() {
  const estado = useSyncExternalStore(suscribirse, leerConsentimiento, instantaneaServidor);

  if (estado === DESCONOCIDO) return null;

  return (
    <div className="consent-estado">
      <p>{estado ? ETIQUETA[estado] : "Todavía no has elegido. El banner te lo preguntará."}</p>
      {estado && (
        <button type="button" className="btn btn-secondary" onClick={revocarConsentimiento}>
          Cambiar mi elección
        </button>
      )}
    </div>
  );
}
