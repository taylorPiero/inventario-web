import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../assets/logo.png";

import { obtenerReporteResumenAPI, obtenerProductosMasVendidosAPI } from "../services/api";

const convertirImagenBase64 = (ruta) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = ruta;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      resolve(canvas.toDataURL("image/png"));
    };
  });
};



function ReportesPage() {

  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [reporte, setReporte] = useState(null);

  const [productosVendidos, setProductosVendidos] = useState([]);

  const obtenerProductosVendidos = async () => {
    const data = await obtenerProductosMasVendidosAPI();
    setProductosVendidos(data);
  };

  useEffect(() => {
    obtenerProductosVendidos();
  }, []);

  const buscarReporte = async () => {

    if (!fechaInicio || !fechaFin) {
      Swal.fire({
        icon: "warning",
        title: "Fechas requeridas",
        text: "Debe seleccionar fecha inicio y fecha fin"
      });

      return;
    }

    const data = await obtenerReporteResumenAPI(
      fechaInicio,
      fechaFin
    );

    setReporte(data);

  };


  const exportarExcel = () => {

        if (!reporte) {
            Swal.fire({
            icon: "warning",
            title: "Sin datos",
            text: "Primero debe buscar un reporte"
            });

            return;
        }

        const datos = [
            {
            
            "Ventas": reporte.ventas,
            "Compras": reporte.compras,
            "Ganancia": reporte.ganancia,
            "Fecha Inicio": fechaInicio,
            "Fecha Fin": fechaFin
            }
        ];

        const hoja = XLSX.utils.json_to_sheet(datos);
        const libro = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(libro, hoja, "Reporte");

        XLSX.writeFile(libro, "reporte_resumen.xlsx");

    };



    const exportarPDF = async () => {

      if (!reporte) {
        Swal.fire({
          icon: "warning",
          title: "Sin datos",
          text: "Primero debe buscar un reporte"
        });

        return;
      }

      const doc = new jsPDF();
      const logoBase64 = await convertirImagenBase64(logo);

      const fechaEmision = new Date();
      const numeroReporte = `REP-${fechaEmision
        .toISOString()
        .slice(0, 10)
        .replaceAll("-", "")}`;

      const resultadoTexto =
        reporte.ganancia >= 0 ? "Ganancia" : "Pérdida";

      const resultadoMonto = Math.abs(reporte.ganancia);

      doc.addImage(logoBase64, "PNG", 14, 8, 38, 28);

      doc.setFontSize(11);
      doc.setFont(undefined, "bold");
      doc.text("PMB Repuestos", 14, 42);

      doc.setFont(undefined, "normal");
      doc.setFontSize(9);
      doc.text("RUC: 20123456789", 14, 48);
      doc.text("Av. Principal 123 - Lima", 14, 53);
      doc.text("Tel: 999 999 999", 14, 58);

      doc.setFontSize(18);
      doc.setFont(undefined, "bold");
      doc.text("Reporte General de Inventario", 60, 18);

      doc.setFontSize(10);
      doc.setFont(undefined, "normal");

      doc.text(`Reporte N°: ${numeroReporte}`, 148, 30);

      doc.text(
        `Emisión: ${fechaEmision.toLocaleDateString("es-PE")} ${fechaEmision.toLocaleTimeString("es-PE")}`,
        146,
        37
      );

      doc.text(
        `Periodo: ${fechaInicio} al ${fechaFin}`,
        143,
        44
      );

      autoTable(doc, {
        startY: 64,
        head: [["Ventas", "Compras", resultadoTexto]],
        body: [[
          `S/. ${reporte.ventas.toFixed(2)}`,
          `S/. ${reporte.compras.toFixed(2)}`,
          `S/. ${resultadoMonto.toFixed(2)}`
        ]],
        styles: {
          halign: "center",
          fontSize: 11
        },
        headStyles: {
          fillColor: [30, 64, 175]
        }
      });


      autoTable(doc, {
        startY: doc.lastAutoTable.finalY + 8,
        head: [["Indicador", "Valor"]],
        body: [
          ["Productos vendidos", reporte.productos_vendidos],
          ["Productos comprados", reporte.productos_comprados],
          // ["Movimientos totales", reporte.movimientos],
          ["Producto más vendido", reporte.producto_mas_vendido],
          ["Producto más comprado", reporte.producto_mas_comprado]
        ],
        headStyles: {
          fillColor: [75, 85, 99]
        }
      });



      let yActual = doc.lastAutoTable.finalY + 12;

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Detalle de Ventas", 14, yActual);

      autoTable(doc, {
        startY: yActual + 6,
        head: [["Producto", "Cantidad", "Precio Unitario", "Total"]],
        body: reporte.detalle_ventas.length > 0
          ? reporte.detalle_ventas.map((venta) => [
              venta.producto,
              venta.cantidad,
              `S/. ${venta.precio_unitario.toFixed(2)}`,
              `S/. ${venta.total.toFixed(2)}`
            ])
          : [["Sin ventas registradas", "-", "-", "-"]],
        headStyles: {
          fillColor: [22, 163, 74]
        }
      });

      yActual = doc.lastAutoTable.finalY + 12;

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Detalle de Compras", 14, yActual);

      autoTable(doc, {
        startY: yActual + 6,
        head: [["Producto", "Proveedor", "Cantidad", "Costo Unitario", "Total"]],
        body: reporte.detalle_compras.length > 0
          ? reporte.detalle_compras.map((compra) => [
              compra.producto,
              compra.proveedor,
              compra.cantidad,
              `S/. ${compra.costo_unitario.toFixed(2)}`,
              `S/. ${compra.total.toFixed(2)}`
            ])
          : [["Sin compras registradas", "-", "-", "-", "-"]],
        headStyles: {
          fillColor: [220, 38, 38]
        }
      });

      yActual = doc.lastAutoTable.finalY + 15;

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Conclusión", 14, yActual);

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");

      const conclusion =
        reporte.ganancia >= 0
          ? `Durante el periodo evaluado se registraron ventas por S/. ${reporte.ventas.toFixed(2)} y compras por S/. ${reporte.compras.toFixed(2)}, generando una ganancia operativa de S/. ${resultadoMonto.toFixed(2)}. El resultado es positivo y refleja una rentabilidad favorable en el periodo seleccionado.`
          : `Durante el periodo evaluado se registraron ventas por S/. ${reporte.ventas.toFixed(2)} y compras por S/. ${reporte.compras.toFixed(2)}, generando una pérdida operativa de S/. ${resultadoMonto.toFixed(2)}. Se recomienda revisar los niveles de ventas, la rotación del inventario y los costos de compra para mejorar la rentabilidad.`;

      doc.text(conclusion, 14, yActual + 10, {
        maxWidth: 180
      });

      const totalPaginas = doc.internal.getNumberOfPages();

      for (let i = 1; i <= totalPaginas; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setTextColor(100);

        doc.text(
          "Generado por Sistema PMB Repuestos",
          14,
          287
        );

        doc.text(
          `Página ${i} de ${totalPaginas}`,
          170,
          287
        );
      }

      doc.save("reporte_general_pmb.pdf");

    };

  return (

    <div>

      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Reportes
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md mb-8">

        <h2 className="text-2xl font-semibold mb-4">
          Resumen por Fechas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <button
            onClick={buscarReporte}
            className="bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Buscar
          </button>


            <button
                onClick={exportarExcel}
                className="bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
                 📊 Exportar Excel
            </button>

            <button
                onClick={exportarPDF}
                className="bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
                📄 Exportar PDF
            </button>

        </div>

      </div>


      <div className="bg-white p-6 rounded-xl shadow-md mb-8">

        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Productos más vendidos
        </h2>

        {productosVendidos.length === 0 ? (

          <p className="text-center text-gray-500 font-semibold">
            No hay productos vendidos todavía.
          </p>

        ) : (

          <table className="w-full text-center">

            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="p-3">N°</th>
                <th className="p-3">Producto</th>
                <th className="p-3">Cantidad vendida</th>
                <th className="p-3">Fecha</th>
              </tr>
            </thead>

            <tbody>
              {productosVendidos.map((producto, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100"
                >
                  <td className="p-3">
                    {index + 1}
                  </td>

                  <td className="p-3 font-semibold text-gray-700">
                    {producto.producto}
                  </td>

                  <td className="p-3 font-bold text-red-600">
                    {producto.cantidad}
                  </td>

                  <td className="p-3 font-bold text-gray-700">
                    {new Date(producto.ultima_fecha).toLocaleDateString("es-PE")}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        )}

      </div>



      {reporte && (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-green-600 text-white p-6 rounded-xl shadow-md text-center">
            <h2 className="text-xl font-bold">
              Ventas
            </h2>

            <p className="text-3xl font-bold mt-2">
              S/. {reporte.ventas.toFixed(2)}
            </p>
          </div>

          <div className="bg-red-600 text-white p-6 rounded-xl shadow-md text-center">
            <h2 className="text-xl font-bold">
              Compras
            </h2>

            <p className="text-3xl font-bold mt-2">
              S/. {reporte.compras.toFixed(2)}
            </p>
          </div>

          <div
            className={
              reporte.ganancia >= 0
                ? "bg-blue-600 text-white p-6 rounded-xl shadow-md text-center"
                : "bg-orange-600 text-white p-6 rounded-xl shadow-md text-center"
            }
          >
            <h2 className="text-xl font-bold">
              Ganancia
            </h2>

            <p className="text-3xl font-bold mt-2">
              S/. {reporte.ganancia.toFixed(2)}
            </p>
          </div>

        </div>

      )}

    </div>

  );

}

export default ReportesPage;