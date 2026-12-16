import { useEffect } from "react";
import "./Carusel.css";

// Importa tus 7 imágenes (asegúrate de que los nombres coincidan en tu carpeta)
import sa1 from "./fo1.avif";
import sa2 from "./fo2.avif";
import sa3 from "./fo3.avif";
import sa4 from "./fo4.avif";
import sa5 from "./fo5.avif";
import sa6 from "./fo6.avif";
import sa7 from "./fo7.avif";

const CarruselDestacados = () => {
  useEffect(() => {
    // Esto inicializa el carrusel con la configuración exacta de Slick que querías
    if (window.Swiper) {
      new window.Swiper(".swiper-destacados", {
        slidesPerView: 1,
        spaceBetween: 30,
        centeredSlides: true, // Modo centrado activo
        loop: true, // Infinito para tus 7 imágenes
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        breakpoints: {
          // En pantallas medianas/grandes muestra 3 a la vez
          768: {
            slidesPerView: 3,
          },
        },
      });
    }
  }, []);

  const danzas = [
   {
    id: 1,
    img: sa1,
    titulo: "Tendencias Urbana",
  },
  {
    id: 2,
    img: sa2,
    titulo: "Estilo & Confort",
  },
  {
    id: 3,
    img: sa3,
    titulo: "Colección Vanguardia",
  },
  {
    id: 4,
    img: sa4,
    titulo: "Elegancia Contemporánea",
  },
  { 
    id: 5, 
    img: sa5, 
    titulo: "Esenciales de Temporada" 
  },
  {
    id: 6,
    img: sa6,
    titulo: "Moda Minimalista",
  },
  {
    id: 7,
    img: sa7,
    titulo: "OUTFITS DE IMPACTO",
  },
  ];

  return (
    <div className="contenedor-destacados">
      <h1 className="puni">DESTACADOS:</h1>

      {/* Contenedor principal del Swiper */}
      <div className="swiper swiper-destacados">
        <div className="swiper-wrapper">
          {danzas.map((danza) => (
            <div className="swiper-slide" key={danza.id}>
              <div className="tarjeta-carrusel">
                <div className="contenedor-img-carrusel">
                  <img
                    src={danza.img}
                    alt={danza.titulo}
                    className="img-carrusel"
                  />
                </div>
                <div className="info-carrusel">
                  <h4>{danza.titulo}:</h4>
                  <p>{danza.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Agregamos los botoncitos de navegación abajo y flechas */}
        <div className="swiper-pagination"></div>
        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
      </div>
    </div>
  );
};

export default CarruselDestacados;
