import * as XLSX from "xlsx";
import Buscador from "./Buscador";

function TablaVentas({
  ventas,
  busqueda,
  setBusqueda,
  anularVenta,
  mostrarAnuladas,
  setMostrarAnuladas
}) {


const exportarExcel = () => {

    const datos = ventas.map((venta) => {

        const fecha = new Date(venta.fecha);

        return {

            ID: venta.id_venta,
            Producto: venta.producto,
            Cantidad: venta.cantidad,
            Precio_Unitario: venta.precio_unitario,
            Total: venta.total,

            Fecha: fecha.toLocaleDateString("es-PE"),

            Hora: fecha.toLocaleTimeString(
            "es-PE",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
            )

        };

    });

  const hoja = XLSX.utils.json_to_sheet(datos);

  const libro = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    libro,
    hoja,
    "Ventas"
  );

  XLSX.writeFile(
    libro,
    "ventas.xlsx"
  );

};



  return (

    <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">

      <h2 className="text-2xl font-semibold mb-4">
        Historial de Ventas
      </h2>

      <Buscador
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

        <div className="mb-4 flex justify-between items-center">

          <button
            onClick={exportarExcel}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            📊 Exportar Excel
          </button>

          <button
            onClick={() => setMostrarAnuladas(!mostrarAnuladas)}
            className={
              mostrarAnuladas
                ? "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                : "bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
            }
          >
            {mostrarAnuladas
              ? "Ver ventas activas"
              : "Ver ventas anuladas"}
          </button>

        </div>

      <table className="w-full border-collapse">

        <thead>

          <tr className="bg-green-600 text-white">

            <th className="p-3">N°</th>
            <th className="p-3">Producto</th>
            <th className="p-3">Cantidad</th>
            <th className="p-3">Precio Unitario</th>
            <th className="p-3">Total</th>
            <th className="p-3">Fecha</th>
            <th className="p-3">Hora</th>
            <th className="p-3">Estado</th>
            <th className="p-3">Acciones</th>

          </tr>

        </thead>

        <tbody>

          {ventas
            .filter((venta) =>
              mostrarAnuladas
                ? venta.estado?.trim() === "ANULADA"
                : venta.estado?.trim() === "ACTIVA"
            )
            .filter((venta) =>
              venta.producto
                .toLowerCase()
                .includes(busqueda.toLowerCase())
            )
            .map((venta, index) => (

            <tr
              key={venta.id_venta}
              className="border-b hover:bg-gray-100"
            >

              <td className="p-3 text-center">
                {index + 1}
              </td>

              <td className="p-3 text-center">
                {venta.producto}
              </td>

              <td className="p-3 text-center">
                {venta.cantidad}
              </td>

              <td className="p-3 text-center">
                S/. {venta.precio_unitario}
              </td>

              <td className="p-3 font-semibold text-center">
                S/. {venta.total}
              </td>

              <td className="p-3 text-center">
                 {new Date(venta.fecha).toLocaleDateString("es-PE")}
              </td>

              <td className="p-3 text-center">
                {new Date(venta.fecha).toLocaleTimeString("es-PE")}
              </td>

              <td className="p-3 text-center">
                    <span
                        className={
                        venta.estado?.trim() === "ANULADA"
                             ? "inline-block min-w-[80px] bg-red-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
                            : "inline-block min-w-[80px] bg-green-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
                        }
                    >
                        {venta.estado}
                    </span>
                    </td>

                    <td className="p-3 text-center">
                    {venta.estado?.trim() === "ACTIVA" ? (
                        <button
                            onClick={() => anularVenta(venta.id_venta)}
                            className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition text-sm font-semibold"
                        >
                            ❌ Anular
                        </button>
                    ) : (
                        <span className="text-gray-500 font-semibold">
                        Sin acciones
                        </span>
                    )}
                </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default TablaVentas;