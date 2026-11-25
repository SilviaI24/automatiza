/**
 * Comprueba que el consentimiento sigue arrancando denegado.
 *
 *   npm run build && npm run verificar:consentimiento
 *
 * No lee el código fuente: extrae el script de consentimiento del HTML que
 * `next build` ha generado de verdad y lo ejecuta. Si alguien reordena el
 * layout, cambia la clave de localStorage o concede una señal publicitaria
 * sin querer, esto falla antes de que llegue a producción.
 *
 * Lo que protege no es una preferencia de estilo: medir sin consentimiento
 * previo incumple el RGPD y el art. 22.2 de la LSSI.
 */
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";

const HTML = process.argv[2] ?? ".next/server/app/index.html";
const CLAVE = "atu-cookies-v1";

let html;
try {
  html = readFileSync(HTML, "utf8");
} catch {
  console.error(`No se pudo leer ${HTML}. ¿Has ejecutado "npm run build" antes?`);
  process.exit(1);
}

const encontrado = html.match(
  /window\.dataLayer=window\.dataLayer\|\|\[\];function gtag[\s\S]*?catch\(e\)\{\}/
);
if (!encontrado) {
  console.error("No hay script de consentimiento en el HTML generado.");
  console.error("Alguien lo ha quitado del layout, o Consent Mode ya no se inicializa en línea.");
  process.exit(1);
}

/**
 * En un navegador `window` ES el objeto global, así que `window.dataLayer = []`
 * crea también el enlace global `dataLayer`. Sin esa identidad el sandbox no
 * reproduce el entorno real y el script parecería roto estando bien.
 */
function ejecutar({ guardado = null, bloqueado = false } = {}) {
  const store = guardado ? { [CLAVE]: guardado } : {};
  const sandbox = {
    localStorage: {
      getItem(k) {
        // Safari en privado y "bloquear cookies de sitio" lanzan al tocarlo.
        if (bloqueado) throw new Error("SecurityError");
        return k in store ? store[k] : null;
      },
    },
  };
  sandbox.window = sandbox;
  createContext(sandbox);
  runInContext(encontrado[0], sandbox);
  return (sandbox.window.dataLayer ?? []).map((a) => Array.from(a));
}

const casos = [
  { nombre: "visitante nuevo", opciones: {}, espera: "denied" },
  { nombre: "ya había aceptado", opciones: { guardado: "aceptado" }, espera: "granted" },
  { nombre: "ya había rechazado", opciones: { guardado: "rechazado" }, espera: "denied" },
  { nombre: "localStorage bloqueado", opciones: { bloqueado: true }, espera: "denied" },
  { nombre: "valor corrupto en localStorage", opciones: { guardado: "sí" }, espera: "denied" },
];

let fallos = 0;
for (const { nombre, opciones, espera } of casos) {
  let dl;
  try {
    dl = ejecutar(opciones);
  } catch (e) {
    console.log(`✗ ${nombre}: el script lanzó "${e.message}"`);
    fallos++;
    continue;
  }

  const consentimientos = dl.filter((a) => a[0] === "consent");
  if (consentimientos.length === 0 || consentimientos[0][1] !== "default") {
    console.log(`✗ ${nombre}: el primer comando de consentimiento no es "default"`);
    fallos++;
    continue;
  }

  const final = consentimientos.at(-1)[2].analytics_storage;
  const publicidad = consentimientos.some(([, , estado]) =>
    Object.entries(estado).some(([k, v]) => k.startsWith("ad_") && v === "granted")
  );

  if (final !== espera) {
    console.log(`✗ ${nombre}: analytics_storage = ${final}, se esperaba ${espera}`);
    fallos++;
  } else if (publicidad) {
    console.log(`✗ ${nombre}: se concedió una señal publicitaria, y aquí no hay publicidad`);
    fallos++;
  } else {
    console.log(`✓ ${nombre}  —  analytics_storage: ${final}`);
  }
}

if (fallos > 0) {
  console.error(`\n${fallos} comprobación(es) fallida(s). No despliegues esto.`);
  process.exit(1);
}
console.log("\nEl consentimiento arranca denegado y solo se concede analítica. Correcto.");
