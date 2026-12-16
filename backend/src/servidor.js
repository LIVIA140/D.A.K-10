import "dotenv/config";
import app from "./aplicacion.js";
import { sequelize, crearBaseSiNoExiste, sincronizar } from "./configuracion/baseDatos.js";
import "./modelos/index.js";

if (!process.env.JWT_SECRET) {
  console.error("Falta JWT_SECRET en el archivo .env");
  process.exit(1);
}

const PUERTO = process.env.PORT || 3000;

try {
  await crearBaseSiNoExiste();
  await sequelize.authenticate();
  await sincronizar(); // crea las tablas (y columnas nuevas) si faltan
  app.listen(PUERTO, () => {
    console.log(`API lista en http://localhost:${PUERTO}`);
    console.log(`Documentación Swagger en http://localhost:${PUERTO}/api-docs`);
  });
} catch (e) {
  console.error("No se pudo iniciar el servidor:", e.message);
  process.exit(1);
}
