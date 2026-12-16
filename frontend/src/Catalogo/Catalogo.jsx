import { Link } from "react-router-dom";
import "./Catalogo.css";

import CamisetaImg from "./ImagenesCatalogo/PolerasCamisetas/camiseta1.jpg";
import VestidoImg from "./ImagenesCatalogo/VestidosFaldas/vestido1.jpg";
import AbrigoImg from "./ImagenesCatalogo/ChamarrasAbrigos/abrigo2.jpg";

const categorias = [
  { nombre: "Poleras y Camisetas", ruta: "/PolerasCamisetas", color: "#B5E48C", imagen: CamisetaImg },
  { nombre: "Vestidos y Faldas", ruta: "/VestidosFaldas", color: "#B5E48C", imagen: VestidoImg },
  { nombre: "Chamarras y Abrigos", ruta: "/ChamarrasAbrigos", color: "#B5E48C", imagen: AbrigoImg },
];

export default function Catalogo() {
  return (
    <div
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <div className="pagina-c">
        <div
          className="hero"
          style={{
            backgroundColor: "#1a759f",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="hero-content">
            <h1 className="hero-title">Catálogo de ropa</h1>
            <p className="hero-subtitle">Mire nuestras prendas disponibles</p>
          </div>
        </div>

        <section className="seccion">
          <div className="container">
            <div className="grid-menu">
              {categorias.map((cat) => (
                <Link to={cat.ruta} key={cat.ruta} className="card-menu-link">
                  <div
                    className="card-menu"
                    style={{ borderBottom: `5px solid ${cat.color}` }}
                  >
                    <h3>{cat.nombre}</h3>
                    <div className="card-carousel">
                      <img
                        src={cat.imagen}
                        alt={cat.nombre}
                        className="carousel-image"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}