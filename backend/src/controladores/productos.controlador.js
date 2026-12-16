import { Op } from "sequelize";
import { Producto } from "../modelos/index.js";
import { slug } from "../utilidades/slug.js";

const CAMPOS = ["nombre", "categoria", "genero", "precio", "stock", "descripcion", "imagen"];
const tomarCampos = (body) => Object.fromEntries(CAMPOS.filter((c) => body[c] !== undefined).map((c) => [c, body[c]]));

// Listado para el panel: ?estado=activos|inactivos|todos&q=texto&categoria=...
export async function listar(req, res, next) {
  try {
    const { estado = "activos", q, categoria } = req.query;
    const where = {};
    if (estado === "activos") where.activo = true;
    if (estado === "inactivos") where.activo = false;
    if (q) where.nombre = { [Op.like]: `%${q}%` };
    if (categoria) where.categoria = categoria;
    res.json(await Producto.findAll({ where, order: [["id", "DESC"]] }));
  } catch (e) {
    next(e);
  }
}

// Catálogo público: solo productos activos
export async function listarPublico(req, res, next) {
  try {
    const where = { activo: true };
    if (req.query.categoria) where.categoria = req.query.categoria;
    res.json(
      await Producto.findAll({
        where,
        attributes: ["id", "codigo", "nombre", "categoria", "genero", "precio", "stock", "descripcion", "imagen"],
        order: [["nombre", "ASC"]],
      })
    );
  } catch (e) {
    next(e);
  }
}

export async function obtener(req, res, next) {
  try {
    const p = await Producto.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Producto no encontrado" });
    res.json(p);
  } catch (e) {
    next(e);
  }
}

export async function crear(req, res, next) {
  try {
    const datos = tomarCampos(req.body);
    // El código identifica al producto en el catálogo; si ya existe uno igual se le agrega un sufijo
    let codigo = slug(datos.nombre);
    if (await Producto.findOne({ where: { codigo } })) codigo += "-" + Date.now().toString(36);
    const p = await Producto.create({ ...datos, codigo });
    res.status(201).json(p);
  } catch (e) {
    next(e);
  }
}

export async function actualizar(req, res, next) {
  try {
    const p = await Producto.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Producto no encontrado" });
    await p.update(tomarCampos(req.body));
    res.json(p);
  } catch (e) {
    next(e);
  }
}

// ELIMINACIÓN LÓGICA: no se borra la fila, solo se marca activo = false
export async function eliminar(req, res, next) {
  try {
    const p = await Producto.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Producto no encontrado" });
    await p.update({ activo: false });
    res.json({ mensaje: "Producto eliminado (eliminación lógica)", id: p.id });
  } catch (e) {
    next(e);
  }
}

export async function restaurar(req, res, next) {
  try {
    const p = await Producto.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Producto no encontrado" });
    await p.update({ activo: true });
    res.json(p);
  } catch (e) {
    next(e);
  }
}
