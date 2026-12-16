// IP real del cliente (funciona detrás del proxy de Render, Railway, etc.)
export function obtenerIp(req) {
  const ip = req.ip || req.socket?.remoteAddress || "";
  if (ip === "::1") return "127.0.0.1";
  return ip.replace("::ffff:", "");
}

// Convierte el User-Agent en algo legible: "Chrome (móvil)", "Firefox", etc.
export function obtenerNavegador(req) {
  const ua = req.headers["user-agent"] || "";
  let nombre = "Desconocido";
  if (/Edg\//.test(ua)) nombre = "Edge";
  else if (/OPR\/|Opera/.test(ua)) nombre = "Opera";
  else if (/Firefox\//.test(ua)) nombre = "Firefox";
  else if (/Chrome\//.test(ua)) nombre = "Chrome";
  else if (/Safari\//.test(ua)) nombre = "Safari";
  else if (/curl|PostmanRuntime|node/i.test(ua)) nombre = ua.split("/")[0].slice(0, 30);
  const movil = /Android|iPhone|iPad|Mobile/i.test(ua) ? " (móvil)" : "";
  return nombre + movil;
}
