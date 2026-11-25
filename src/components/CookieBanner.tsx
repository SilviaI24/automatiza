"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  DESCONOCIDO,
  guardarConsentimiento,
  instantaneaServidor,
  leerConsentimiento,
  suscribirse,
} from "@/lib/consent";

/**
 * Banner de consentimiento.
 *
 * Suscripción a un sistema externo (localStorage), que es justo para lo que
 * existe useSyncExternalStore: nada de useEffect + setState, ni error de
 * hidratación, y las pestañas abiertas se sincronizan solas.
 *
 * En servidor y durante la hidratación la lectura vale DESCONOCIDO y no se
 * pinta nada, así el banner no viaja en el HTML estático ni le parpadea a
 * quien ya eligió. Aparece un instante después de hidratar, solo a quien no
 * ha elegido.
 *
 * Las dos opciones usan el mismo botón a propósito: la guía de la AEPD pide
 * que rechazar sea tan visible y tan fácil como aceptar. Destacar "Aceptar"
 * es una decisión con consecuencias legales, no un retoque de estilo.
 */
export default function CookieBanner() {
  const estado = useSyncExternalStore(suscribirse, leerConsentimiento, instantaneaServidor);

  if (estado === DESCONOCIDO || estado !== null) return null;

  return (
    <aside className="cookie-banner" aria-label="Consentimiento de cookies">
      <p>
        Usamos Google Analytics para saber qué páginas sirven y cuáles no. Nada más:
        ni publicidad, ni perfilado, ni cesión de datos. Si dices que no, la web
        funciona exactamente igual.{" "}
        <Link href="/cookies">Ver la política de cookies</Link>.
      </p>
      <div className="cookie-banner-acciones">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => guardarConsentimiento("aceptado")}
        >
          Aceptar
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => guardarConsentimiento("rechazado")}
        >
          Rechazar
        </button>
      </div>
    </aside>
  );
}
