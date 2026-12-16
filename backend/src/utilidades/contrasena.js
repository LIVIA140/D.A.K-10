import bcrypt from "bcryptjs";

// Clasifica la contraseña como "debil", "intermedio" o "fuerte"
export function evaluarPassword(p = "") {
  const tiene = {
    minuscula: /[a-z]/.test(p),
    mayuscula: /[A-Z]/.test(p),
    numero: /\d/.test(p),
    simbolo: /[^A-Za-z0-9]/.test(p),
  };
  const clases = Object.values(tiene).filter(Boolean).length;
  let nivel = "debil";
  if (p.length >= 12 && clases === 4) nivel = "fuerte";
  else if (p.length >= 8 && clases >= 3) nivel = "intermedio";
  return { nivel, clases, longitud: p.length };
}

// Se guarda siempre el hash (bcrypt con sal), nunca la contraseña original
export const hashPassword = (p) => bcrypt.hash(p, 10);
export const compararPassword = (p, hash) => bcrypt.compare(p, hash);
