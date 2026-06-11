function Dashboard({ productos }) {

  const productosActivos = productos.filter(
    (producto) => producto.estado === "ACTIVO"
  );

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

      <div className="bg-blue-600 text-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl text-center font-semibold">
          Total Productos
        </h2>

        <p className="text-3xl text-center font-bold mt-2">
          {productosActivos.length}
        </p>
      </div>

      <div className="bg-green-600 text-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl text-center font-semibold">
          Valor Inventario Venta
        </h2>

        <p className="text-3xl text-center font-bold mt-2">
          S/. {
            productosActivos.reduce(
              (total, producto) =>
                total + (
                  (producto.precio_venta || 0) *
                  (producto.stock || 0)
                ),
              0
            ).toFixed(0)
          }
        </p>
      </div>

      <div className="bg-purple-600 text-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl text-center font-semibold">
          Ganancia Potencial
        </h2>

        <p className="text-3xl text-center font-bold mt-2">
          S/. {
            productosActivos.reduce(
              (total, producto) =>
                total + (
                  (
                    (producto.precio_venta || 0) -
                    (producto.precio_compra || 0)
                  ) *
                  (producto.stock || 0)
                ),
              0
            ).toFixed(0)
          }
        </p>
      </div>

      <div className="bg-red-500 text-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl text-center font-semibold">
          Stock Bajo
        </h2>

        <p className="text-3xl text-center font-bold mt-2">
          {
            productosActivos.filter(
              (producto) => producto.stock <= 5
            ).length
          }
        </p>
      </div>

    </div>

  );

}

export default Dashboard;