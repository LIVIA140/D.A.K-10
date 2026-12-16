import { useCarrito } from "./Usodelcarrito.jsx";
import "./carrito.css";

export default function Carrito() {
  const { carrito, setCarrito, modalAbierto, setModalAbierto } = useCarrito();

  const total = carrito.reduce(
    (suma, producto) => suma + producto.precio * producto.cantidad,
    0
  );

  const quitarProducto = (indice) => {
    setCarrito((actual) => actual.filter((_, i) => i !== indice));
  };

  if (!modalAbierto) return null;

  return (
    <div className="carritoFondo" onClick={() => setModalAbierto(false)}>
      <div className="carritoCont" onClick={(e) => e.stopPropagation()}>
        <button
          className="cerrarCarrito"
          onClick={() => setModalAbierto(false)}
          aria-label="Cerrar"
        >
          X
        </button>

        <h2>Mi carrito</h2>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío.</p>
        ) : (
          carrito.map((producto, indice) => (
            <div key={indice}>
              <p>{producto.nombre}</p>
              <p>Color: {producto.color}</p>
              <p>Talla: {producto.talla}</p>
              <p>Cantidad: {producto.cantidad}</p>
              <p>Precio: Bs.{producto.precio}</p>
              <button onClick={() => quitarProducto(indice)}>Quitar</button>
              <hr />
            </div>
          ))
        )}

        <h3>Total: Bs.{total}</h3>
      </div>
    </div>
  );
}