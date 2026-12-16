import { useState } from "react";
import { useCarrito } from "../../componentes/carrito/Usodelcarrito";
import "./Categoria.css";
import { useCatalogo } from "../useCatalogo";

import camiseta1 from "../ImagenesCatalogo/PolerasCamisetas/camiseta1.jpg";
import camiseta1Blanco from "../ImagenesCatalogo/PolerasCamisetas/camiseta1-blanco.jpg";
import camiseta2 from "../ImagenesCatalogo/PolerasCamisetas/camiseta2.jpg";
import camiseta3Blanco from "../ImagenesCatalogo/PolerasCamisetas/camiseta3-blanco.jpg";
import camiseta3Negro from "../ImagenesCatalogo/PolerasCamisetas/camiseta3-negro.jpg";
import camiseta4Marron from "../ImagenesCatalogo/PolerasCamisetas/camiseta4-marron.jpg";
import camiseta4Rojo from "../ImagenesCatalogo/PolerasCamisetas/camiseta4-rojo.jpg";
import camiseta5 from "../ImagenesCatalogo/PolerasCamisetas/camiseta5.jpg";
import camiseta6 from "../ImagenesCatalogo/PolerasCamisetas/camiseta6.jpg";
import camiseta7Marino from "../ImagenesCatalogo/PolerasCamisetas/camiseta7-marino.jpg";
import camiseta7Marron from "../ImagenesCatalogo/PolerasCamisetas/camiseta7-marron.jpg";
import camiseta8Pistacho from "../ImagenesCatalogo/PolerasCamisetas/camiseta8-pistacho.jpg";
import camiseta8Terracota from "../ImagenesCatalogo/PolerasCamisetas/camiseta8-terracota.jpg";
import polera1GrisVigore from "../ImagenesCatalogo/PolerasCamisetas/polera1-gris_vigore.jpg";
import polera1Negro from "../ImagenesCatalogo/PolerasCamisetas/polera1-negro.jpg";
import polera2CelesteClaro from "../ImagenesCatalogo/PolerasCamisetas/polera2-celeste_claro.jpg";
import polera2Menta from "../ImagenesCatalogo/PolerasCamisetas/polera2-menta.jpg";

const poleras = [
        {
            nombre: "CAMISETA MANGA LARGA SUPIMA",
            precio: 180,
            genero: "Hombre",
            stock: 10,
            colores: [
                {
                    nombre: "Chocolate",
                    codigo: "#5D4037",
                    img: camiseta1
                },
                {
                    nombre: "Blanco",
                    codigo: "#FFFFFF",
                    img: camiseta1Blanco
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "CAMISETA LIGHTWEIGHT JACQUARD RAYAS",
            precio: 200,
            genero: "Hombre",
            stock: 8,
            colores: [
                {
                    nombre: "Azul",
                    codigo: "#2196F3",
                    img: camiseta2
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "POLERA MEDIUM WEIGHT SUPIMA",
            precio: 150,
            genero: "Masculino",
            stock: 10,
            colores: [
                {
                    nombre: "Gris Vigore",
                    codigo: "#9E9E9E",
                    img: polera1GrisVigore
                },
                {
                    nombre: "Negro",
                    codigo: "#000000",
                    img: polera1Negro
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "CAMISETA CUELLO PANADERO",
            precio: 160,
            genero: "Hombre",
            stock: 7,
            colores: [
                {
                    nombre: "Blanco",
                    codigo: "#FFFFFF",
                    img: camiseta3Blanco
                },
                {
                    nombre: "Negro",
                    codigo: "#000000",
                    img: camiseta3Negro
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "POLERA HEAVYWEIGHT MANGA CORTA",
            precio: 180 ,
            genero: "Hombre",
            stock: 5,
            colores: [
                {
                    nombre: "Celeste Claro",
                    codigo: "#81D4FA",
                    img: polera2CelesteClaro
                },
                {
                    nombre: "Menta",
                    codigo: "#98D8C8",
                    img: polera2Menta
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "CAMISETA RIB ESCOTE PICO",
            precio: 170,
            genero: "Mujer",
            stock: 8,
            colores: [
                {
                    nombre: "Marron",
                    codigo: "#795548",
                    img: camiseta4Marron
                },
                {
                    nombre: "Rojo",
                    codigo: "#E53935",
                    img: camiseta4Rojo
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "CAMISETA RAYAS TEXTO",
            precio: 150,
            genero: "Mujer",
            stock: 7,
            colores: [
                {
                    nombre: "Rosa",
                    codigo: "#F48FB1",
                    img: camiseta5
                }
            ],
            tallas: ["S", "M", "L", "XL"], 
        },
        {
            nombre: "CAMISETA MANGA RANGLÁN CORTNEY",
            precio: 200,
            genero: "Mujer",
            stock: 10,
            colores: [
                {
                    nombre: "Beige",
                    codigo: "#D8C3A5",
                    img: camiseta6
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "CAMISETA ENTALLADA MANGA CORTA	",
            precio: 160,
            genero: "Mujer",
            stock: 10,
            colores: [
                {
                    nombre: "Marino",
                    codigo: "#1A237E",
                    img: camiseta7Marino
                },
                {
                    nombre: "Marron",
                    codigo: "#795548",
                    img: camiseta7Marron
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        },
        {
            nombre: "CAMISETA BOTONES CON LINO",
            precio: 210,
            genero: "Mujer",
            stock: 5,
            colores: [
                {
                    nombre: "Pistacho",
                    codigo: "#B7C96F",
                    img: camiseta8Pistacho
                },
                {
                    nombre: "Terracota",
                    codigo: "#C76B4A",
                    img: camiseta8Terracota
                }
            ],
            tallas: ["S", "M", "L", "XL"],
        }
    ];
export default function PolerasCamisetas() {
    const { carrito, setCarrito } = useCarrito();
    const [productos, setProductos] = useCatalogo(poleras, "Poleras y Camisetas");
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