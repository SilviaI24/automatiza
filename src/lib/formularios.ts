/** Protecciones comunes de las rutas que envían correo (/api/contact y /api/diagnostico). */

export const MAX_CUERPO = 20_000;

// Límite por instancia, en memoria. shortcut: cada instancia serverless tiene su
// propio contador, así que frena el abuso casual, no un ataque distribuido;
// subir a Vercel Firewall (rate limit) o Upstash cuando haya volumen real.
const intentos = new Map<string, number[]>();

/** true si la clave aún puede pasar; false si ha agotado `max` en `ventanaMs`. */
export function permitir(clave: string, max: number, ventanaMs: number, ahora = Date.now()): boolean {
  const recientes = (intentos.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
  if (recientes.length >= max) {
    intentos.set(clave, recientes);
    return false;
  }
  recientes.push(ahora);
  intentos.set(clave, recientes);
  if (intentos.size > 5000) {
    for (const [k, v] of intentos) if (v.every((t) => ahora - t >= 86_400_000)) intentos.delete(k);
  }
  return true;
}

/** En Vercel `x-forwarded-for` lo fija la plataforma; en local es falsificable. */
export function ipDe(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0].trim() || headers.get("x-real-ip") || "desconocida";
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const emailValido = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 254 && EMAIL.test(v.trim());

const texto = (v: unknown, max: number, minimo = 0): string | null => {
  if (v === undefined || v === null || v === "") return minimo === 0 ? "" : null;
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t.length >= minimo && t.length <= max ? t : null;
};

export type DatosContacto = {
  name: string; company: string; email: string; phone: string; size: string;
  sector: string; msg: string; day: string; slot: string; checks: string[];
};

/** `ok: true` con los datos ya limpios, o el nombre del primer campo inválido. */
export function validarContacto(d: unknown): { ok: true; datos: DatosContacto } | { ok: false; campo: string } {
  if (!d || typeof d !== "object" || Array.isArray(d)) return { ok: false, campo: "cuerpo" };
  const x = d as Record<string, unknown>;
  const c = {
    name: texto(x.name, 100, 2), company: texto(x.company, 120, 1), phone: texto(x.phone, 30),
    size: texto(x.size, 40), sector: texto(x.sector, 60), msg: texto(x.msg, 5000),
    day: texto(x.day, 100), slot: texto(x.slot, 60),
  };
  for (const [campo, v] of Object.entries(c)) if (v === null) return { ok: false, campo };
  if (!emailValido(x.email)) return { ok: false, campo: "email" };
  const checks = x.checks === undefined ? [] : x.checks;
  if (!Array.isArray(checks) || checks.length > 10 || checks.some((i) => texto(i, 60, 1) === null))
    return { ok: false, campo: "checks" };
  return {
    ok: true,
    datos: { ...(c as Record<string, string>), email: (x.email as string).trim(), checks: checks.map((i) => (i as string).trim()) } as DatosContacto,
  };
}
