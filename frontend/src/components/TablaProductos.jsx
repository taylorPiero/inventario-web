import Buscador from "./Buscador";

function TablaProductos({
  productos,
  busqueda,
  setBusqueda,
  editarProducto,
  eliminarProducto,
  reactivarProducto,
  mostrarInactivos,
  setMostrarInactivos,
  esVendedor
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">

      <h2 className="text-2xl font-semibold mb-4">
        Lista de Productos
      </h2>

      <Buscador
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />
      {!esVendedor && (
        <div className="mb-4 flex justify-end">

          <button
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
            className={
              mostrarInactivos
                ? "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                : "bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
            }
          >
            {mostrarInactivos
              ? "Ver productos activos"
              : "Ver productos inactivos"}
          </button>

        </div>
      )}

    <table className="w-full"></table>

      <table className="w-full border-collapse">

        <thead>

          <tr className="bg-blue-600 text-white">

            <th className="p-3 text-center">N°</th>
            <th className="p-3 text-center">Nombre</th>
            <th className="p-3 text-center">Categoría</th>
            <th className="p-3 text-center">Código</th>
            <th className="p-3 text-center">Marca</th>
            {!esVendedor && (
                <th className="p-3 text-center">Costo Compra</th>
              )}

              <th className="p-3 text-center">Precio Venta</th>

              {!esVendedor && (
                <th className="p-3 text-center">Ganancia</th>
              )}

              <th className="p-3 text-center">Stock</th>

              {!esVendedor && (
                <th className="p-3 text-center">Acciones</th>
              )}

          </tr>

        </thead>

        <tbody>

          {productos
            .filter((producto) =>
              mostrarInactivos
                ? producto.estado === "INACTIVO"
                : producto.estado === "ACTIVO"
            )
            .filter((producto) =>
              producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
              producto.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
              producto.marca.toLowerCase().includes(busqueda.toLowerCase()) ||
              (producto.categoria &&
                producto.categoria.toLowerCase().includes(busqueda.toLowerCase()))
            )
            .map((producto, index) => (

              <tr
                key={producto.id_producto}
                className={
                  producto.estado === "INACTIVO"
                    ? "border-b bg-gray-100 text-gray-400 hover:bg-gray-200"
                    : "border-b hover:bg-gray-100"
                }
              >

                <td className="p-3 text-center">{index + 1}</td>
                <td className="p-3 text-center">{producto.nombre}</td>
                <td className="p-3 text-center">
                  {producto.categoria || "Sin categoría"}
                </td>
                <td className="p-3 text-center">{producto.codigo}</td>
                <td className="p-3 text-center">{producto.marca}</td>
                {!esVendedor && (
                  <td className="p-3 text-center">
                    S/. {producto.precio_compra?.toFixed(2) || "N/A"}
                  </td>
                )}

                <td className="p-3 text-center">
                  S/. {producto.precio_venta?.toFixed(2) || "N/A"}
                </td>

                {!esVendedor && (
                  <td className="p-3 text-center">
                    S/. {producto.ganancia?.toFixed(2) || "N/A"}
                  </td>
                )}
                
                {!esVendedor && (
                  <td className="p-3 text-center">

                    <span
                      className={
                        producto.stock <= 5
                          ? "bg-red-100 text-red-700 px-3 py-1 rounded-full font-bold"
                          : "bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold"
                      }
                    >
                      {producto.stock}
                    </span>

                  </td>
                )}

                 {esVendedor && (
                  <td className="p-3 text-center">

                    {producto.estado === "ACTIVO" ? (
                      <>
                        <button
                          onClick={() => editarProducto(producto)}
                          className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition mr-2"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() => eliminarProducto(producto.id_producto)}
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                          Eliminar
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => reactivarProducto(producto.id_producto)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                      >
                        Reactivar
                      </button>
                    )}

                  </td>
                )}

              </tr>

            ))}

        </tbody>

      </table>

    </div>

  );

}

export default TablaProductos;