// En desarrollo, Vite redirige /api al backend (ver vite.config.js).
// En producción define VITE_API_URL con la dirección del backend publicado.
const BASE = import.meta.env.VITE_API_URL || "";

export const getToken = () => localStorage.getItem("dak_token");

function crearError(mensaje, status, errores) {
  const e = new Error(mensaje);
  e.status = status;
  e.errores = errores || [];
  return e;
}

export async function api(ruta, { method = "GET", body, blob = false } = {}) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let res;
  try {
    res = await fetch(`${BASE}/api${ruta}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw crearError("No se pudo conectar con el servidor", 0);
  }

  // Sesión vencida: se limpia y se envía al login
  if (res.status === 401 && token && !ruta.startsWith("/auth/login")) {
    localStorage.removeItem("dak_token");
    localStorage.removeItem("dak_usuario");
    window.location.assign("/login");
  }

  if (blob && res.ok) return res.blob();
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw crearError(data.mensaje || "Error del servidor", res.status, data.errores);
  return data;
}
