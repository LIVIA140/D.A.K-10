import { Router } from "express";
import { autenticar, soloRoles } from "../intermediarios/autenticacion.js";
import { listarLogs } from "../controladores/logs.controlador.js";

const router = Router();
router.get("/", autenticar, soloRoles("admin"), listarLogs);
export default router;
