import { useState } from "react";
import DepBootStrapCarr from "react-bootstrap/Carousel";
import "./carrusel1.css";

function Carrusel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <DepBootStrapCarr
      activeIndex={index}
      onSelect={handleSelect}
      className="w-1000"
    >
      <DepBootStrapCarr.Item>
        <div className="capa-oscura">
          <img
            className="w-100 d-inline-block img-fluid img-superior"
            src= "https://images.unsplash.com/photo-1600247354058-a55b0f6fb720?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Diablada"
          />
        </div>
        <DepBootStrapCarr.Caption className="texto-flotante-carrusel">
          <h2>TENDENCIA URBANA</h2>
          <p>Estilo y confort para tu día a día en la ciudad</p>
        </DepBootStrapCarr.Caption>
      </DepBootStrapCarr.Item>

      <DepBootStrapCarr.Item>
        <div className="capa-oscura">
          <img
            className="w-100 d-inline-block img-fluid img-superior"
            src="https://images.unsplash.com/photo-1546213290-e1b492ab3eee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Tinkuy"
          />
        </div>
        <DepBootStrapCarr.Caption className="texto-flotante-carrusel">
          <h2>COLECCIÓN VANGUARDIA</h2>
          <p>Diseños exclusivos que definen la nueva temporada</p>
        </DepBootStrapCarr.Caption>
      </DepBootStrapCarr.Item>

      <DepBootStrapCarr.Item>
        <div className="capa-oscura">
          <img
            className="w-100 d-inline-block img-fluid img-superior"
            src="https://images.unsplash.com/photo-1721152531882-eb1dd6dd9c1d?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Morenada"
          />
        </div>
        <DepBootStrapCarr.Caption className="texto-flotante-carrusel">
          <h2>MELEGANCIA CONTEMPORÁNEA</h2>
          <p>Moda moderna con un toque sofisticado y chic</p>
        </DepBootStrapCarr.Caption>
      </DepBootStrapCarr.Item>
    </DepBootStrapCarr>
  );
}

export default Carrusel;
