import { Router } from "express";
import { body } from "express-validator";
import { validar } from "../intermediarios/validar.js";
import { autenticar } from "../intermediarios/autenticacion.js";
import * as c from "../controladores/autenticacion.controlador.js";

const router = Router();

const email = body("email").trim().toLowerCase().isEmail().withMessage("Correo electrónico inválido").isLength({ max: 120 });
const password = body("password")
  .isString().withMessage("La contraseña es obligatoria")
  .isLength({ min: 8, max: 64 }).withMessage("La contraseña debe tener entre 8 y 64 caracteres");

router.get("/captcha", c.captcha);

router.post(
  "/registro",
  body("nombre")
    .trim()
    .isLength({ min: 3, max: 80 }).withMessage("El nombre debe tener entre 3 y 80 caracteres")
    .matches(/^[\p{L}\s.'-]+$/u).withMessage("El nombre solo puede tener letras y espacios"),
  email,
  password,
  validar,
  c.registro
);

router.post(
  "/login",
  email,
  body("password").isString().notEmpty().withMessage("La contraseña es obligatoria"),
  body("captchaId").isString().notEmpty().withMessage("Falta el captcha"),
  body("captchaTexto").isString().notEmpty().withMessage("Escribe el texto de la imagen"),
  validar,
  c.login
);

router.post("/logout", autenticar, c.logout);

router.post("/olvide-password", email, validar, c.olvidePassword);

router.post(
  "/restablecer-password",
  body("token").isString().isLength({ min: 20, max: 200 }).withMessage("Token inválido"),
  password,
  validar,
  c.restablecerPassword
);

export default router;
