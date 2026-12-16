import { Router } from "express";
import { body, param } from "express-validator";
import { autenticar, autenticarOpcional, soloRoles } from "../intermediarios/autenticacion.js";
import { validar } from "../intermediarios/validar.js";
import { CIUDADES } from "../modelos/index.js";
import * as c from "../controladores/paqueterias.controlador.js";

const router = Router();

// Solo se aceptan enlaces http/https; el mapa debe ser de Google y el video puede ser de cualquier sitio
const hostEn = (valor, sufijos) => {
  try {
    const h = new URL(valor).hostname.toLowerCase();
    return sufijos.some((s) => h === s || h.endsWith("." + s));
  } catch {
    return false;
  }
};
const urlOpcional = (campo, max = 2000) =>
  body(campo)
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max }).withMessage("El enlace es demasiado largo")
    .isURL({ protocols: ["http", "https"], require_protocol: true }).withMessage("Debe ser un enlace que empiece con http:// o https://");

const reglas = [
  body("nombre").trim().isLength({ min: 2, max: 80 }).withMessage("El nombre debe tener entre 2 y 80 caracteres"),
  body("ciudad").isIn(CIUDADES).withMessage("La ciudad debe ser La Paz o El Alto"),
  urlOpcional("logo"),
  body("direccion").optional({ values: "falsy" }).trim().isLength({ max: 200 }).withMessage("Máximo 200 caracteres"),
  urlOpcional("mapaUrl")
    .custom((v) => hostEn(v, ["google.com", "google.com.bo", "goo.gl", "g.page"]))
    .withMessage("El mapa debe ser un enlace de Google Maps"),
  urlOpcional("videoUrl"),
  body("descripcion").optional({ values: "falsy" }).trim().isLength({ max: 300 }).withMessage("Máximo 300 caracteres"),
  validar,
];
const id = [param("id").isInt({ min: 1 }).withMessage("ID inválido"), validar];

// Público (visitantes ven solo las activas; el admin puede pedir ?estado=)
router.get("/", autenticarOpcional, c.listar);
router.get("/:id", id, autenticarOpcional, c.obtener);

// Solo administradores
router.post("/", autenticar, soloRoles("admin"), reglas, c.crear);
router.put("/:id", autenticar, soloRoles("admin"), id, reglas, c.actualizar);
router.delete("/:id", autenticar, soloRoles("admin"), id, c.eliminar);
router.patch("/:id/restaurar", autenticar, soloRoles("admin"), id, c.restaurar);

export default router;
