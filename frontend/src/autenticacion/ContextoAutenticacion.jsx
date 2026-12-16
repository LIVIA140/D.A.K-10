import { createContext, useContext, useState } from "react";
import { api } from "../servicios/api";

const ContextoAutenticacion = createContext(null);

function leerUsuario() {
  try {
    return JSON.parse(localStorage.getItem("dak_usuario"));
  } catch {
    return null;
  }
}

export function ProveedorAutenticacion({ children }) {
  const [usuario, setUsuario] = useState(leerUsuario);

  const login = (token, datos) => {
    localStorage.setItem("dak_token", token);
    localStorage.setItem("dak_usuario", JSON.stringify(datos));
    setUsuario(datos);
  };

  const logout = async () => {
    try {
      await api("/auth/logout", { method: "POST" }); // registra la "salida" en el log
    } catch {
      /* si falla igual se cierra la sesión en el navegador */
    }
    localStorage.removeItem("dak_token");
    localStorage.removeItem("dak_usuario");
    setUsuario(null);
  };

  return <ContextoAutenticacion.Provider value={{ usuario, login, logout }}>{children}</ContextoAutenticacion.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAutenticacion() {
  return useContext(ContextoAutenticacion);
}
