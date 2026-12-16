import PDFDocument from "pdfkit";
import { fn, col, literal } from "sequelize";
import { Producto } from "../modelos/index.js";

// Datos para el gráfico estadístico: productos, unidades y valor por categoría
export async function estadisticas(req, res, next) {
  try {
    const filas = await Producto.findAll({
      attributes: [
        "categoria",
        [fn("COUNT", col("id")), "productos"],
        [fn("SUM", col("stock")), "stock"],
        [literal("SUM(precio * stock)"), "valor"],
      ],
      where: { activo: true },
      group: ["categoria"],
      raw: true,
    });
    res.json(
      filas.map((f) => ({
        categoria: f.categoria,
        productos: Number(f.productos),
        stock: Number(f.stock),
        valor: Number(f.valor),
      }))
    );
  } catch (e) {
    next(e);
  }
}

const recortar = (t, n) => (String(t).length > n ? String(t).slice(0, n - 1) + "…" : String(t));

// Reporte en PDF del inventario activo
export async function inventarioPdf(req, res, next) {
  try {
    const productos = await Producto.findAll({
      where: { activo: true },
      order: [["categoria", "ASC"], ["nombre", "ASC"]],
    });

    const doc = new PDFDocument({ margin: 40, size: "A4" });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="reporte-inventario.pdf"');
    doc.pipe(res);

    doc.font("Helvetica-Bold").fontSize(18).text("Diseño, Armonía y Kalidad (D.A.K)", { align: "center" });
    doc.font("Helvetica").fontSize(12).text("Reporte de inventario", { align: "center" });
    doc
      .fontSize(9)
      .fillColor("#555")
      .text(`Generado: ${new Date().toLocaleString("es-BO")} · Usuario: ${req.usuario.email}`, { align: "center" });
    doc.fillColor("#000");

    const columnas = [
      { t: "#", x: 40, w: 25, a: "left" },
      { t: "Producto", x: 68, w: 180, a: "left" },
      { t: "Categoría", x: 252, w: 105, a: "left" },
      { t: "Género", x: 360, w: 50, a: "left" },
      { t: "Precio (Bs)", x: 412, w: 65, a: "right" },
      { t: "Stock", x: 480, w: 75, a: "right" },
    ];

    const encabezado = (y) => {
      doc.rect(40, y - 4, 515, 20).fill("#E8E8B0");
      doc.fillColor("#000").font("Helvetica-Bold").fontSize(9);
      columnas.forEach((c) => doc.text(c.t, c.x, y, { width: c.w, align: c.a, lineBreak: false }));
      doc.font("Helvetica");
      return y + 22;
    };

    let y = encabezado(doc.y + 14);
    let unidades = 0;
    let valor = 0;

    productos.forEach((p, i) => {
      if (y > 780) {
        doc.addPage();
        y = encabezado(40);
      }
      const fila = [
        i + 1,
        recortar(p.nombre, 36),
        recortar(p.categoria, 22),
        p.genero,
        p.precio.toFixed(2),
        p.stock,
      ];
      doc.fontSize(9).fillColor("#000");
      columnas.forEach((c, k) => doc.text(String(fila[k]), c.x, y, { width: c.w, align: c.a, lineBreak: false }));
      y += 18;
      unidades += p.stock;
      valor += p.precio * p.stock;
    });

    if (y > 740) {
      doc.addPage();
      y = 40;
    }
    doc.moveTo(40, y).lineTo(555, y).stroke("#999");
    doc.font("Helvetica-Bold").fontSize(10);
    doc.text(`Productos activos: ${productos.length}`, 40, y + 10, { lineBreak: false });
    doc.text(`Unidades en stock: ${unidades}`, 40, y + 26, { lineBreak: false });
    doc.text(`Valor del inventario: Bs. ${valor.toFixed(2)}`, 40, y + 42, { lineBreak: false });

    doc.end();
  } catch (e) {
    next(e);
  }
}
