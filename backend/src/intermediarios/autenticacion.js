import jwt from "jsonwebtoken";

// Verifica el token JWT que viene en el encabezado Authorization: Bearer <token>
export function autenticar(req, res, next) {
  const cabecera = req.headers.authorization || "";
  const token = cabecera.startsWith("Bearer ") ? cabecera.slice(7) : null;
  if (!token) return res.status(401).json({ mensaje: "Debes iniciar sesión" });
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ mensaje: "Sesión inválida o expirada" });
  }
}

// Permisos por rol: soloRoles("admin")
export const soloRoles = (...roles) => (req, res, next) =>
  roles.includes(req.usuario?.rol)
    ? next()
    : res.status(403).json({ mensaje: "No tienes permiso para esta acción" });

// Si viene un token válido llena req.usuario; si no, sigue como visitante (sin error)
export function autenticarOpcional(req, res, next) {
  const cabecera = req.headers.authorization || "";
  const token = cabecera.startsWith("Bearer ") ? cabecera.slice(7) : null;
  if (token) {
    try {
      req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      /* token inválido: se trata como visitante */
    }
  }
  next();
}
