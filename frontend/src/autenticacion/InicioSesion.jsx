import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { api } from "../servicios/api";
import { useAutenticacion } from "./ContextoAutenticacion";
import { emailValido } from "../utilidades/validaciones";

export default function InicioSesion() {
  const { login } = useAutenticacion();
  const navigate = useNavigate();
  const ubicacion = useLocation();

  const [form, setForm] = useState({ email: "", password: "", captchaTexto: "" });
  const [captcha, setCaptcha] = useState({ id: "", svg: "" });
  const [error, setError] = useState("");
  const [bloqueado, setBloqueado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const cargarCaptcha = useCallback(
    () =>
      api("/auth/captcha")
        .then((c) => {
          setCaptcha(c);
          setForm((f) => ({ ...f, captchaTexto: "" }));
        })
        .catch((e) => setError(e.message)),
    []
  );

  useEffect(() => {
    cargarCaptcha();
  }, [cargarCaptcha]);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setError("");
    setBloqueado(false);

    if (!emailValido(form.email)) return setError("Ingresa un correo electrónico válido");
    if (!form.password) return setError("Ingresa tu contraseña");
    if (!form.captchaTexto.trim()) return setError("Escribe el texto de la imagen");

    setCargando(true);
    try {
      const { token, usuario } = await api("/auth/login", {
        method: "POST",
        body: {
          email: form.email.trim(),
          password: form.password,
          captchaId: captcha.id,
          captchaTexto: form.captchaTexto,
        },
      });
      login(token, usuario);
      navigate(usuario.rol === "admin" ? ubicacion.state?.desde || "/admin" : "/");
    } catch (err) {
      setError(err.message);
      setBloqueado(err.status === 423);
      cargarCaptcha(); // cada captcha sirve una sola vez
    } finally {
      setCargando(false);
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: 440 }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h3 className="mb-3 text-center">Iniciar sesión</h3>

          {error && <Alert variant={bloqueado ? "danger" : "warning"}>{error}</Alert>}

          <Form onSubmit={enviar} noValidate>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control type="email" name="email" value={form.email} onChange={cambiar} autoComplete="username" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control type="password" name="password" value={form.password} onChange={cambiar} autoComplete="current-password" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="captchaTexto">
              <Form.Label>Verificación</Form.Label>
              <div className="d-flex align-items-center gap-2 mb-2">
                {captcha.svg && (
                  <img
                    src={`data:image/svg+xml;utf8,${encodeURIComponent(captcha.svg)}`}
                    alt="CAPTCHA"
                    style={{ borderRadius: 6, maxWidth: "100%" }}
                  />
                )}
                <Button variant="outline-secondary" size="sm" onClick={cargarCaptcha} aria-label="Cambiar imagen">
                  ↻
                </Button>
              </div>
              <Form.Control
                name="captchaTexto"
                value={form.captchaTexto}
                onChange={cambiar}
                placeholder="Escribe los caracteres de la imagen"
                autoComplete="off"
              />
            </Form.Group>

            <Button type="submit" variant="dark" className="w-100" disabled={cargando}>
              {cargando ? "Ingresando..." : "Ingresar"}
            </Button>
          </Form>

          <div className="d-flex justify-content-between mt-3 small">
            <Link to="/olvide-password">¿Olvidaste tu contraseña?</Link>
            <Link to="/registro">Crear cuenta</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
