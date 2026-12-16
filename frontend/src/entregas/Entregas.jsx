import { Link } from "react-router-dom";
import "./entrega.css";

import LapazImg from "./Lapaz.jpg";
import ElaltoImg from "./Elalto.jpg";

// Cada ciudad lleva a su lista de paqueterías (/entregas/lapaz y /entregas/elalto)
const ciudades = [
  { nombre: "La Paz", ruta: "/entregas/lapaz", color: "#B5E48C", imagen: LapazImg },
  { nombre: "El Alto", ruta: "/entregas/elalto", color: "#B5E48C", imagen: ElaltoImg },
];

export default function Entregas() {
  return (
    <div className="pagina-c">
      <div className="hero" style={{ backgroundColor: "#1a759f" }}>
        <div className="hero-content">
          <h1 className="hero-title">Puntos de paquetería</h1>
          <p className="hero-subtitle">Elige tu ciudad y recoge de manera segura en el momento que quieras</p>
        </div>
      </div>

      <section className="seccion">
        <div className="container">
          <div className="grid-menu">
            {ciudades.map((c) => (
              <Link to={c.ruta} key={c.ruta} className="card-menu-link">
                <div className="card-menu" style={{ borderBottom: `5px solid ${c.color}` }}>
                  <h3>{c.nombre}</h3>
                  <div className="card-carousel">
                    <img src={c.imagen} alt={c.nombre} className="carousel-image" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
