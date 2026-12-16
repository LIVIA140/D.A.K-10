import { validationResult } from "express-validator";

export function validar(req, res, next) {
  const r = validationResult(req);
  if (r.isEmpty()) return next();
  res.status(400).json({
    mensaje: "Hay datos inválidos",
    errores: r.array().map((e) => ({ campo: e.path, mensaje: e.msg })),
  });
}
