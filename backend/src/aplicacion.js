import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import authRoutes from "./rutas/autenticacion.rutas.js";
import productosRoutes from "./rutas/productos.rutas.js";
import reportesRoutes from "./rutas/reportes.rutas.js";
import logsRoutes from "./rutas/logs.rutas.js";
import paqueteriasRoutes from "./rutas/paqueterias.rutas.js";
import { openapi } from "./swagger.js";

const app = express();

app.set("trust proxy", true); // para obtener la IP real detrás de un proxy (Render, Railway...)
app.use(cors({ origin: (process.env.FRONTEND_URL || "http://localhost:5173").split(",") }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/salud", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/reportes", reportesRoutes);
app.use("/api/logs", logsRoutes);
app.use("/api/paqueterias", paqueteriasRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi, { customSiteTitle: "API D.A.K" }));

app.use((req, res) => res.status(404).json({ mensaje: "Ruta no encontrada" }));

// Manejador general de errores
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err.type === "entity.parse.failed") return res.status(400).json({ mensaje: "JSON inválido" });
  console.error(err);
  res.status(500).json({ mensaje: "Error interno del servidor" });
});

export default app;
