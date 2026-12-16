import "dotenv/config";
import { sequelize, crearBaseSiNoExiste, sincronizar } from "./configuracion/baseDatos.js";
import { Usuario, Producto, Paqueteria } from "./modelos/index.js";
import { hashPassword, evaluarPassword } from "./utilidades/contrasena.js";
import { slug } from "./utilidades/slug.js";
import { catalogoInicial } from "./catalogo-inicial.js";

await crearBaseSiNoExiste();
await sincronizar();

// 1) Administrador inicial
const email = (process.env.ADMIN_EMAIL || "admin@dak.com").toLowerCase();
const password = process.env.ADMIN_PASSWORD || "Admin#2026dak";
if (evaluarPassword(password).nivel === "debil") {
  console.error("ADMIN_PASSWORD es débil. Cámbiala en el .env");
  process.exit(1);
}
if (!(await Usuario.findOne({ where: { email } }))) {
  await Usuario.create({
    nombre: process.env.ADMIN_NOMBRE || "Administrador",
    email,
    passwordHash: await hashPassword(password),
    rol: "admin",
  });
  console.log(`Administrador creado: ${email}`);
} else {
  console.log("El administrador ya existe");
}

// 2) Productos del catálogo. Se puede ejecutar varias veces: no duplica ni pisa lo editado desde el panel
let creados = 0;
let vinculados = 0;
for (const item of catalogoInicial) {
  const codigo = slug(item.nombre);
  if (await Producto.findOne({ where: { codigo } })) continue;

  // Producto que ya existía sin código (versión anterior): se vincula conservando sus datos
  const existente = await Producto.findOne({ where: { nombre: item.nombre, categoria: item.categoria, codigo: null } });
  if (existente) {
    await existente.update({ codigo });
    vinculados++;
  } else {
    await Producto.create({ ...item, codigo });
    creados++;
  }
}
console.log(`Catálogo: ${creados} producto(s) creado(s), ${vinculados} vinculado(s)`);

// Los 4 productos de ejemplo de una versión anterior no existen en la tienda: se marcan como eliminados (reversible desde el panel)
const antiguos = [["VESTIDO CASUAL", 260, 6], ["FALDA PLISADA", 190, 9], ["ABRIGO DE LANA", 420, 4], ["CHAMARRA IMPERMEABLE", 380, 5]];
for (const [nombre, precio, stock] of antiguos) {
  const p = await Producto.findOne({ where: { nombre, codigo: null, activo: true } });
  if (p && p.precio === precio && p.stock === stock) {
    await p.update({ activo: false });
    console.log(`Producto de ejemplo antiguo marcado como eliminado: ${nombre}`);
  }
}

// 3) Paqueterías de ejemplo: 5 por ciudad (edítalas desde la página de Paquetería con el usuario admin)
if ((await Paqueteria.count()) === 0) {
  const ejemplos = [];
  for (const ciudad of ["La Paz", "El Alto"]) {
    const consulta = encodeURIComponent(`${ciudad}, Bolivia`);
    for (let i = 1; i <= 5; i++) {
      ejemplos.push({
        nombre: i === 1 && ciudad === "La Paz" ? "Rapidin" : `Paquetería ejemplo ${i} (${ciudad})`,
        ciudad,
        direccion: `Dirección de ejemplo ${i}`,
        mapaUrl: `https://www.google.com/maps/search/?api=1&query=${consulta}`,
        descripcion: "Paquetería de ejemplo.",
      });
    }
  }
  await Paqueteria.bulkCreate(ejemplos);
  console.log("Paqueterías de ejemplo creadas");
}

await sequelize.close();
