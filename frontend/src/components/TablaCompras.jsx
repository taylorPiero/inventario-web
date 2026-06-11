import Buscador from "./Buscador";

function TablaCompras({ compras, anularCompra, busqueda, setBusqueda }) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">

      <h2 className="text-2xl font-semibold mb-4">
        Historial de Compras
      </h2>

      <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />

      <table className="w-full border-collapse text-center">

        <thead>

          <tr className="bg-blue-600 text-white">

            <th className="p-3">N°</th>
            <th className="p-3">Proveedor</th>
            <th className="p-3">Producto</th>
            <th className="p-3">Cantidad</th>
            <th className="p-3">Costo Unitario</th>
            <th className="p-3">Total</th>
            <th className="p-3">Fecha</th>
            <th className="p-3">Hora</th>
            <th className="p-3">Estado</th>
            <th className="p-3">Acciones</th>
          </tr>

        </thead>

        <tbody>

          {compras
            .filter((compra) =>
              compra.proveedor?.toLowerCase().includes(busqueda.toLowerCase()) ||
              compra.producto?.toLowerCase().includes(busqueda.toLowerCase()) ||
              compra.estado?.toLowerCase().includes(busqueda.toLowerCase())
            )
            .map((compra, index) => (

            <tr
              key={compra.id_compra}
              className="border-b hover:bg-gray-100"
            >

              <td className="p-3">{index + 1}</td>
              <td className="p-3">{compra.proveedor}</td>
              <td className="p-3">{compra.producto}</td>
              <td className="p-3">{compra.cantidad}</td>
              <td className="p-3">S/. {compra.costo_unitario}</td>
              <td className="p-3 font-bold text-green-600">S/. {compra.total}</td>
              <td className="p-3 text-center">{new Date(compra.fecha).toLocaleDateString("es-PE")}</td>
              <td className="p-3 text-center">{new Date(compra.fecha).toLocaleTimeString("es-PE")}</td>
              <td className="p-3 text-center">
                    <span
                        className={
                        compra.estado?.trim() === "ANULADA"
                            ? "inline-block min-w-[80px] bg-red-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
                            : "inline-block min-w-[80px] bg-green-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
                        }
                    >
                        {compra.estado}
                    </span>
                    </td>

                    <td className="p-3 text-center">
                    {compra.estado?.trim() === "ACTIVA" ? (
                        <button
                        onClick={() => anularCompra(compra.id_compra)}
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

export default TablaCompras;