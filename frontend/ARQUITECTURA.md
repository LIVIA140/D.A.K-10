# Arquitectura del proyecto: Modelo – Vista – Controlador (MVC)

El proyecto aplica el patrón **MVC** dividido en dos aplicaciones que se comunican por JSON (API REST):
la **Vista** es la aplicación React y el **Modelo** y el **Controlador** están en el servidor Node.

```
Usuario ─► VISTA (React) ──petición HTTP──► RUTAS ─► INTERMEDIARIOS ─► CONTROLADOR ─► MODELO ─► MySQL
              ▲                                                                              │
              └───────────────────────────── respuesta JSON ◄────────────────────────────────┘
```

| Capa | ¿Qué hace? | ¿Dónde está? |
|---|---|---|
| **Modelo** | Define los datos (tablas) y accede a MySQL con Sequelize: `Usuario`, `Producto`, `Paqueteria`, `LogAcceso` | `servidor/src/modelos/index.js` |
| **Vista** | Lo que ve y toca el usuario: páginas y componentes | `src/` (`Home`, `Catalogo`, `entregas`, `autenticacion`, `administracion`, `componentes`) |
| **Controlador** | Recibe la petición, aplica las reglas del sistema, usa el modelo y responde | `servidor/src/controladores/` |

Apoyan al controlador:
- `servidor/src/rutas/`: asigna cada dirección (por ejemplo `POST /api/paqueterias`) a su controlador y valida los campos.
- `servidor/src/intermediarios/` (middleware): se ejecutan antes del controlador; verifican el token, el rol (admin) y las validaciones.

## Carpetas del servidor (`servidor/src`)

| Carpeta o archivo | Contenido |
|---|---|
| `configuracion/` | Conexión a la base de datos (`baseDatos.js`) |
| `modelos/` | Modelos de datos (MODELO) |
| `controladores/` | Lógica de cada módulo: autenticación, productos, paqueterías, reportes y logs (CONTROLADOR) |
| `rutas/` | Rutas de la API de cada módulo |
| `intermediarios/` | `autenticacion.js` (token y roles) y `validar.js` (validaciones) |
| `utilidades/` | Contraseñas (bcrypt), CAPTCHA, correo, datos del cliente (IP y navegador) y `slug` |
| `aplicacion.js` | Arma la aplicación Express (rutas, CORS, Swagger) |
| `servidor.js` | Enciende el servidor y se conecta a la base de datos |
| `semilla.js` | Crea el administrador y los datos iniciales (`npm run semilla`) |
| `swagger.js` | Documentación de la API |

## Carpetas del frontend (`src`)

| Carpeta | Contenido |
|---|---|
| `Home`, `Catalogo`, `entregas` | Páginas de la tienda (VISTA) |
| `componentes` | Encabezado, pie de página y carrito (VISTA) |
| `autenticacion` | Inicio de sesión, registro, recuperar contraseña y rutas protegidas |
| `administracion` | Panel del administrador: productos, reportes y accesos |
| `servicios` | `api.js`: comunicación con el servidor |
| `utilidades` | Validaciones de formularios |

## Ejemplo de recorrido: el admin agrega una paquetería

1. **Vista:** el admin llena `FormularioPaqueteria.jsx` y pulsa Guardar.
2. `servicios/api.js` envía `POST /api/paqueterias` con el token.
3. `rutas/paqueterias.rutas.js` valida los campos; `intermediarios/autenticacion.js` comprueba que sea admin.
4. **Controlador:** `controladores/paqueterias.controlador.js` ejecuta `crear()`.
5. **Modelo:** `Paqueteria.create()` guarda la fila en la tabla `paqueterias` de MySQL.
6. El servidor responde con JSON y la **Vista** actualiza la lista.
