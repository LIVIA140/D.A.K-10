import { Op } from "sequelize";
import { Paqueteria } from "../modelos/index.js";

const CAMPOS = ["nombre", "ciudad", "logo", "direccion", "mapaUrl", "videoUrl", "descripcion"];
const tomarCampos = (body) =>
  Object.fromEntries(
    CAMPOS.filter((c) => body[c] !== undefined).map((c) => [c, body[c] === "" ? null : body[c]])
  );

const esAdmin = (req) => req.usuario?.rol === "admin";

// Público: solo activas. Admin: ?estado=activos|inactivos|todos
export async function listar(req, res, next) {
  try {
    const { ciudad, estado = "activos" } = req.query;
    const where = {};
    if (ciudad) where.ciudad = ciudad;
    if (!esAdmin(req) || estado === "activos") where.activo = true;
    else if (estado === "inactivos") where.activo = false;
    if (req.query.q) where.nombre = { [Op.like]: `%${req.query.q}%` };
    res.json(await Paqueteria.findAll({ where, order: [["nombre", "ASC"]] }));
  } catch (e) {
    next(e);
  }
}

export async function obtener(req, res, next) {
  try {
    const p = await Paqueteria.findByPk(req.params.id);
    if (!p || (!p.activo && !esAdmin(req))) return res.status(404).json({ mensaje: "Paquetería no encontrada" });
    res.json(p);
  } catch (e) {
    next(e);
  }
}

export async function crear(req, res, next) {
  try {
    res.status(201).json(await Paqueteria.create(tomarCampos(req.body)));
  } catch (e) {
    next(e);
  }
}

export async function actualizar(req, res, next) {
  try {
    const p = await Paqueteria.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Paquetería no encontrada" });
    await p.update(tomarCampos(req.body));
    res.json(p);
  } catch (e) {
    next(e);
  }
}

// ELIMINACIÓN LÓGICA
export async function eliminar(req, res, next) {
  try {
    const p = await Paqueteria.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Paquetería no encontrada" });
    await p.update({ activo: false });
    res.json({ mensaje: "Paquetería eliminada (eliminación lógica)", id: p.id });
  } catch (e) {
    next(e);
  }
}

export async function restaurar(req, res, next) {
  try {
    const p = await Paqueteria.findByPk(req.params.id);
    if (!p) return res.status(404).json({ mensaje: "Paquetería no encontrada" });
    await p.update({ activo: true });
    res.json(p);
  } catch (e) {
    next(e);
  }
}
