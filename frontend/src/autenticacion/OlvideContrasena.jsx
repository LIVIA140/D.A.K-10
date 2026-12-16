import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { api } from "../servicios/api";
import { emailValido } from "../utilidades/validaciones";

export default function OlvideContrasena() {
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    if (!emailValido(email)) return setMensaje({ tipo: "warning", texto: "Ingresa un correo electrónico válido" });
    setCargando(true);
    try {
      const r = await api("/auth/olvide-password", { method: "POST", body: { email: email.trim() } });
      setMensaje({ tipo: "success", texto: r.mensaje });
    } catch (err) {
      setMensaje({ tipo: "danger", texto: err.message });
    } finally {
      setCargando(false);
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: 440 }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h3 className="mb-2 text-center">Recuperar contraseña</h3>
          <p className="text-muted small text-center">Te enviaremos un enlace para crear una contraseña nueva.</p>

          {mensaje && <Alert variant={mensaje.tipo}>{mensaje.texto}</Alert>}

          <Form onSubmit={enviar} noValidate>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Form.Group>
            <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
              {cargando ? "Enviando..." : "Enviar enlace"}
            </Button>
          </Form>

          <p className="text-center mt-3 mb-0 small">
            <Link to="/login">Volver a iniciar sesión</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
