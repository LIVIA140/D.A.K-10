import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { api } from "../servicios/api";
import MedidorContrasena from "./MedidorContrasena";
import { evaluarPassword } from "../utilidades/validaciones";

export default function RestablecerContrasena() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [listo, setListo] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    if (evaluarPassword(password).nivel === "debil") return setMensaje({ tipo: "warning", texto: "La contraseña es débil" });
    if (password !== confirmar) return setMensaje({ tipo: "warning", texto: "Las contraseñas no coinciden" });

    setCargando(true);
    try {
      const r = await api("/auth/restablecer-password", { method: "POST", body: { token, password } });
      setMensaje({ tipo: "success", texto: r.mensaje });
      setListo(true);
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
          <h3 className="mb-3 text-center">Nueva contraseña</h3>

          {mensaje && <Alert variant={mensaje.tipo}>{mensaje.texto}</Alert>}

          {listo ? (
            <Link to="/login" className="btn btn-dark w-100">Ir a iniciar sesión</Link>
          ) : (
            <Form onSubmit={enviar} noValidate>
              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Nueva contraseña</Form.Label>
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
                <MedidorContrasena password={password} />
              </Form.Group>
              <Form.Group className="mb-3" controlId="confirmar">
                <Form.Label>Repite la contraseña</Form.Label>
                <Form.Control type="password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} autoComplete="new-password" />
              </Form.Group>
              <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
                {cargando ? "Guardando..." : "Guardar contraseña"}
              </Button>
            </Form>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}
