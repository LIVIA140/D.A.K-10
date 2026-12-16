import svgCaptcha from "svg-captcha";
import crypto from "node:crypto";

const almacen = new Map(); // id -> { texto, expira }
const VIDA_MS = 3 * 60 * 1000;

function limpiarVencidos() {
  const ahora = Date.now();
  for (const [id, c] of almacen) if (c.expira < ahora) almacen.delete(id);
}

export function generarCaptcha() {
  limpiarVencidos();
  const c = svgCaptcha.create({
    size: 5,
    noise: 3,
    color: true,
    background: "#f1f5f9",
    width: 160,
    height: 55,
    ignoreChars: "0oO1iIlL",
  });
  const id = crypto.randomUUID();
  almacen.set(id, { texto: c.text.toLowerCase(), expira: Date.now() + VIDA_MS });
  return { id, svg: c.data };
}

// Cada captcha sirve una sola vez (se borra aunque la respuesta sea incorrecta)
export function verificarCaptcha(id, texto) {
  const c = almacen.get(id);
  almacen.delete(id);
  if (!c || c.expira < Date.now()) return false;
  return String(texto || "").trim().toLowerCase() === c.texto;
}
