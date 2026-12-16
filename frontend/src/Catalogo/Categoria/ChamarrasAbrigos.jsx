import { useState } from "react";
import { useCarrito } from "../../componentes/carrito/Usodelcarrito";
import "./Categoria.css";
import { useCatalogo } from "../useCatalogo";

import abrigo1GrisOscuro from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo1-gris_oscuro.jpg";
import chamarra1Azulon from "../ImagenesCatalogo/ChamarrasAbrigos/chamarra1-azulon.jpg";
import chamarra1KhakiOscuro from "../ImagenesCatalogo/ChamarrasAbrigos/chamarra1-khaki_oscuro.jpg";
import abrigo2Gris from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo2.jpg";
import abrigo3Khaki from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo3-khaki.jpg";
import chamarra2Piedra from "../ImagenesCatalogo/ChamarrasAbrigos/chamarra2-piedra.jpg";
import chamarra2Verde from "../ImagenesCatalogo/ChamarrasAbrigos/chamarra2-verde.jpg";
import abrigo4Negro from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo4-negro.jpg";
import abrigo5Berenjena from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo5-berenjena.jpg";
import abrigo6GrisClaro from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo6-gris_claro.jpg"; 
import abrigo6Marron from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo6-marron.jpg";
import abrigo7Burgundy from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo7-burgundy.jpg";
import abrigo7Rojo from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo7-rojo.jpg";
import abrigo8Azul from "../ImagenesCatalogo/ChamarrasAbrigos/abrigo8-azul.jpg";

const abrigos = [
    {
        nombre: "CAZADORA DENIM CROPPED FIT",
        precio: 300,
        genero: "Hombre",
        stock: 15, 
        colores: [
            {
                nombre: "Gris oscuro",
                codigo: "#424242",
                img: abrigo1GrisOscuro
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "PLUMA WATER REPELLENT",
        precio: 250,
        genero: "Hombre",
        stock: 16, 
        colores: [
            {
                nombre: "Azulon",
                codigo: "#1746A2",
                img: chamarra1Azulon
            },
            {
                nombre: "Khaki oscuro",
                codigo: "#8B864E",
                img: chamarra1KhakiOscuro
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "ABRIGO CRUZADO 100% LANA ESPIGA",
        precio: 350,
        genero: "Hombre",
        stock: 20, 
        colores: [
            {
                nombre: "Gris",
                codigo: "#808080",
                img: abrigo2Gris
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "TRENCH REGULAR FIT ALGODÓN",
        precio: 330,
        genero: "Hombre",
        stock: 10, 
        colores: [
            {
                nombre: "Khaki",
                codigo: "#C3B091",
                img: abrigo3Khaki
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "CAZADORA ACOLCHADA CAPUCHA CONTRASTE",
        precio: 350,
        genero: "Hombre",
        stock: 15, 
        colores: [
            {
                nombre: "Piedra",
                codigo: "#B8B0A1",
                img: chamarra2Piedra
            },
            {
                nombre: "Verde",
                codigo: "#388E3C",
                img: chamarra2Verde
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "ABRIGO CAPA CON LANA CINTURÓN",
        precio: 300,
        genero: "Mujer",
        stock: 12, 
        colores: [
            {
                nombre: "Negro",
                codigo: "#000000",
                img: abrigo4Negro
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "CAZADORA CINTURÓN CUELLO EFECTO PELO",
        precio: 250,
        genero: "Mujer",
        stock: 10, 
        colores: [
            {
                nombre: "Berenjena",
                codigo: "#614051",
                img: abrigo5Berenjena
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "CAZADORA BOMBER CUELLO AMPLIO",
        precio: 340,
        genero: "Mujer",
        stock: 15, 
        colores: [
            {
                nombre: "Gris claro",
                codigo: "#D3D3D3",
                img: abrigo6GrisClaro
            },
            {
                nombre: "Marron",
                codigo: "#795548",
                img: abrigo6Marron
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "CAZADORA CRUZADA SOFT",
        precio: 400,
        genero: "Mujer",
        stock: 8, 
        colores: [
            {
                nombre: "Burgundy",
                codigo: "#800020",
                img: abrigo7Burgundy
            },
            {
                nombre: "Rojo",
                codigo: "#E53935",
                img: abrigo7Rojo
            }
        ],
        tallas: ["S", "M", "L", "XL"], 
    },
    {
        nombre: "CHAQUETA PIEL 100% ZW COLLECTION",
        precio: 380,
        genero: "Mujer",
        stock: 8, 
        colores: [
            {
                nombre: "Azul",
                codigo: "#2196F3",
                img: abrigo8Azul
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    }

];

export default function ChamarrasAbrigos() {
    const { carrito, setCarrito } = useCarrito();
    const [productos, setProductos] = useCatalogo(abrigos, "Chamarras y Abrigos");
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [colorSeleccionado, setColorSeleccionado] = useState(null);
    const [tallaSeleccionada, setTallaSeleccionada] = useState("");
    const [cantidad, setCantidad] = useState(1);
    const colorActual = productoSeleccionado?.colores.find(
        (color) => color.nombre === colorSeleccionado
    ) || productoSeleccionado?.colores[0];

    function abrirProducto(producto) {
        setProductoSeleccionado(producto);
        setColorSeleccionado(producto.colores[0]?.nombre ?? null);
        setTallaSeleccionada("");
        setCantidad(1);
    }
    function cerrarProducto() {
        setProductoSeleccionado(null);
        setColorSeleccionado(null);
        setTallaSeleccionada("");
        setCantidad(1);
    }

    function cambiarCantidad(nuevaCantidad) {
        if(!productoSeleccionado) return;

        if(nuevaCantidad >= 1 && nuevaCantidad <= productoSeleccionado.stock) {
            setCantidad(nuevaCantidad);
        }
    }

    
    function agregarAlCarrito() {
  if (!productoSeleccionado) return;

  if (!tallaSeleccionada) {
    alert("Por favor seleccione una talla");
    return;
  }

  if (cantidad > productoSeleccionado.stock) {
    alert("No hay suficiente stock disponible");
    return;
  }

  const productoActualizado = {
    ...productoSeleccionado,
    stock: productoSeleccionado.stock - cantidad,
  };

  setProductos((productosActuales) =>
    productosActuales.map((producto) =>
      producto.nombre === productoSeleccionado.nombre
        ? productoActualizado
        : producto
    )
  );

  setCarrito((carritoActual) => {
    const color = colorActual?.nombre ?? "Único color";
    const imagen = colorActual?.img;

    const existe = carritoActual.some(
      (item) =>
        item.nombre === productoSeleccionado.nombre &&
        item.color === color &&
        item.talla === tallaSeleccionada
    );

    if (existe) {
      return carritoActual.map((item) =>
        item.nombre === productoSeleccionado.nombre &&
        item.color === color &&
        item.talla === tallaSeleccionada
          ? { ...item, cantidad: item.cantidad + cantidad }
          : item
      );
    }

    return [
      ...carritoActual,
      {
        nombre: productoSeleccionado.nombre,
        precio: productoSeleccionado.precio,
        imagen,
        color,
        talla: tallaSeleccionada,
        cantidad,
      },
    ];
       });

  setProductoSeleccionado(productoActualizado);
  setCantidad(1);
  alert("¡Prenda agregada al carrito!");
    }
        const totalCarrito = carrito.reduce(
            (total, item) => total + item.precio * item.cantidad, 0
        );
        const unidadesCarrito = carrito.reduce(
            (total, item) => total + item.cantidad, 0
        );
    
    return (
    <main className="tienda">
      <header className="encabezado">
        <div>
          <h1>Mi tienda</h1>
          <p>Encuentra tu próxima prenda favorita</p>
        </div>

        <div className="resumen-carrito">
          <span> Carrito: {unidadesCarrito}</span>
          <strong>Bs {totalCarrito}</strong>
        </div>
      </header>

      {/* Catálogo */}
      <section className="catalogo">
        <h2>Nuestras prendas</h2>

        <div className="productos-grid">
          {productos.map((producto) => (
            <article className="tarjeta-producto" key={producto.nombre}>
              <div className="contenedor-imagen">
                <img
                  src={producto.colores[0]?.img}
                  alt={producto.nombre}
                />
              </div>

              <div className="informacion-producto">
                <h3>{producto.nombre}</h3>

                <p className="precio">
                  Bs {producto.precio}
                </p>

                <p className="genero">
                  Genero: {producto.genero}
                  </p>

                <p className="stock">
                  {producto.stock > 0
                    ? "Stock disponible: " + producto.stock
                    : "Agotado"}
                </p>

                <button
                  className="boton-principal"
                  onClick={() => abrirProducto(producto)}
                  disabled={producto.stock === 0}
                >
                  {producto.stock > 0 ? "Ver prenda" : "Agotado"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ventana de detalles */}
      {productoSeleccionado && (
        <div className="fondo-modal" onClick={cerrarProducto}>
         <section
             className="modal-producto"
            role="dialog"
            aria-modal="true"
            aria-label={productoSeleccionado.nombre}
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              className="cerrar-modal"
              onClick={cerrarProducto}
              aria-label="Cerrar"
            >
              X
            </button>

            <div className="modal-contenido">
              <div className="modal-imagen">
                <img
                  src={colorActual?.img}
                  alt={`${productoSeleccionado.nombre} ${
                    colorActual?.nombre ?? ""
                  }`}
                />
              </div>

              <div className="modal-detalles">
                <h2>{productoSeleccionado.nombre}</h2>

                <p className="precio modal-precio">
                  Bs {productoSeleccionado.precio}
                </p>

                <p className="stock">
                  Stock total disponible:{" "}
                  <strong>{productoSeleccionado.stock}</strong>
                </p>

                {/* Mostrar opciones solo si hay varios colores */}
                {productoSeleccionado.colores.length > 1 && (
                  <div className="seccion-opcion">
                    <h3>Color: {colorActual?.nombre}</h3>

                    <div className="opciones-colores">
                      {productoSeleccionado.colores.map((color) => (
                        <button
                          key={color.nombre}
                          className={`boton-color ${
                            colorActual?.nombre === color.nombre
                              ? "seleccionado"
                              : ""
                          }`}
                          style={{
                            backgroundColor: color.codigo,
                          }}
                          onClick={() =>
                            setColorSeleccionado(color.nombre)
                          }
                          aria-label={color.nombre}
                          title={color.nombre}
                          aria-pressed={
                            colorActual?.nombre === color.nombre
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Si tiene un solo color, mostrar su nombre */}
                {productoSeleccionado.colores.length === 1 && (
                  <p className="color-unico">
                    Color: {colorActual?.nombre}
                  </p>
                )}

                {/* Tallas independientes del stock */}
                <div className="seccion-opcion">
                  <h3>Talla</h3>

                  <div className="opciones-tallas">
                    {productoSeleccionado.tallas.map((talla) => (
                      <button
                        key={talla}
                        className={`boton-talla ${
                          tallaSeleccionada === talla
                            ? "seleccionado"
                            : ""
                        }`}
                        onClick={() => setTallaSeleccionada(talla)}
                        aria-pressed={tallaSeleccionada === talla}
                      >
                        {talla}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contador de unidades */}
                <div className="seccion-opcion">
                  <h3>Cantidad</h3>

                  <div className="contador">
                    <button
                      onClick={() => cambiarCantidad(cantidad - 1)}
                      disabled={cantidad <= 1}
                      aria-label="Restar cantidad"
                    >
                      −
                    </button>

                    <span>{cantidad}</span>

                    <button
                      onClick={() => cambiarCantidad(cantidad + 1)}
                      disabled={
                        cantidad >= productoSeleccionado.stock
                      }
                      aria-label="Sumar cantidad"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="boton-principal boton-agregar"
                  onClick={agregarAlCarrito}
                  disabled={productoSeleccionado.stock === 0}
                >
                  Agregar al carrito
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

     
    </main>
  );
}