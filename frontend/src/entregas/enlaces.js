// Ciudades: el valor de la URL (/entregas/lapaz) → nombre que se guarda en la base de datos
export const CIUDADES_SLUG = { lapaz: "La Paz", elalto: "El Alto" };
export const slugDeCiudad = (ciudad) => Object.keys(CIUDADES_SLUG).find((k) => CIUDADES_SLUG[k] === ciudad);

export const HOSTS_MAPA = ["google.com", "google.com.bo", "goo.gl", "g.page"];

export function hostEn(url, sufijos) {
  try {
    const h = new URL(url).hostname.toLowerCase();
    return sufijos.some((s) => h === s || h.endsWith("." + s));
  } catch {
    return false;
  }
}

export const esHttp = (v) => {
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};

// Si el admin pega todo el código <iframe ...> de "Incorporar un mapa", se toma solo el src
export function limpiarEnlace(texto = "") {
  const t = texto.trim();
  const m = t.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  return (m ? m[1] : t).replace(/&amp;/g, "&");
}

// Convierte un enlace de Google Maps en uno que se pueda mostrar dentro de la página.
// Devuelve null si no se puede (en ese caso solo se muestra el botón "Abrir en Google Maps").
export function mapaEmbed(url) {
  if (!url || !hostEn(url, ["google.com", "google.com.bo"])) return null;
  const u = new URL(url);
  if (u.pathname.startsWith("/maps/embed")) return u.href; // el que da Google en "Compartir → Incorporar un mapa"

  let q = u.searchParams.get("q") || u.searchParams.get("query");
  if (!q) {
    const coords = u.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coords) q = `${coords[1]},${coords[2]}`;
  }
  if (!q) {
    const lugar = u.pathname.match(/\/maps\/place\/([^/]+)/);
    if (lugar) q = decodeURIComponent(lugar[1].replace(/\+/g, " "));
  }
  return q ? `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed` : null;
}

// Tipo de video según el enlace: YouTube (se incrusta), archivo mp4/webm, u otro (solo enlace)
export function videoInfo(url) {
  if (!url || !esHttp(url)) return null;
  const u = new URL(url);
  const h = u.hostname.replace(/^www\./, "").toLowerCase();
  let id = null;
  if (h === "youtu.be") id = u.pathname.slice(1);
  else if (h === "youtube.com" || h === "m.youtube.com" || h === "youtube-nocookie.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v");
    else id = (u.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{6,})/) || [])[1];
  }
  if (id && /^[\w-]{6,20}$/.test(id)) return { tipo: "iframe", src: `https://www.youtube.com/embed/${id}` };
  if (/\.(mp4|webm|ogg)$/i.test(u.pathname)) return { tipo: "video", src: url };
  return { tipo: "enlace", src: url };
}

export const iniciales = (nombre = "") =>
  nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

export function validarPaqueteria(f) {
  const e = {};
  const nombre = f.nombre.trim();
  if (nombre.length < 2 || nombre.length > 80) e.nombre = "Debe tener entre 2 y 80 caracteres";
  if (!Object.values(CIUDADES_SLUG).includes(f.ciudad)) e.ciudad = "Elige La Paz o El Alto";

  const logo = limpiarEnlace(f.logo);
  if (logo && !esHttp(logo)) e.logo = "Debe ser un enlace que empiece con http:// o https://";

  if (f.direccion.length > 200) e.direccion = "Máximo 200 caracteres";

  const mapa = limpiarEnlace(f.mapaUrl);
  if (mapa && (!esHttp(mapa) || !hostEn(mapa, HOSTS_MAPA))) e.mapaUrl = "Debe ser un enlace de Google Maps";

  const video = limpiarEnlace(f.videoUrl);
  if (video && !esHttp(video)) e.videoUrl = "Debe ser un enlace que empiece con http:// o https://";

  if (f.descripcion.length > 300) e.descripcion = "Máximo 300 caracteres";
  return e;
}
