import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { Op } from "sequelize";
import { Usuario, LogAcceso } from "../modelos/index.js";
import { evaluarPassword, hashPassword, compararPassword } from "../utilidades/contrasena.js";
import { generarCaptcha, verificarCaptcha } from "../utilidades/captcha.js";
import { obtenerIp, obtenerNavegador } from "../utilidades/cliente.js";
import { enviarCorreoRecuperacion } from "../utilidades/correo.js";

const MAX_INTENTOS = Number(process.env.MAX_INTENTOS || 3);
const MINUTOS_BLOQUEO = Number(process.env.MINUTOS_BLOQUEO || 5);

const registrarLog = (req, evento, usuario, usuarioId = null) =>
  LogAcceso.create({
    usuarioId,
    usuario,
    evento,
    ip: obtenerIp(req),
    navegador: obtenerNavegador(req),
  });

export function captcha(req, res) {
  res.json(generarCaptcha());
}

export async function registro(req, res, next) {
  try {
    const { nombre, email, password } = req.body;

    if (evaluarPassword(password).nivel === "debil") {
      return res.status(400).json({
        mensaje:
          "La contraseña es débil. Usa al menos 8 caracteres combinando mayúsculas, minúsculas, números y símbolos.",
      });
    }
    if (await Usuario.findOne({ where: { email } })) {
      return res.status(409).json({ mensaje: "Ese correo ya está registrado" });
    }

    const u = await Usuario.create({
      nombre,
      email,
      passwordHash: await hashPassword(password),
      rol: "cliente", // los administradores se crean con el seed, nunca desde el registro público
    });

    res.status(201).json({
      mensaje: "Cuenta creada correctamente. Ya puedes iniciar sesión.",
      nivelPassword: evaluarPassword(password).nivel,
      usuario: { id: u.id, nombre: u.nombre, email: u.email },
    });
  } catch (e) {
    next(e);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password, captchaId, captchaTexto } = req.body;

    if (!verificarCaptcha(captchaId, captchaTexto)) {
      return res.status(400).json({ mensaje: "El texto de la imagen (CAPTCHA) es incorrecto" });
    }

    const u = await Usuario.findOne({ where: { email } });
    if (!u) {
      await registrarLog(req, "intento_fallido", email);
      return res.status(401).json({ mensaje: "Correo o contraseña incorrectos" });
    }

    // ¿Cuenta bloqueada por demasiados intentos?
    if (u.bloqueadoHasta && u.bloqueadoHasta > new Date()) {
      const minutos = Math.ceil((u.bloqueadoHasta - new Date()) / 60000);
      return res.status(423).json({
        mensaje: `Cuenta bloqueada por demasiados intentos. Intenta de nuevo en ${minutos} minuto(s).`,
      });
    }

    const ok = await compararPassword(password, u.passwordHash);
    if (!ok) {
      // Si el bloqueo ya venció, se empieza a contar desde cero
      let intentos = (u.bloqueadoHasta ? 0 : u.intentosFallidos) + 1;
      let bloqueadoHasta = null;
      if (intentos >= MAX_INTENTOS) {
        bloqueadoHasta = new Date(Date.now() + MINUTOS_BLOQUEO * 60000);
        intentos = 0;
      }
      await u.update({ intentosFallidos: intentos, bloqueadoHasta });
      await registrarLog(req, "intento_fallido", u.email, u.id);

      if (bloqueadoHasta) {
        return res.status(423).json({
          mensaje: `Superaste ${MAX_INTENTOS} intentos. Cuenta bloqueada por ${MINUTOS_BLOQUEO} minuto(s).`,
        });
      }
      return res.status(401).json({
        mensaje: `Correo o contraseña incorrectos. Te quedan ${MAX_INTENTOS - intentos} intento(s).`,
      });
    }

    await u.update({ intentosFallidos: 0, bloqueadoHasta: null });
    await registrarLog(req, "ingreso", u.email, u.id);

    const token = jwt.sign(
      { id: u.id, email: u.email, rol: u.rol, nombre: u.nombre },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    res.json({
      token,
      usuario: { id: u.id, nombre: u.nombre, email: u.email, rol: u.rol },
    });
  } catch (e) {
    next(e);
  }
}

export async function logout(req, res, next) {
  try {
    await registrarLog(req, "salida", req.usuario.email, req.usuario.id);
    res.json({ mensaje: "Sesión cerrada" });
  } catch (e) {
    next(e);
  }
}

// Paso 1 de recuperación: se envía un enlace con un token de un solo uso (vence en 30 min)
export async function olvidePassword(req, res, next) {
  try {
    const { email } = req.body;
    const u = await Usuario.findOne({ where: { email } });

    if (u) {
      const token = crypto.randomBytes(32).toString("hex");
      await u.update({
        // En la BD se guarda solo el hash del token, por si alguien ve la tabla
        resetTokenHash: crypto.createHash("sha256").update(token).digest("hex"),
        resetExpira: new Date(Date.now() + 30 * 60000),
      });
      const base = (process.env.FRONTEND_URL || "http://localhost:5173").split(",")[0];
      await enviarCorreoRecuperacion(u.email, `${base}/restablecer/${token}`);
    }

    // Misma respuesta exista o no el correo (así no se revela qué correos están registrados)
    res.json({ mensaje: "Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña." });
  } catch (e) {
    next(e);
  }
}

// Paso 2: con el token del enlace se define la nueva contraseña
export async function restablecerPassword(req, res, next) {
  try {
    const { token, password } = req.body;

    if (evaluarPassword(password).nivel === "debil") {
      return res.status(400).json({ mensaje: "La nueva contraseña es débil." });
    }

    const hash = crypto.createHash("sha256").update(token).digest("hex");
    const u = await Usuario.findOne({
      where: { resetTokenHash: hash, resetExpira: { [Op.gt]: new Date() } },
    });
    if (!u) return res.status(400).json({ mensaje: "El enlace es inválido o ya venció. Solicita uno nuevo." });

    await u.update({
      passwordHash: await hashPassword(password),
      resetTokenHash: null,
      resetExpira: null,
      intentosFallidos: 0,
      bloqueadoHasta: null,
    });
    res.json({ mensaje: "Contraseña actualizada. Ya puedes iniciar sesión." });
  } catch (e) {
    next(e);
  }
}
