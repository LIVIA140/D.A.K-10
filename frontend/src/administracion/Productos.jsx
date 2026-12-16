import { useCallback, useEffect, useState } from "react";
import { Alert, Badge, Button, Col, Form, Modal, Row, Spinner, Table } from "react-bootstrap";
import { api } from "../servicios/api";
import { CATEGORIAS, GENEROS, validarProducto } from "../utilidades/validaciones";

const VACIO = { nombre: "", categoria: CATEGORIAS[0], genero: GENEROS[0], precio: "", stock: "", descripcion: "", imagen: "" };

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [estado, setEstado] = useState("activos");
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState(null);

  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cargar = useCallback(async () => {
    setCargando(true);
    try {
      const params = new URLSearchParams({ estado });
      if (busqueda.trim()) params.set("q", busqueda.trim());
      setProductos(await api(`/productos?${params}`));
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    } finally {
      setCargando(false);
    }
  }, [estado, busqueda]);

  // Espera 300 ms después de escribir para no consultar en cada tecla
  useEffect(() => {
    const t = setTimeout(cargar, 300);
    return () => clearTimeout(t);
  }, [cargar]);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function abrirNuevo() {
    setEditando(null);
    setForm(VACIO);
    setErrores({});
    setModal(true);
  }

  function abrirEditar(p) {
    setEditando(p);
    setForm({
      nombre: p.nombre,
      categoria: p.categoria,
      genero: p.genero,
      precio: String(p.precio),
      stock: String(p.stock),
      descripcion: p.descripcion || "",
      imagen: p.imagen || "",
    });
    setErrores({});
    setModal(true);
  }

  async function guardar(ev) {
    ev.preventDefault();
    const errs = validarProducto(form);
    setErrores(errs);
    if (Object.keys(errs).length) return;

    setGuardando(true);
    const datos = {
      ...form,
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      descripcion: form.descripcion.trim(),
      imagen: form.imagen.trim(),
    };
    try {
      if (editando) await api(`/productos/${editando.id}`, { method: "PUT", body: datos });
      else await api("/productos", { method: "POST", body: datos });
      setModal(false);
      setMensaje({ tipo: "success", texto: editando ? "Producto actualizado" : "Producto creado" });
      cargar();
    } catch (e) {
      if (e.errores.length) setErrores(Object.fromEntries(e.errores.map((x) => [x.campo, x.mensaje])));
      else setErrores({ general: e.message });
    } finally {
      setGuardando(false);
    }
  }

  async function eliminar(p) {
    if (!window.confirm(`¿Eliminar "${p.nombre}"?\nNo se borra de la base de datos: podrás restaurarlo después.`)) return;
    try {
      await api(`/productos/${p.id}`, { method: "DELETE" });
      setMensaje({ tipo: "success", texto: "Producto eliminado (eliminación lógica)" });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }
  }

  async function restaurar(p) {
    try {
      await api(`/productos/${p.id}/restaurar`, { method: "PATCH" });
      setMensaje({ tipo: "success", texto: "Producto restaurado" });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }
  }

  return (
    <>
      {mensaje && (
        <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje(null)}>
          {mensaje.texto}
        </Alert>
      )}

      <Row className="g-2 mb-3">
        <Col xs={12} md={5}>
          <Form.Control placeholder="Buscar por nombre..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </Col>
        <Col xs={7} md={4}>
          <Form.Select value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="activos">Activos</option>
            <option value="inactivos">Eliminados</option>
            <option value="todos">Todos</option>
          </Form.Select>
        </Col>
        <Col xs={5} md={3} className="text-end">
          <Button variant="dark" onClick={abrirNuevo}>+ Nuevo producto</Button>
        </Col>
      </Row>

      {cargando ? (
        <div className="text-center py-5"><Spinner animation="border" /></div>
      ) : (
        <div className="table-responsive">
          <Table hover className="align-middle">
            <thead>
              <tr>
                <th>ID</th><th>Producto</th><th>Categoría</th><th>Género</th>
                <th className="text-end">Precio (Bs)</th><th className="text-end">Stock</th><th>Estado</th><th></th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 && (
                <tr><td colSpan={8} className="text-center text-muted py-4">No hay productos para mostrar</td></tr>
              )}
              {productos.map((p) => (
                <tr key={p.id} className={p.activo ? "" : "table-secondary"}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.categoria}</td>
                  <td>{p.genero}</td>
                  <td className="text-end">{p.precio.toFixed(2)}</td>
                  <td className="text-end">{p.stock}</td>
                  <td>{p.activo ? <Badge bg="success">Activo</Badge> : <Badge bg="secondary">Eliminado</Badge>}</td>
                  <td className="text-nowrap text-end">
                    {p.activo ? (
                      <>
                        <Button size="sm" variant="outline-dark" className="me-1" onClick={() => abrirEditar(p)}>Editar</Button>
                        <Button size="sm" variant="outline-danger" onClick={() => eliminar(p)}>Eliminar</Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline-success" onClick={() => restaurar(p)}>Restaurar</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      <Modal show={modal} onHide={() => setModal(false)} centered>
        <Form onSubmit={guardar} noValidate>
          <Modal.Header closeButton>
            <Modal.Title>{editando ? "Editar producto" : "Nuevo producto"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {errores.general && <Alert variant="danger">{errores.general}</Alert>}

            <Form.Group className="mb-3" controlId="nombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control name="nombre" value={form.nombre} onChange={cambiar} isInvalid={!!errores.nombre} />
              <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
            </Form.Group>

            <Row>
              <Col xs={12} sm={6}>
                <Form.Group className="mb-3" controlId="categoria">
                  <Form.Label>Categoría</Form.Label>
                  <Form.Select name="categoria" value={form.categoria} onChange={cambiar} isInvalid={!!errores.categoria}>
                    {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group className="mb-3" controlId="genero">
                  <Form.Label>Género</Form.Label>
                  <Form.Select name="genero" value={form.genero} onChange={cambiar} isInvalid={!!errores.genero}>
                    {GENEROS.map((g) => <option key={g}>{g}</option>)}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">{errores.genero}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col xs={6}>
                <Form.Group className="mb-3" controlId="precio">
                  <Form.Label>Precio (Bs)</Form.Label>
                  <Form.Control type="number" step="0.01" min="0" name="precio" value={form.precio} onChange={cambiar} isInvalid={!!errores.precio} />
                  <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col xs={6}>
                <Form.Group className="mb-3" controlId="stock">
                  <Form.Label>Stock</Form.Label>
                  <Form.Control type="number" step="1" min="0" name="stock" value={form.stock} onChange={cambiar} isInvalid={!!errores.stock} />
                  <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="descripcion">
              <Form.Label>Descripción (opcional)</Form.Label>
              <Form.Control as="textarea" rows={2} name="descripcion" value={form.descripcion} onChange={cambiar} isInvalid={!!errores.descripcion} />
              <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="imagen">
              <Form.Label>URL de la imagen (opcional)</Form.Label>
              <Form.Control name="imagen" value={form.imagen} onChange={cambiar} placeholder="https://..." isInvalid={!!errores.imagen} />
              <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setModal(false)}>Cancelar</Button>
            <Button type="submit" variant="dark" disabled={guardando}>{guardando ? "Guardando..." : "Guardar"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
