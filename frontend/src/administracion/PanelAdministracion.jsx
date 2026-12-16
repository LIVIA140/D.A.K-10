import { NavLink, Outlet } from "react-router-dom";
import { Container, Nav } from "react-bootstrap";

export default function PanelAdministracion() {
  return (
    <Container className="py-4">
      <h2 className="mb-3">Panel de administración</h2>
      <Nav variant="tabs" className="mb-4 flex-nowrap overflow-auto">
        <Nav.Item>
          <Nav.Link as={NavLink} to="/admin" end>Productos</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link as={NavLink} to="/admin/reportes">Reportes</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link as={NavLink} to="/admin/logs">Accesos</Nav.Link>
        </Nav.Item>
      </Nav>
      <Outlet />
    </Container>
  );
}
