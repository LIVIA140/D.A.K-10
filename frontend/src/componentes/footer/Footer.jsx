import "./footer.css";
// Iconos de react-icons adaptados a moda y redes sociales
import { 
  FaShirt, 
  FaCrown, 
  FaBagShopping, 
  FaGem, 
  FaStar, 
  FaLocationDot, 
  FaStore 
} from "react-icons/fa6"; 

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer pt-5 pb-4">
      <div className="container text-center text-md-start">
        <div className="row">
          {/* Columna 1: Marca y Redes */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3 border-end-custom">
            <h5 className="footer-titulo mb-4">
              MODA & ESTILO <FaShirt className="ms-1" />
            </h5>

            <div className="logo-placeholder my-3">
              <span className="logo-big-text">D</span>
              <div className="logo-trophy">
                <FaCrown size={32} />
              </div>
              <span className="logo-big-text">K</span>
            </div>

            <div className="adventure-text my-3 text-center">
              <FaGem className="text-gold me-2" />
              <strong>TU ESTILO EMPIEZA AQUÍ</strong>
            </div>

            <div className="social-icons text-center mt-3">
              <a href="#" className="social-link">
                <FaFacebookF />
              </a>
              <a href="#" className="social-link">
                <FaTwitter />
              </a>
              <a href="#" className="social-link">
                <FaInstagram />
              </a>
              <a href="#" className="social-link">
                <FaYoutube />
              </a>
              <a href="#" className="social-link">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
          
          {/* Columna 2: Menú de Exploración */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3 border-end-custom text-start-md">
            <h5 className="footer-titulo mb-4">EXPLORAR</h5>
            <ul className="list-unstyled footer-lista">
              <li>
                <a href="#">
                  <FaBagShopping className="me-2 text-gold" /> Nueva Colección
                </a>
              </li>
              <li>
                <a href="#">
                  <FaShirt className="me-2 text-gold" /> Catálogo de Ropa
                </a>
              </li>
              <li>
                <a href="#">
                  <FaStar className="me-2 text-gold" /> Tendencias & Style
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Tiendas y Sucursales */}
          <div className="col-md-3 col-lg-4 col-xl-4 mx-auto mt-3 text-start-md">
            <h5 className="footer-titulo mb-4">
              BOUTIQUES & SUCURSALES <FaLocationDot className="ms-1" />
            </h5>
            <div className="sedes-scroll-container">
              <ul className="list-unstyled footer-lista-sedes">
                <li>
                  <FaStore className="me-2 text-gold" /> <strong>Sucursal Central - Av. Principal</strong>
                </li>
                <li>
                  <FaStore className="me-2 text-gold" /> <strong>Boutique Zona Sur</strong>
                </li>
                <li>
                  <FaStore className="me-2 text-gold" /> <strong>Showroom Comercial</strong>
                </li>
                <li>
                  <FaStore className="me-2 text-gold" /> <strong>Tienda Mall Moda</strong>
                </li>
                <li>
                  <FaStore className="me-2 text-gold" /> <strong>Outlet Exclusivo</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;