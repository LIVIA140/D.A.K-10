import { Navigate, useLocation } from "react-router-dom";
import { useAutenticacion } from "./ContextoAutenticacion";

// <RutaProtegida roles={["admin"]}> ... </RutaProtegida>
export default function RutaProtegida({ roles, children }) {
  const { usuario } = useAutenticacion();
  const ubicacion = useLocation();

  if (!usuario) return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to="/" replace />;
  return children;
}
