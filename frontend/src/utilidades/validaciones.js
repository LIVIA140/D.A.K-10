export const CATEGORIAS = ["Poleras y Camisetas", "Vestidos y Faldas", "Chamarras y Abrigos"];
export const GENEROS = ["Hombre", "Mujer", "Unisex"];

export const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

// Misma regla que el backend: débil / intermedio / fuerte
export function evaluarPassword(p = "") {
  const clases = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(p)).length;
  let nivel = "debil";
  if (p.length >= 12 && clases === 4) nivel = "fuerte";
  else if (p.length >= 8 && clases >= 3) nivel = "intermedio";
  return { nivel, clases, longitud: p.length };
}

export const NIVELES = {
  debil: { texto: "Débil", variante: "danger", porcentaje: 33 },
  intermedio: { texto: "Intermedia", variante: "warning", porcentaje: 66 },
  fuerte: { texto: "Fuerte", variante: "success", porcentaje: 100 },
};

export const requisitosPassword = (p = "") => [
  { ok: p.length >= 8, texto: "Mínimo 8 caracteres (12 para ser fuerte)" },
  { ok: /[a-z]/.test(p), texto: "Una minúscula" },
  { ok: /[A-Z]/.test(p), texto: "Una mayúscula" },
  { ok: /\d/.test(p), texto: "Un número" },
  { ok: /[^A-Za-z0-9]/.test(p), texto: "Un símbolo (!@#$%...)" },
];

export function validarProducto(f) {
  const e = {};
  const nombre = (f.nombre || "").trim();
  if (nombre.length < 3 || nombre.length > 100) e.nombre = "Debe tener entre 3 y 100 caracteres";
  if (!CATEGORIAS.includes(f.categoria)) e.categoria = "Elige una categoría";
  if (!GENEROS.includes(f.genero)) e.genero = "Elige un género";
  const precio = Number(f.precio);
  if (f.precio === "" || Number.isNaN(precio) || precio <= 0) e.precio = "Debe ser mayor a 0";
  const stock = Number(f.stock);
  if (f.stock === "" || !Number.isInteger(stock) || stock < 0) e.stock = "Debe ser un entero mayor o igual a 0";
  if ((f.descripcion || "").length > 500) e.descripcion = "Máximo 500 caracteres";
  if (f.imagen && !/^https?:\/\/\S+$/i.test(f.imagen.trim())) e.imagen = "Debe ser una URL que empiece con http:// o https://";
  return e;
}
