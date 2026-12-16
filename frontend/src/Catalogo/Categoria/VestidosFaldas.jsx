import { useState } from "react";
import { useCarrito } from "../../componentes/carrito/Usodelcarrito";
import "./Categoria.css";
import { useCatalogo } from "../useCatalogo";

import vestido1Marron from "../ImagenesCatalogo/VestidosFaldas/vestido1.jpg";
import vestido2Mostaza from "../ImagenesCatalogo/VestidosFaldas/vestido2-mostaza.jpg";
import vestido3Azul from "../ImagenesCatalogo/VestidosFaldas/vestido3-azul_fluor.jpg";
import vestido3Rosado from "../ImagenesCatalogo/VestidosFaldas/vestido3-rosado.jpg";
import vestido4Fucsia from "../ImagenesCatalogo/VestidosFaldas/vestido4-fucsia.jpg";
import vestido5Azul from "../ImagenesCatalogo/VestidosFaldas/vestido5-azul_gris.jpg";
import vestido5Negro from "../ImagenesCatalogo/VestidosFaldas/vestido5-negro.jpg";
import falda1Azul from "../ImagenesCatalogo/VestidosFaldas/falda1-azul.jpg";
import falda1Marron from "../ImagenesCatalogo/VestidosFaldas/falda1-marron.jpg";
import falda2Negro from "../ImagenesCatalogo/VestidosFaldas/falda2-negro.jpg";
import falda3Granate from "../ImagenesCatalogo/VestidosFaldas/falda3-granate.jpg";
import falda4BeigeClaro from "../ImagenesCatalogo/VestidosFaldas/falda4-beige_claro.jpg";
import falda5Marino from "../ImagenesCatalogo/VestidosFaldas/falda5-marino.jpg";
import falda5MarronClaro from "../ImagenesCatalogo/VestidosFaldas/falda5-marron_claro.jpg";

const faldas = [
    {
        nombre: "VESTIDO LENCERO SATINADO",
        precio: 400,
        genero: "Mujer",
        stock: 12,
        colores: [
            {
                nombre: "Marron",
                codigo: "#795548",
                img: vestido1Marron
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "VESTIDO MIDI HALTER SATINADO",
        precio: 450,
        genero: "Mujer",
        stock: 10,
        colores: [
            {
                nombre: "Mostaza",
                codigo: "#D4A017",
                img: vestido2Mostaza
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "VESTIDO LARGO HALTER",
        precio: 350,
        genero: "Mujer",
        stock: 10,
        colores: [
            {
                nombre: "Azul fluor",
                codigo: "#00BFFF",
                img: vestido3Azul
            },
            {
                nombre: "Rosado",
                codigo: "#F8BBD0",
                img: vestido3Rosado
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "VESTIDO LARGO TIRANTES",
        precio: 450,
        genero: "Mujer",
        stock: 15,
        colores: [
            {
                nombre: "Fucsia",
                codigo: "#FF00FF",
                img: vestido4Fucsia
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "VESTIDO HALTER FRUNCES",
        precio: 500,
        genero: "Mujer",
        stock: 8,
        colores: [
            {
                nombre: "Azul gris",
                codigo: "#6699AA",
                img: vestido5Azul
            },
            {
                nombre: "Negro",
                codigo: "#000000",
                img: vestido5Negro
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "FALDA PANTALÓN COMBINADA ENCAJE",
        precio: 250,
        genero: "Mujer",
        stock: 15,
        colores: [
            {
                nombre: "Azul",
                codigo: "#2196F3",
                img: falda1Azul
            },
            {
                nombre: "Marron",
                codigo: "#795548",
                img: falda1Marron
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "FALDA PANTALÓN EFECTO PIEL",
        precio: 200,
        genero: "Mujer",
        stock: 10,
        colores: [
            {
                nombre: "Negro",
                codigo: "#000000",
                img: falda2Negro
            }
        ],
        tallas: ["S", "M", "L", "XL"], 
    },
    {
        nombre: "FALDA PANTALÓN TABLAS CUADROS",
        precio: 300,
        genero: "Mujer",
        stock: 10,
        colores: [
            {
                nombre: "Granate",
                codigo: "#800020",
                img: falda3Granate
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "FALDA MINI PUNTO",
        precio: 180,
        genero: "Mujer",
        stock: 8,
        colores: [
            {
                nombre: "Beige claro",
                codigo: "#F5F0E6",
                img: falda4BeigeClaro
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    },
    {
        nombre: "FALDA PANTALÓN BOTONES RAYAS",
        precio: 200,
        genero: "Mujer",
        stock: 15,
        colores: [
            {
                nombre: "Marino",
                codigo: "#1A237E",
                img: falda5Marino
            },
            {
                nombre: "Marron claro",
                codigo: "#A1887F",
                img: falda5MarronClaro
            }
        ],
        tallas: ["S", "M", "L", "XL"],
    }
];

export default function VestidosFaldas() {
    const { carrito, setCarrito } = useCarrito();
    const [productos, setProductos] = useCatalogo(faldas, "Vestidos y Faldas");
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