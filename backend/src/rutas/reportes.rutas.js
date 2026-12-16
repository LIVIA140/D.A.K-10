import { Router } from "express";
import { autenticar, soloRoles } from "../intermediarios/autenticacion.js";
import * as c from "../controladores/reportes.controlador.js";

const router = Router();
router.use(autenticar, soloRoles("admin"));
router.get("/estadisticas", c.estadisticas);
router.get("/inventario.pdf", c.inventarioPdf);
export default router;
