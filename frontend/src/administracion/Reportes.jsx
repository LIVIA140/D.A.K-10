import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Row, Spinner } from "react-bootstrap";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "../servicios/api";

export default function Reportes() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");
  const [descargando, setDescargando] = useState(false);

  useEffect(() => {
    let vivo = true;
    api("/reportes/estadisticas")
      .then((d) => vivo && setDatos(d))
      .catch((e) => vivo && setError(e.message));
    return () => {
      vivo = false;
    };
  }, []);

  async function descargarPdf() {
    setDescargando(true);
    try {
      const blob = await api("/reportes/inventario.pdf", { blob: true });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "reporte-inventario.pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(e.message);
    } finally {
      setDescargando(false);
    }
  }

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!datos) return <div className="text-center py-5"><Spinner animation="border" /></div>;

  const totalProductos = datos.reduce((s, d) => s + d.productos, 0);
  const totalStock = datos.reduce((s, d) => s + d.stock, 0);
  const totalValor = datos.reduce((s, d) => s + d.valor, 0);

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h4 className="mb-0">Resumen del inventario</h4>
        <Button variant="dark" onClick={descargarPdf} disabled={descargando}>
          {descargando ? "Generando..." : "Descargar reporte PDF"}
        </Button>
      </div>

      <Row className="g-3 mb-4">
        <Col xs={12} md={4}><Card body className="text-center"><div className="text-muted small">Productos activos</div><h3>{totalProductos}</h3></Card></Col>
        <Col xs={12} md={4}><Card body className="text-center"><div className="text-muted small">Unidades en stock</div><h3>{totalStock}</h3></Card></Col>
        <Col xs={12} md={4}><Card body className="text-center"><div className="text-muted small">Valor del inventario</div><h3>Bs. {totalValor.toFixed(2)}</h3></Card></Col>
      </Row>

      <Card body>
        <h5 className="mb-3">Productos y unidades por categoría</h5>
        {datos.length === 0 ? (
          <p className="text-muted mb-0">Aún no hay productos activos para graficar.</p>
        ) : (
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={datos} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="categoria" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="productos" name="Productos distintos" fill="#b49451" />
                <Bar dataKey="stock" name="Unidades en stock" fill="#184E77" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </>
  );
}
