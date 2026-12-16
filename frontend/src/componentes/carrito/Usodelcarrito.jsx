import { createContext, useContext, useState } from "react";
const CarritoContext = createContext();

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);

  return (
    <CarritoContext.Provider
      value={{ carrito, setCarrito, modalAbierto, setModalAbierto }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCarrito() {
  return useContext(CarritoContext);
}