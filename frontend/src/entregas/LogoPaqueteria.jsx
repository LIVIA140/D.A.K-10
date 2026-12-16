import { useState } from "react";
import { iniciales } from "./enlaces";

// Muestra el logo; si no hay enlace o la imagen no carga, muestra las iniciales
export default function LogoPaqueteria({ paqueteria, className = "" }) {
  const [fallo, setFallo] = useState(false);

  if (paqueteria.logo && !fallo) {
    return (
      <img
        src={paqueteria.logo}
        alt={`Logo de ${paqueteria.nombre}`}
        className={className}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFallo(true)}
      />
    );
  }
  return (
    <div className={`pq-logo-iniciales ${className}`} aria-label={`Logo de ${paqueteria.nombre}`}>
      {iniciales(paqueteria.nombre)}
    </div>
  );
}
