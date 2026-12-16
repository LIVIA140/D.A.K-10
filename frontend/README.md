# D.A.K – Diseño, Armonía y Kalidad

## Objetivo
Tienda en línea de ropa con catálogo y carrito de compras, y un sistema de **puntos de paquetería de La Paz y El Alto**
(logo, ubicación en Google Maps y video de cómo llegar). Los administradores gestionan las paqueterías, el inventario,
los reportes y el registro de accesos; los clientes consultan el catálogo y los puntos de entrega.

## Tecnologías
React + Vite · Node.js + Express · MySQL (Sequelize) · JWT · bcrypt · Swagger

## Arquitectura
Patrón Modelo–Vista–Controlador. Ver [ARQUITECTURA.md](ARQUITECTURA.md).

## Cumplimiento de los puntos del proyecto
| # | Requisito | Dónde está |
|---|---|---|
| 1 | Objetivo | Este README |
| 2 | Menú | `src/componentes/header/Header.jsx` |
| 3 | CRUD con eliminación lógica | Paqueterías (`/entregas/lapaz`, `/entregas/elalto`) y Productos (`/admin`) |
| 4–5 | React y Node | `src/` y `servidor/` |
| 6 | Validaciones | Frontend (`src/utilidades/validaciones.js`, `src/entregas/enlaces.js`) y servidor (`express-validator` en `servidor/src/rutas/`) |
| 7 | Reporte PDF | Admin → Reportes |
| 8 | Gráfico estadístico | Admin → Reportes |
| 9 | Contraseña débil/intermedia/fuerte + bcrypt | `src/autenticacion/Registro.jsx`, `servidor/src/utilidades/contrasena.js` |
| 10 | Login, permisos y CAPTCHA | `src/autenticacion/`, `servidor/src/intermediarios/autenticacion.js` |
| 11 | Bloqueo a los 3 intentos | `servidor/src/controladores/autenticacion.controlador.js` |
| 12 | Recuperar contraseña | `/olvide-password` y `/restablecer/:token` |
| 13 | Log de acceso | Admin → Accesos |
| 14 | Móvil | Diseño responsive (Bootstrap + media queries) |
| 15 | Swagger | `http://localhost:3000/api-docs` |
| 16–17 | GitHub y hosting | Enlaces del equipo: _(completar)_ |

Instrucciones para ejecutarlo: ver `INSTRUCCIONES.md`.
