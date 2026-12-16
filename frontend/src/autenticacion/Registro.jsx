import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { api } from "../servicios/api";
import MedidorContrasena from "./MedidorContrasena";
import { emailValido, evaluarPassword } from "../utilidades/validaciones";

export default function Registro() {
  const [form, setForm] = useState({ nombre: "", email: "", password: "", confirmar: "" });
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function validar() {
    const e = {};
    if (!/^[\p{L}\s.'-]{3,80}$/u.test(form.nombre.trim())) e.nombre = "Entre 3 y 80 caracteres, solo letras y espacios";
    if (!emailValido(form.email)) e.email = "Correo electrónico inválido";
    if (evaluarPassword(form.password).nivel === "debil") e.password = "La contraseña es débil";
    if (form.password !== form.confirmar) e.confirmar = "Las contraseñas no coinciden";
    return e;
  }

  async function enviar(ev) {
    ev.preventDefault();
    setMensaje(null);
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;

    setCargando(true);
    try {
      const r = await api("/auth/registro", {
        method: "POST",
        body: { nombre: form.nombre.trim(), email: form.email.trim(), password: form.password },
      });
      setMensaje({ tipo: "success", texto: r.mensaje });
      setForm({ nombre: "", email: "", password: "", confirmar: "" });
    } catch (err) {
      if (err.errores.length) setErrores(Object.fromEntries(err.errores.map((x) => [x.campo, x.mensaje])));
      setMensaje({ tipo: "danger", texto: err.message });
    } finally {
      setCargando(false);
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: 480 }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h3 className="mb-3 text-center">Crear cuenta</h3>

          {mensaje && (
            <Alert variant={mensaje.tipo}>
              {mensaje.texto} {mensaje.tipo === "success" && <Link to="/login">Ir a iniciar sesión</Link>}
            </Alert>
          )}

          <Form onSubmit={enviar} noValidate>
            <Form.Group className="mb-3" controlId="nombre">
              <Form.Label>Nombre completo</Form.Label>
              <Form.Control name="nombre" value={form.nombre} onChange={cambiar} isInvalid={!!errores.nombre} />
              <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control type="email" name="email" value={form.email} onChange={cambiar} isInvalid={!!errores.email} />
              <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control type="password" name="password" value={form.password} onChange={cambiar} isInvalid={!!errores.password} autoComplete="new-password" />
              <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
              <MedidorContrasena password={form.password} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="confirmar">
              <Form.Label>Repite la contraseña</Form.Label>
              <Form.Control type="password" name="confirmar" value={form.confirmar} onChange={cambiar} isInvalid={!!errores.confirmar} autoComplete="new-password" />
              <Form.Control.Feedback type="invalid">{errores.confirmar}</Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
              {cargando ? "Creando..." : "Registrarme"}
            </Button>
          </Form>

          <p className="text-center mt-3 mb-0 small">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
