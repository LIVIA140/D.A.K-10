import { Op } from "sequelize";
import { LogAcceso } from "../modelos/index.js";

// ?evento=ingreso|salida|intento_fallido&q=correo&limite=200
export async function listarLogs(req, res, next) {
  try {
    const { evento, q } = req.query;
    const limite = Math.min(Number(req.query.limite) || 200, 1000);
    const where = {};
    if (evento) where.evento = evento;
    if (q) where.usuario = { [Op.like]: `%${q}%` };
    res.json(await LogAcceso.findAll({ where, order: [["fecha", "DESC"]], limit: limite }));
  } catch (e) {
    next(e);
  }
}
