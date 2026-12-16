import { useState } from "react";
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { api } from "../servicios/api";
import { CIUDADES_SLUG, limpiarEnlace, validarPaqueteria } from "./enlaces";

// Formulario para agregar o editar (solo se muestra al administrador)
export default function FormularioPaqueteria({ paqueteria, ciudadInicial, onHide, onGuardado }) {
  const [form, setForm] = useState(
    paqueteria
      ? {
          nombre: paqueteria.nombre,
          ciudad: paqueteria.ciudad,
          logo: paqueteria.logo || "",
          direccion: paqueteria.direccion || "",
          mapaUrl: paqueteria.mapaUrl || "",
          videoUrl: paqueteria.videoUrl || "",
          descripcion: paqueteria.descripcion || "",
        }
      : { nombre: "", ciudad: ciudadInicial, logo: "", direccion: "", mapaUrl: "", videoUrl: "", descripcion: "" }
  );
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function guardar(ev) {
    ev.preventDefault();
    const errs = validarPaqueteria(form);
    setErrores(errs);
    if (Object.keys(errs).length) return;

    const datos = {
      nombre: form.nombre.trim(),
      ciudad: form.ciudad,
      logo: limpiarEnlace(form.logo),
      direccion: form.direccion.trim(),
      mapaUrl: limpiarEnlace(form.mapaUrl),
      videoUrl: limpiarEnlace(form.videoUrl),
      descripcion: form.descripcion.trim(),
    };

    setGuardando(true);
    try {
      if (paqueteria) await api(`/paqueterias/${paqueteria.id}`, { method: "PUT", body: datos });
      else await api("/paqueterias", { method: "POST", body: datos });
      onGuardado(paqueteria ? "Paquetería actualizada" : "Paquetería agregada");
    } catch (e) {
      if (e.errores.length) setErrores(Object.fromEntries(e.errores.map((x) => [x.campo, x.mensaje])));
      else setErrores({ general: e.message });
      setGuardando(false);
    }
  }

  return (
    <Modal show onHide={onHide} centered scrollable>
      <Form onSubmit={guardar} noValidate>
        <Modal.Header closeButton>
          <Modal.Title>{paqueteria ? "Editar paquetería" : "Agregar paquetería"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {errores.general && <Alert variant="danger">{errores.general}</Alert>}

          <Form.Group className="mb-3" controlId="pq-nombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control name="nombre" value={form.nombre} onChange={cambiar} isInvalid={!!errores.nombre} />
            <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="pq-ciudad">
            <Form.Label>Ciudad</Form.Label>
            <Form.Select name="ciudad" value={form.ciudad} onChange={cambiar} isInvalid={!!errores.ciudad}>
              {Object.values(CIUDADES_SLUG).map((c) => <option key={c}>{c}</option>)}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errores.ciudad}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="pq-logo">
            <Form.Label>Logo (enlace de la imagen)</Form.Label>
            <Form.Control name="logo" value={form.logo} onChange={cambiar} placeholder="https://..." isInvalid={!!errores.logo} />
            <Form.Control.Feedback type="invalid">{errores.logo}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="pq-direccion">
            <Form.Label>Dirección (opcional)</Form.Label>
            <Form.Control name="direccion" value={form.direccion} onChange={cambiar} isInvalid={!!errores.direccion} />
            <Form.Control.Feedback type="invalid">{errores.direccion}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="pq-mapa">
            <Form.Label>Ubicación en Google Maps (enlace)</Form.Label>
            <Form.Control name="mapaUrl" value={form.mapaUrl} onChange={cambiar} placeholder="https://www.google.com/maps/..." isInvalid={!!errores.mapaUrl} />
            <Form.Control.Feedback type="invalid">{errores.mapaUrl}</Form.Control.Feedback>
            <Form.Text muted>
              Lo más seguro: en Google Maps pulsa Compartir → Incorporar un mapa → Copiar HTML y pégalo aquí.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3" controlId="pq-video">
            <Form.Label>Video de cómo llegar (enlace)</Form.Label>
            <Form.Control name="videoUrl" value={form.videoUrl} onChange={cambiar} placeholder="https://www.youtube.com/watch?v=..." isInvalid={!!errores.videoUrl} />
            <Form.Control.Feedback type="invalid">{errores.videoUrl}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="pq-descripcion">
            <Form.Label>Descripción (opcional)</Form.Label>
            <Form.Control as="textarea" rows={2} name="descripcion" value={form.descripcion} onChange={cambiar} isInvalid={!!errores.descripcion} />
            <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide}>Cancelar</Button>
          <Button type="submit" variant="dark" disabled={guardando}>{guardando ? "Guardando..." : "Guardar"}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
