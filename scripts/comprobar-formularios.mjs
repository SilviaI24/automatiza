// Guarda de regresión de las protecciones de /api/contact y /api/diagnostico.
// Uso: npm run verificar:formularios
import assert from "node:assert/strict";
import { validarContacto, emailValido, permitir, ipDe, MAX_CUERPO } from "../src/lib/formularios.ts";

const ok = { name: "María García", company: "Acme", email: "maria@acme.es", phone: "+34 600 000 000", size: "10 — 50 personas", sector: "Servicios B2B", msg: "Hola", day: "", slot: "", checks: ["CRM inteligente"] };
const casos = [];
const caso = (nombre, fn) => { fn(); casos.push(nombre); console.log("✓", nombre); };

caso("contacto válido pasa y recorta espacios", () => {
  const r = validarContacto({ ...ok, name: "  María García  " });
  assert.equal(r.ok, true); assert.equal(r.datos.name, "María García");
});
caso("opcionales vacíos o ausentes pasan", () => {
  const { phone, msg, day, slot, checks, ...minimo } = ok;
  assert.equal(validarContacto(minimo).ok, true);
});
for (const [campo, malo] of [
  ["name", { name: "A" }], ["name", { name: "x".repeat(101) }], ["name", { name: 42 }],
  ["company", { company: "" }], ["email", { email: "no-es-email" }], ["email", { email: "a@b.es" + "x".repeat(260) }],
  ["msg", { msg: "x".repeat(5001) }], ["phone", { phone: "6".repeat(31) }],
  ["checks", { checks: "CRM" }], ["checks", { checks: Array(11).fill("a") }], ["checks", { checks: [{}] }],
]) caso(`rechaza ${campo}: ${JSON.stringify(malo).slice(0, 40)}`, () => {
  const r = validarContacto({ ...ok, ...malo });
  assert.equal(r.ok, false); assert.equal(r.campo, campo);
});
for (const x of [null, undefined, "texto", 7, [], [ok]]) caso(`rechaza cuerpo no objeto: ${JSON.stringify(x)}`, () => assert.equal(validarContacto(x).ok, false));
caso("teléfono con texto libre pasa (no bloqueamos un lead por un formato)", () => assert.equal(validarContacto({ ...ok, phone: "600 000 000 (móvil)" }).ok, true));
caso("HTML en el nombre se conserva (lo escapa la ruta, no se censura)", () => {
  const r = validarContacto({ ...ok, name: "<b>Eva</b>" }); assert.equal(r.ok, true); assert.equal(r.datos.name, "<b>Eva</b>");
});
caso("emailValido", () => {
  assert.ok(emailValido("a@b.es")); assert.ok(!emailValido("a b@c.es")); assert.ok(!emailValido(null)); assert.ok(!emailValido("a@b.c"));
});
caso("límite: deja pasar 3 y corta la 4ª en la ventana", () => {
  const t = 1_000_000; for (let i = 0; i < 3; i++) assert.equal(permitir("k1", 3, 1000, t + i), true);
  assert.equal(permitir("k1", 3, 1000, t + 10), false);
});
caso("límite: se libera al acabar la ventana", () => {
  const t = 5_000_000; for (let i = 0; i < 2; i++) permitir("k2", 2, 1000, t);
  assert.equal(permitir("k2", 2, 1000, t + 500), false); assert.equal(permitir("k2", 2, 1000, t + 1001), true);
});
caso("límite: claves independientes", () => { permitir("a", 1, 1000, 9e6); assert.equal(permitir("b", 1, 1000, 9e6), true); });
caso("ipDe: primera IP de x-forwarded-for, luego x-real-ip, luego desconocida", () => {
  assert.equal(ipDe(new Headers({ "x-forwarded-for": "1.2.3.4, 9.9.9.9" })), "1.2.3.4");
  assert.equal(ipDe(new Headers({ "x-real-ip": "5.6.7.8" })), "5.6.7.8");
  assert.equal(ipDe(new Headers()), "desconocida");
});
assert.equal(MAX_CUERPO, 20000);
console.log(`\n${casos.length} comprobaciones correctas.`);
