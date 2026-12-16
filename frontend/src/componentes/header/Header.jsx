import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./header.css";
import icono from "./logo3.png";
import { CiShoppingCart } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../carrito/Usodelcarrito.jsx";
import Carrito from "../carrito/Carrito.jsx";
import { useAutenticacion } from "../../autenticacion/ContextoAutenticacion.jsx";
import { FaUser } from "react-icons/fa";

const Header = () => {
  const { carrito, setModalAbierto } = useCarrito();
  const { usuario, logout } = useAutenticacion();
  const navigate = useNavigate();
  const unidades = carrito.reduce((suma, p) => suma + p.cantidad, 0);

  const salir = async () => {
    await logout();
    navigate("/");
  };

  return (
    <>
      <Navbar sticky="top" collapseOnSelect expand="md">
        <Container>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Link to={"/"} className="navbar-brand">
            <img className="logoTienda" src={icono} alt="Logo de la Tienda" />
          </Link>
          <h5 className="kabla">D</h5><div className="kablaa">iseño</div>{" "}
          <h5 className="kabla">A</h5><div className="kablaa">rmonia</div>{" "}
          <h5 className="kabla">K</h5><div className="kablaa">alidad</div>
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto">
              <Link className="nav-link" to="/">
                <div className="kablaa">Inicio</div>
              </Link>
              <Link className="nav-link" to="/Catalogo">
                <div className="kablaa">Catalogo</div>
              </Link>
              <Link className="nav-link" to="/Entregas">
                <div className="kablaa">Paquetería</div>
              </Link>

              {usuario?.rol === "admin" && (
                <Link className="nav-link" to="/admin">
                  <div className="kablaa">Admin</div>
                </Link>
              )}

              {usuario ? (
                <button className="nav-link botonHeaderCarrito" onClick={salir}>
                  <div className="kablaa">Salir ({usuario.nombre.split(" ")[0]})</div>
                </button>
              ) : (
                <Link className="nav-link" to="/login">
                  <div className="kablaa"><FaUser /></div>
                </Link>
              )}

              <button
                className="nav-link botonHeaderCarrito"
                onClick={() => setModalAbierto(true)}
                aria-label="Abrir carrito"
              >
                <CiShoppingCart size={28} />
                {unidades > 0 && <span className="contadorCarrito">{unidades}</span>}
              </button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Fuera del Navbar para que no herede su opacidad */}
      <Carrito />
    </>
  );
};

export default Header;
