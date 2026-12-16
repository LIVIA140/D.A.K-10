import { useCallback, useEffect, useState } from "react";
import { Alert, Badge, Col, Form, Row, Spinner, Table } from "react-bootstrap";
import { api } from "../servicios/api";

const COLOR = { ingreso: "success", salida: "secondary", intento_fallido: "danger" };
const ETIQUETA = { ingreso: "Ingreso", salida: "Salida", intento_fallido: "Intento fallido" };

export default function Accesos() {
  const [logs, setLogs] = useState([]);
  const [evento, setEvento] = useState("");
  const [q, setQ] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true);
    try {
      const params = new URLSearchParams();
      if (evento) params.set("evento", evento);
      if (q.trim()) params.set("q", q.trim());
      setLogs(await api(`/logs?${params}`));
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, [evento, q]);

  useEffect(() => {
    const t = setTimeout(cargar, 300);
    return () => clearTimeout(t);
  }, [cargar]);

  return (
    <>
      <Row className="g-2 mb-3">
        <Col xs={12} md={6}>
          <Form.Control placeholder="Filtrar por correo..." value={q} onChange={(e) => setQ(e.target.value)} />
        </Col>
        <Col xs={12} md={4}>
          <Form.Select value={evento} onChange={(e) => setEvento(e.target.value)}>
            <option value="">Todos los eventos</option>
            <option value="ingreso">Ingresos</option>
            <option value="salida">Salidas</option>
            <option value="intento_fallido">Intentos fallidos</option>
          </Form.Select>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {cargando ? (
        <div className="text-center py-5"><Spinner animation="border" /></div>
      ) : (
        <div className="table-responsive">
          <Table hover size="sm" className="align-middle">
            <thead>
              <tr><th>Fecha y hora</th><th>Usuario</th><th>IP</th><th>Evento</th><th>Navegador</th></tr>
            </thead>
            <tbody>
              {logs.length === 0 && (
                <tr><td colSpan={5} className="text-center text-muted py-4">Sin registros</td></tr>
              )}
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="text-nowrap">{new Date(l.fecha).toLocaleString("es-BO")}</td>
                  <td>{l.usuario}</td>
                  <td>{l.ip}</td>
                  <td><Badge bg={COLOR[l.evento]}>{ETIQUETA[l.evento]}</Badge></td>
                  <td>{l.navegador}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </>
  );
}
