import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Spinner } from "react-bootstrap";
import { api } from "../servicios/api";
import { useAutenticacion } from "../autenticacion/ContextoAutenticacion";
import { CIUDADES_SLUG, mapaEmbed, videoInfo } from "./enlaces";
import LogoPaqueteria from "./LogoPaqueteria";
import FormularioPaqueteria from "./FormularioPaqueteria";
import "./paqueterias.css";

// Ruta: /entregas/lapaz/3
export default function DetallePaqueteria() {
  const { ciudad: slug = "", id } = useParams();
  const clave = slug.toLowerCase();
  if (!CIUDADES_SLUG[clave]) return <Navigate to="/Entregas" replace />;
  return <Detalle key={id} slug={clave} id={id} />;
}

function Detalle({ slug, id }) {
  const { usuario } = useAutenticacion();
  const esAdmin = usuario?.rol === "admin";
  const navigate = useNavigate();

  const [p, setP] = useState(null);
  const [error, setError] = useState("");
  const [editando, setEditando] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    api(`/paqueterias/${id}`)
      .then((d) => vivo && setP(d))
      .catch((e) => vivo && setError(e.message));
    return () => {
      vivo = false;
    };
  }, [id, version]);

  async function eliminar() {
    if (!window.confirm(`¿Eliminar "${p.nombre}"?\nPodrás restaurarla desde la lista.`)) return;
    try {
      await api(`/paqueterias/${p.id}`, { method: "DELETE" });
      navigate(`/entregas/${slug}`);
    } catch (e) {
      setError(e.message);
    }
  }

  if (error) {
    return (
      <div className="pq-pagina">
        <div className="pq-contenedor">
          <Alert variant="danger">{error}</Alert>
          <Link to={`/entregas/${slug}`}>‹ Volver a la lista</Link>
        </div>
      </div>
    );
  }
  if (!p) return <div className="text-center py-5"><Spinner animation="border" /></div>;

  const mapa = mapaEmbed(p.mapaUrl);
  const video = videoInfo(p.videoUrl);

  return (
    <div className="pq-pagina">
      <div className="pq-contenedor">
        <div className="pq-barra">
          <Link to={`/entregas/${slug}`} className="pq-volver" aria-label="Volver">‹</Link>
          <h1 className="pq-titulo">{p.nombre}</h1>
        </div>

        {esAdmin && (
          <div className="pq-admin-barra">
            <Button variant="outline-dark" onClick={() => setEditando(true)}>Editar</Button>
            <Button variant="outline-danger" onClick={eliminar}>Eliminar</Button>
            {!p.activo && <span className="text-muted small">Esta paquetería está eliminada (no la ven los visitantes)</span>}
          </div>
        )}

        <div className="pq-detalle-grid">
          <div className="pq-caja-logo">
            <LogoPaqueteria paqueteria={p} className="pq-detalle-logo" />
            <h2>{p.nombre}</h2>
            <p className="pq-ciudad">{p.ciudad}</p>
            {p.direccion && <p className="pq-direccion">📍 {p.direccion}</p>}
            {p.descripcion && <p className="pq-descripcion">{p.descripcion}</p>}
          </div>

          <div className="pq-caja-mapa">
            {mapa ? (
              <iframe
                title={`Ubicación de ${p.nombre}`}
                src={mapa}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="pq-sin-contenido">
                {p.mapaUrl ? "Este enlace no se puede mostrar dentro de la página." : "Ubicación no disponible"}
              </div>
            )}
            {p.mapaUrl && (
              <a className="btn btn-dark btn-sm pq-boton-mapa" href={p.mapaUrl} target="_blank" rel="noopener noreferrer">
                Abrir en Google Maps
              </a>
            )}
          </div>
        </div>

        <h3 className="pq-subtitulo">Cómo llegar</h3>
        <div className="pq-caja-video">
          {!video && <div className="pq-sin-contenido">Video no disponible</div>}
          {video?.tipo === "iframe" && (
            <iframe
              title={`Cómo llegar a ${p.nombre}`}
              src={video.src}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
          {video?.tipo === "video" && <video src={video.src} controls preload="metadata" />}
          {video?.tipo === "enlace" && (
            <div className="pq-sin-contenido">
              <a className="btn btn-dark" href={video.src} target="_blank" rel="noopener noreferrer">Ver video de cómo llegar</a>
            </div>
          )}
        </div>
      </div>

      {editando && (
        <FormularioPaqueteria
          paqueteria={p}
          ciudadInicial={p.ciudad}
          onHide={() => setEditando(false)}
          onGuardado={() => {
            setEditando(false);
            setVersion((v) => v + 1);
          }}
        />
      )}
    </div>
  );
}
