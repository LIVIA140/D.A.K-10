// Documentación OpenAPI 3 de la API. Se visualiza en http://localhost:3000/api-docs
const json = (schema) => ({ "application/json": { schema } });
const ref = (n) => ({ $ref: `#/components/schemas/${n}` });
const protegido = [{ bearerAuth: [] }];
const r = (descripcion, schema) => ({ description: descripcion, ...(schema ? { content: json(schema) } : {}) });
const idParam = { name: "id", in: "path", required: true, schema: { type: "integer" } };

export const openapi = {
  openapi: "3.0.3",
  info: {
    title: "API D.A.K - Diseño, Armonía y Kalidad",
    version: "1.0.0",
    description:
      "API REST de la tienda de ropa D.A.K. Para probar los endpoints protegidos: haz POST /api/auth/login, copia el token y pulsa el botón Authorize.",
  },
  servers: [{ url: "/" }],
  tags: [
    { name: "Autenticación" },
    { name: "Productos" },
    { name: "Paqueterías" },
    { name: "Reportes" },
    { name: "Logs" },
  ],
  components: {
    securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
    schemas: {
      Producto: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          codigo: { type: "string", example: "polera-medium-weight-supima", description: "Identificador estable que une el producto con la tienda (no cambia al renombrarlo)" },
          nombre: { type: "string", example: "POLERA MEDIUM WEIGHT SUPIMA" },
          categoria: { type: "string", enum: ["Poleras y Camisetas", "Vestidos y Faldas", "Chamarras y Abrigos"] },
          genero: { type: "string", enum: ["Hombre", "Mujer", "Unisex"] },
          precio: { type: "number", example: 150 },
          stock: { type: "integer", example: 10 },
          descripcion: { type: "string" },
          imagen: { type: "string", example: "https://ejemplo.com/foto.jpg" },
          activo: { type: "boolean", description: "false = eliminado lógicamente" },
        },
      },
      ProductoEntrada: {
        type: "object",
        required: ["nombre", "categoria", "genero", "precio", "stock"],
        properties: {
          nombre: { type: "string", minLength: 3, maxLength: 100 },
          categoria: { type: "string", enum: ["Poleras y Camisetas", "Vestidos y Faldas", "Chamarras y Abrigos"] },
          genero: { type: "string", enum: ["Hombre", "Mujer", "Unisex"] },
          precio: { type: "number", minimum: 0.01 },
          stock: { type: "integer", minimum: 0 },
          descripcion: { type: "string", maxLength: 500 },
          imagen: { type: "string", format: "uri" },
        },
      },
      Paqueteria: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          nombre: { type: "string", example: "Rapidin" },
          ciudad: { type: "string", enum: ["La Paz", "El Alto"] },
          logo: { type: "string", format: "uri", description: "Enlace a la imagen del logo" },
          direccion: { type: "string", example: "Av. Camacho esq. Colón" },
          mapaUrl: { type: "string", format: "uri", description: "Enlace de Google Maps (o el src del iframe de 'Incorporar un mapa')" },
          videoUrl: { type: "string", format: "uri", description: "Enlace del video de cómo llegar (YouTube, etc.)" },
          descripcion: { type: "string" },
          activo: { type: "boolean", description: "false = eliminada lógicamente" },
        },
      },
      PaqueteriaEntrada: {
        type: "object",
        required: ["nombre", "ciudad"],
        properties: {
          nombre: { type: "string", minLength: 2, maxLength: 80 },
          ciudad: { type: "string", enum: ["La Paz", "El Alto"] },
          logo: { type: "string", format: "uri" },
          direccion: { type: "string", maxLength: 200 },
          mapaUrl: { type: "string", format: "uri" },
          videoUrl: { type: "string", format: "uri" },
          descripcion: { type: "string", maxLength: 300 },
        },
      },
      Error: {
        type: "object",
        properties: {
          mensaje: { type: "string" },
          errores: { type: "array", items: { type: "object", properties: { campo: { type: "string" }, mensaje: { type: "string" } } } },
        },
      },
    },
  },
  paths: {
    "/api/auth/captcha": {
      get: { tags: ["Autenticación"], summary: "Genera un CAPTCHA (imagen SVG + id)", responses: { 200: r("{ id, svg }") } },
    },
    "/api/auth/registro": {
      post: {
        tags: ["Autenticación"],
        summary: "Registra un cliente (rechaza contraseñas débiles y guarda el hash bcrypt)",
        requestBody: {
          required: true,
          content: json({
            type: "object",
            required: ["nombre", "email", "password"],
            properties: {
              nombre: { type: "string", example: "Ana Mamani" },
              email: { type: "string", example: "ana@correo.com" },
              password: { type: "string", example: "Ana#2026segura" },
            },
          }),
        },
        responses: { 201: r("Cuenta creada"), 400: r("Datos inválidos o contraseña débil", ref("Error")), 409: r("Correo ya registrado") },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Autenticación"],
        summary: "Inicia sesión (requiere CAPTCHA; bloquea tras 3 intentos fallidos)",
        requestBody: {
          required: true,
          content: json({
            type: "object",
            required: ["email", "password", "captchaId", "captchaTexto"],
            properties: {
              email: { type: "string" },
              password: { type: "string" },
              captchaId: { type: "string" },
              captchaTexto: { type: "string" },
            },
          }),
        },
        responses: { 200: r("{ token, usuario }"), 400: r("CAPTCHA incorrecto"), 401: r("Credenciales incorrectas"), 423: r("Cuenta bloqueada temporalmente") },
      },
    },
    "/api/auth/logout": {
      post: { tags: ["Autenticación"], summary: "Cierra sesión y registra la salida en el log", security: protegido, responses: { 200: r("Sesión cerrada") } },
    },
    "/api/auth/olvide-password": {
      post: {
        tags: ["Autenticación"],
        summary: "Envía un enlace de recuperación al correo (vence en 30 min)",
        requestBody: { required: true, content: json({ type: "object", required: ["email"], properties: { email: { type: "string" } } }) },
        responses: { 200: r("Mensaje genérico") },
      },
    },
    "/api/auth/restablecer-password": {
      post: {
        tags: ["Autenticación"],
        summary: "Define una nueva contraseña con el token recibido por correo",
        requestBody: {
          required: true,
          content: json({ type: "object", required: ["token", "password"], properties: { token: { type: "string" }, password: { type: "string" } } }),
        },
        responses: { 200: r("Contraseña actualizada"), 400: r("Token inválido o contraseña débil") },
      },
    },
    "/api/productos/publico": {
      get: {
        tags: ["Productos"],
        summary: "Catálogo público (solo productos activos)",
        parameters: [{ name: "categoria", in: "query", schema: { type: "string" } }],
        responses: { 200: r("Lista de productos", { type: "array", items: ref("Producto") }) },
      },
    },
    "/api/productos": {
      get: {
        tags: ["Productos"],
        summary: "Lista productos (admin)",
        security: protegido,
        parameters: [
          { name: "estado", in: "query", schema: { type: "string", enum: ["activos", "inactivos", "todos"], default: "activos" } },
          { name: "q", in: "query", schema: { type: "string" }, description: "Busca por nombre" },
          { name: "categoria", in: "query", schema: { type: "string" } },
        ],
        responses: { 200: r("Lista de productos", { type: "array", items: ref("Producto") }), 401: r("Sin sesión"), 403: r("Sin permiso") },
      },
      post: {
        tags: ["Productos"],
        summary: "Crea un producto (admin)",
        security: protegido,
        requestBody: { required: true, content: json(ref("ProductoEntrada")) },
        responses: { 201: r("Producto creado", ref("Producto")), 400: r("Datos inválidos", ref("Error")) },
      },
    },
    "/api/productos/{id}": {
      get: { tags: ["Productos"], summary: "Obtiene un producto (admin)", security: protegido, parameters: [idParam], responses: { 200: r("Producto", ref("Producto")), 404: r("No encontrado") } },
      put: {
        tags: ["Productos"],
        summary: "Actualiza un producto (admin)",
        security: protegido,
        parameters: [idParam],
        requestBody: { required: true, content: json(ref("ProductoEntrada")) },
        responses: { 200: r("Producto actualizado", ref("Producto")), 400: r("Datos inválidos", ref("Error")), 404: r("No encontrado") },
      },
      delete: { tags: ["Productos"], summary: "Eliminación LÓGICA (activo = false)", security: protegido, parameters: [idParam], responses: { 200: r("Eliminado lógicamente"), 404: r("No encontrado") } },
    },
    "/api/productos/{id}/restaurar": {
      patch: { tags: ["Productos"], summary: "Restaura un producto eliminado lógicamente", security: protegido, parameters: [idParam], responses: { 200: r("Producto restaurado", ref("Producto")) } },
    },
    "/api/paqueterias": {
      get: {
        tags: ["Paqueterías"],
        summary: "Lista paqueterías (público: solo activas; admin puede usar estado)",
        parameters: [
          { name: "ciudad", in: "query", schema: { type: "string", enum: ["La Paz", "El Alto"] } },
          { name: "estado", in: "query", schema: { type: "string", enum: ["activos", "inactivos", "todos"], default: "activos" }, description: "Solo lo respeta un administrador con token" },
          { name: "q", in: "query", schema: { type: "string" } },
        ],
        responses: { 200: r("Lista de paqueterías", { type: "array", items: ref("Paqueteria") }) },
      },
      post: {
        tags: ["Paqueterías"],
        summary: "Agrega una paquetería (solo admin)",
        security: protegido,
        requestBody: { required: true, content: json(ref("PaqueteriaEntrada")) },
        responses: { 201: r("Paquetería creada", ref("Paqueteria")), 400: r("Datos inválidos", ref("Error")), 401: r("Sin sesión"), 403: r("Sin permiso") },
      },
    },
    "/api/paqueterias/{id}": {
      get: { tags: ["Paqueterías"], summary: "Detalle de una paquetería", parameters: [idParam], responses: { 200: r("Paquetería", ref("Paqueteria")), 404: r("No encontrada") } },
      put: {
        tags: ["Paqueterías"],
        summary: "Edita una paquetería (solo admin)",
        security: protegido,
        parameters: [idParam],
        requestBody: { required: true, content: json(ref("PaqueteriaEntrada")) },
        responses: { 200: r("Paquetería actualizada", ref("Paqueteria")), 400: r("Datos inválidos", ref("Error")), 404: r("No encontrada") },
      },
      delete: { tags: ["Paqueterías"], summary: "Eliminación LÓGICA (activo = false, solo admin)", security: protegido, parameters: [idParam], responses: { 200: r("Eliminada lógicamente"), 404: r("No encontrada") } },
    },
    "/api/paqueterias/{id}/restaurar": {
      patch: { tags: ["Paqueterías"], summary: "Restaura una paquetería eliminada (solo admin)", security: protegido, parameters: [idParam], responses: { 200: r("Paquetería restaurada", ref("Paqueteria")) } },
    },
    "/api/reportes/estadisticas": {
      get: { tags: ["Reportes"], summary: "Datos para el gráfico: productos, stock y valor por categoría", security: protegido, responses: { 200: r("Estadísticas") } },
    },
    "/api/reportes/inventario.pdf": {
      get: {
        tags: ["Reportes"],
        summary: "Reporte de inventario en PDF",
        security: protegido,
        responses: { 200: { description: "Archivo PDF", content: { "application/pdf": { schema: { type: "string", format: "binary" } } } } },
      },
    },
    "/api/logs": {
      get: {
        tags: ["Logs"],
        summary: "Log de accesos: usuario, IP, evento, navegador, fecha y hora (admin)",
        security: protegido,
        parameters: [
          { name: "evento", in: "query", schema: { type: "string", enum: ["ingreso", "salida", "intento_fallido"] } },
          { name: "q", in: "query", schema: { type: "string" }, description: "Filtra por correo" },
          { name: "limite", in: "query", schema: { type: "integer", default: 200 } },
        ],
        responses: { 200: r("Lista de eventos") },
      },
    },
  },
};
