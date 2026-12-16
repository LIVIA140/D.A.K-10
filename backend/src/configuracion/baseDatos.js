import { Sequelize } from "sequelize";
import mysql from "mysql2/promise";

const {
  DB_HOST = "localhost",
  DB_PORT = "3306",
  DB_NAME = "dak",
  DB_USER = "root",
  DB_PASS = "",
  DB_SSL = "false",
} = process.env;

const ssl = DB_SSL === "true" ? { rejectUnauthorized: true } : undefined;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: Number(DB_PORT),
  dialect: "mysql",
  logging: false,
  dialectOptions: ssl ? { ssl } : {},
});

// Crea la base de datos si no existe (en hostings que no lo permiten, se omite sin romper nada)
export async function crearBaseSiNoExiste() {
  try {
    const conexion = await mysql.createConnection({
      host: DB_HOST,
      port: Number(DB_PORT),
      user: DB_USER,
      password: DB_PASS,
      ssl,
    });
    await conexion.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await conexion.end();
  } catch (e) {
    console.warn("No se pudo crear la base automáticamente:", e.message);
  }
}

async function agregarColumnaSiFalta(tabla, columna, definicion) {
  const [filas] = await sequelize.query(`SHOW COLUMNS FROM \`${tabla}\` LIKE '${columna}'`);
  if (filas.length === 0) {
    await sequelize.query(`ALTER TABLE \`${tabla}\` ADD COLUMN \`${columna}\` ${definicion}`);
  }
}

// Crea las tablas que falten y agrega columnas nuevas a tablas ya existentes (sin borrar datos)
export async function sincronizar() {
  await sequelize.sync();
  await agregarColumnaSiFalta("productos", "codigo", "VARCHAR(120) NULL");
}
