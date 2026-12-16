import { Router } from "express";
import { body, param } from "express-validator";
import { autenticar, soloRoles } from "../intermediarios/autenticacion.js";
import { validar } from "../intermediarios/validar.js";
import { CATEGORIAS, GENEROS } from "../modelos/index.js";
import * as c from "../controladores/productos.controlador.js";

const router = Router();

const reglas = [
  body("nombre").trim().isLength({ min: 3, max: 100 }).withMessage("El nombre debe tener entre 3 y 100 caracteres"),
  body("categoria").isIn(CATEGORIAS).withMessage("Categoría inválida"),
  body("genero").isIn(GENEROS).withMessage("Género inválido"),
  body("precio").isFloat({ gt: 0, max: 100000 }).withMessage("El precio debe ser mayor a 0").toFloat(),
  body("stock").isInt({ min: 0, max: 100000 }).withMessage("El stock debe ser un entero mayor o igual a 0").toInt(),
  body("descripcion").optional({ values: "falsy" }).trim().isLength({ max: 500 }).withMessage("Máximo 500 caracteres"),
  body("imagen").optional({ values: "falsy" }).trim().isURL().withMessage("La imagen debe ser una URL válida").isLength({ max: 300 }),
  validar,
];
const id = [param("id").isInt({ min: 1 }).withMessage("ID inválido"), validar];

// Público (sin login): productos activos
router.get("/publico", c.listarPublico);

// Solo administradores
router.use(autenticar, soloRoles("admin"));
router.get("/", c.listar);
router.get("/:id", id, c.obtener);
router.post("/", reglas, c.crear);
router.put("/:id", id, reglas, c.actualizar);
router.delete("/:id", id, c.eliminar);
router.patch("/:id/restaurar", id, c.restaurar);

export default router;
