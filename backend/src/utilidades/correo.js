import nodemailer from "nodemailer";

export async function enviarCorreoRecuperacion(destino, enlace) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

  // Sin SMTP configurado (modo desarrollo): el enlace se muestra en la consola del backend
  if (!SMTP_HOST) {
    console.log(`\n[RECUPERAR CONTRASEÑA] Enlace para ${destino}:\n${enlace}\n`);
    return;
  }

  const transporte = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });

  await transporte.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: destino,
    subject: "Recuperar contraseña - D.A.K",
    text: `Recibimos una solicitud para restablecer tu contraseña.\n\nEntra a este enlace (válido por 30 minutos):\n${enlace}\n\nSi no fuiste tú, ignora este mensaje.`,
  });
}
