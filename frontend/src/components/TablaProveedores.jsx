import Buscador from "./Buscador";

function TablaProveedores({
  proveedores,
  editarProveedor,
  eliminarProveedor,
  reactivarProveedor,
  busqueda,
  setBusqueda
}) {

  
  return (

    <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">

      <h2 className="text-2xl font-semibold mb-4">
        Lista de Proveedores
      </h2>

      <Buscador
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />


      <table className="w-full border-collapse text-center">

        <thead>

          <tr className="bg-blue-600 text-white">

            <th className="p-3">N°</th>
            <th className="p-3">Nombre</th>
            <th className="p-3">Teléfono</th>
            <th className="p-3">Correo</th>
            <th className="p-3">Dirección</th>
            <th className="p-3">Estado</th>
            <th className="p-3">Acciones</th>

          </tr>

        </thead>

        <tbody>

          {proveedores
            .filter((proveedor) =>
              proveedor.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
              proveedor.telefono?.toLowerCase().includes(busqueda.toLowerCase()) ||
              proveedor.correo?.toLowerCase().includes(busqueda.toLowerCase()) ||
              proveedor.direccion?.toLowerCase().includes(busqueda.toLowerCase()) ||
              proveedor.estado?.toLowerCase().includes(busqueda.toLowerCase())
            )
            .map((proveedor, index) => (

            <tr
              key={proveedor.id_proveedor}
              className="border-b hover:bg-gray-100"
            >

              <td className="p-3">{index + 1}</td>
              <td className="p-3">{proveedor.nombre}</td>
              <td className="p-3">{proveedor.telefono}</td>
              <td className="p-3">{proveedor.correo}</td>
              <td className="p-3">{proveedor.direccion}</td>

              <td className="p-3">
                <span
                  className={
                    proveedor.estado?.trim() === "INACTIVO"
                      ? "inline-block min-w-[80px] bg-red-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
                      : "inline-block min-w-[80px] bg-green-600 text-white px-3 py-1 rounded-md text-sm font-semibold text-center"
                  }
                >
                  {proveedor.estado}
                </span>
              </td>

              <td className="p-3">

                <div className="flex justify-center gap-2">

                  <button
                    onClick={() => editarProveedor(proveedor)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition text-sm font-semibold"
                  >
                    Editar
                  </button>

                  {proveedor.estado?.trim() === "ACTIVO" ? (

                    <button
                      onClick={() => eliminarProveedor(proveedor.id_proveedor)}
                      className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition text-sm font-semibold"
                    >
                      Desactivar
                    </button>

                  ) : (

                    <button
                      onClick={() => reactivarProveedor(proveedor.id_proveedor)}
                      className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition text-sm font-semibold"
                    >
                      Reactivar
                    </button>

                  )}

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default TablaProveedores;