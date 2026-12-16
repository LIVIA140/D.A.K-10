import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Alert, Badge, Button, Form, Spinner } from "react-bootstrap";
import { api } from "../servicios/api";
import { useAutenticacion } from "../autenticacion/ContextoAutenticacion";
import { CIUDADES_SLUG } from "./enlaces";
import LogoPaqueteria from "./LogoPaqueteria";
import FormularioPaqueteria from "./FormularioPaqueteria";
import "./paqueterias.css";

// Ruta: /entregas/lapaz  o  /entregas/elalto
export default function ListaPaqueterias() {
  const { ciudad: slug = "" } = useParams();
  const clave = slug.toLowerCase();
  if (!CIUDADES_SLUG[clave]) return <Navigate to="/Entregas" replace />;
  return <Lista key={clave} slug={clave} ciudad={CIUDADES_SLUG[clave]} />;
}

function Lista({ slug, ciudad }) {
  const { usuario } = useAutenticacion();
  const esAdmin = usuario?.rol === "admin";

  const [items, setItems] = useState([]);
  const [estado, setEstado] = useState("activos");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [formulario, setFormulario] = useState(null); // null = cerrado, { paqueteria } = abierto

  const cargar = useCallback(() => {
    const params = new URLSearchParams({ ciudad });
    if (esAdmin) params.set("estado", estado);
    return api(`/paqueterias?${params}`)
      .then((datos) => {
        setItems(datos);
        setError("");
      })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [ciudad, esAdmin, estado]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  async function eliminar(p) {
    if (!window.confirm(`¿Eliminar "${p.nombre}"?\nNo se borra de la base de datos: podrás restaurarla después.`)) return;
    try {
      await api(`/paqueterias/${p.id}`, { method: "DELETE" });
      setMensaje({ tipo: "success", texto: `"${p.nombre}" eliminada (eliminación lógica)` });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }
  }

  async function restaurar(p) {
    try {
      await api(`/paqueterias/${p.id}/restaurar`, { method: "PATCH" });
      setMensaje({ tipo: "success", texto: `"${p.nombre}" restaurada` });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }
  }

  return (
    <div className="pq-pagina">
      <div className="pq-contenedor">
        <div className="pq-barra">
          <Link to="/Entregas" className="pq-volver" aria-label="Volver">‹</Link>
          <h1 className="pq-titulo">Paqueterías de {ciudad}</h1>
        </div>

        {esAdmin && (
          <div className="pq-admin-barra">
            <Button variant="dark" onClick={() => setFormulario({ paqueteria: null })}>
              + Agregar paquetería
            </Button>
            <Form.Select value={estado} onChange={(e) => setEstado(e.target.value)} style={{ maxWidth: 200 }} aria-label="Filtrar por estado">
              <option value="activos">Activas</option>
              <option value="inactivos">Eliminadas</option>
              <option value="todos">Todas</option>
            </Form.Select>
          </div>
        )}

        {mensaje && (
          <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje(null)}>
            {mensaje.texto}
          </Alert>
        )}
        {error && <Alert variant="danger">{error}</Alert>}

        {cargando ? (
          <div className="text-center py-5"><Spinner animation="border" /></div>
        ) : items.length === 0 ? (
          <p className="pq-vacio">
            {esAdmin ? "No hay paqueterías en esta lista. Usa “Agregar paquetería”." : `Aún no hay paqueterías registradas en ${ciudad}.`}
          </p>
        ) : (
          <div className="pq-grid">
            {items.map((p) => (
              <div className="pq-card-wrap" key={p.id}>
                <Link to={`/entregas/${slug}/${p.id}`} className={`pq-card ${p.activo ? "" : "pq-card-inactiva"}`}>
                  <LogoPaqueteria paqueteria={p} className="pq-card-logo" />
                  <h3>{p.nombre}</h3>
                  {!p.activo && <Badge bg="secondary">Eliminada</Badge>}
                </Link>

                {esAdmin && (
                  <div className="pq-acciones">
                    {p.activo ? (
                      <>
                        <Button size="sm" variant="outline-dark" onClick={() => setFormulario({ paqueteria: p })}>Editar</Button>
                        <Button size="sm" variant="outline-danger" onClick={() => eliminar(p)}>Eliminar</Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline-success" onClick={() => restaurar(p)}>Restaurar</Button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {formulario && (
        <FormularioPaqueteria
          paqueteria={formulario.paqueteria}
          ciudadInicial={ciudad}
          onHide={() => setFormulario(null)}
          onGuardado={(texto) => {
            setFormulario(null);
            setMensaje({ tipo: "success", texto });
            cargar();
          }}
        />
      )}
    </div>
  );
}
