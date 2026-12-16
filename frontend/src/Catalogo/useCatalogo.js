import { useEffect, useState } from "react";
import { api } from "../servicios/api";

// "CAMISETA MANGA LARGA" -> "camiseta-manga-larga" (igual que en el backend)
const slug = (t = "") =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const SIN_IMAGEN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='100%' height='100%' fill='#e5e5e5'/><text x='50%' y='50%' font-family='Arial' font-size='22' fill='#777' text-anchor='middle'>Sin imagen</text></svg>"
  );

// Une el catálogo de la página (fotos, colores y tallas) con los datos de la base de datos
// (precio, stock, género y si el producto está activo).
function combinar(local, bd) {
  const porCodigo = new Map(bd.map((p) => [p.codigo || slug(p.nombre), p]));
  const usados = new Set();
  const resultado = [];

  for (const producto of local) {
    const clave = slug(producto.nombre);
    const p = porCodigo.get(clave);
    if (!p) continue; // no está activo en la BD (eliminado) → no se muestra
    usados.add(clave);
    resultado.push({ ...producto, nombre: p.nombre, precio: p.precio, stock: p.stock, genero: p.genero });
  }

  // Productos creados desde el panel que no están en el catálogo de la página
  for (const [clave, p] of porCodigo) {
    if (usados.has(clave)) continue;
    resultado.push({
      nombre: p.nombre,
      precio: p.precio,
      stock: p.stock,
      genero: p.genero,
      colores: [{ nombre: "Único", codigo: "#cccccc", img: p.imagen || SIN_IMAGEN }],
      tallas: ["S", "M", "L", "XL"],
    });
  }
  return resultado;
}

// Igual que useState(listaLocal), pero toma precio, stock y estado desde la base de datos.
// Si el backend no responde, la página sigue mostrando la lista local.
export function useCatalogo(listaLocal, categoria) {
  const [productos, setProductos] = useState(listaLocal);

  useEffect(() => {
    let vivo = true;
    api(`/productos/publico?categoria=${encodeURIComponent(categoria)}`)
      .then((bd) => {
        if (vivo && bd.length > 0) setProductos(combinar(listaLocal, bd));
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [listaLocal, categoria]);

  return [productos, setProductos];
}
