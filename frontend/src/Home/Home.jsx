import CarrucelDeImagenes from "./Carrusel/Carrusel";
import "./Home.css";

import CarruselDestacados from "./Caru-inferior/Carusel";

const Home = () => {
  return (
    <div className="App">
      <CarrucelDeImagenes />

      <CarruselDestacados />
    </div>
  );
};

export default Home;
