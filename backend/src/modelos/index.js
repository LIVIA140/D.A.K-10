import { DataTypes } from "sequelize";
import { sequelize } from "../configuracion/baseDatos.js";

export const CATEGORIAS = ["Poleras y Camisetas", "Vestidos y Faldas", "Chamarras y Abrigos"];
export const GENEROS = ["Hombre", "Mujer", "Unisex"];
export const CIUDADES = ["La Paz", "El Alto"];

export const Usuario = sequelize.define(
  "Usuario",
  {
    nombre: { type: DataTypes.STRING(80), allowNull: false },
    email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING(100), allowNull: false, field: "password_hash" },
    rol: { type: DataTypes.ENUM("admin", "cliente"), allowNull: false, defaultValue: "cliente" },
    intentosFallidos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: "intentos_fallidos" },
    bloqueadoHasta: { type: DataTypes.DATE, allowNull: true, field: "bloqueado_hasta" },
    resetTokenHash: { type: DataTypes.STRING(64), allowNull: true, field: "reset_token_hash" },
    resetExpira: { type: DataTypes.DATE, allowNull: true, field: "reset_expira" },
  },
  { tableName: "usuarios", createdAt: "creado_en", updatedAt: "actualizado_en" }
);

export const Producto = sequelize.define(
  "Producto",
  {
    // Identificador estable del producto (no cambia aunque se renombre): une la base de datos con el catálogo de la tienda
    codigo: { type: DataTypes.STRING(120), allowNull: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    categoria: { type: DataTypes.STRING(40), allowNull: false, validate: { isIn: [CATEGORIAS] } },
    genero: { type: DataTypes.STRING(10), allowNull: false, validate: { isIn: [GENEROS] } },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      get() {
        return Number(this.getDataValue("precio"));
      },
    },
    stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    descripcion: { type: DataTypes.STRING(500), allowNull: true },
    imagen: { type: DataTypes.STRING(300), allowNull: true },
    // Eliminación lógica: el registro nunca se borra, solo se marca como inactivo
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  { tableName: "productos", createdAt: "creado_en", updatedAt: "actualizado_en" }
);

export const LogAcceso = sequelize.define(
  "LogAcceso",
  {
    usuarioId: { type: DataTypes.INTEGER, allowNull: true, field: "usuario_id" },
    usuario: { type: DataTypes.STRING(120), allowNull: false },
    ip: { type: DataTypes.STRING(64), allowNull: true },
    evento: { type: DataTypes.ENUM("ingreso", "salida", "intento_fallido"), allowNull: false },
    navegador: { type: DataTypes.STRING(120), allowNull: true },
    fecha: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: "logs_acceso", timestamps: false }
);

// Puntos de paquetería de La Paz y El Alto (CRUD con eliminación lógica)
export const Paqueteria = sequelize.define(
  "Paqueteria",
  {
    nombre: { type: DataTypes.STRING(80), allowNull: false },
    ciudad: { type: DataTypes.STRING(10), allowNull: false, validate: { isIn: [CIUDADES] } },
    logo: { type: DataTypes.TEXT, allowNull: true },
    direccion: { type: DataTypes.STRING(200), allowNull: true },
    mapaUrl: { type: DataTypes.TEXT, allowNull: true, field: "mapa_url" },
    videoUrl: { type: DataTypes.TEXT, allowNull: true, field: "video_url" },
    descripcion: { type: DataTypes.STRING(300), allowNull: true },
    // Eliminación lógica: nunca se borra la fila, solo se marca activo = false
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  { tableName: "paqueterias", createdAt: "creado_en", updatedAt: "actualizado_en" }
);
