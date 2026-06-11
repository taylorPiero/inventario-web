function FormularioVenta({
  guardarVenta,
  formulario,
  cambiarFormulario,
  productos
}) {

  const productoSeleccionado = productos.find(
    (producto) =>
      producto.id_producto === parseInt(formulario.id_producto)
  );

  const precioVenta = productoSeleccionado?.precio_venta || 0;
  const stockDisponible = productoSeleccionado?.stock || 0;
  const cantidad = parseInt(formulario.cantidad) || 0;
  const totalVenta = precioVenta * cantidad;

  return (

    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

      <h2 className="text-2xl font-semibold mb-4">
        Registrar Venta
      </h2>

      <form
        onSubmit={guardarVenta}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >

        <select
          name="id_producto"
          value={formulario.id_producto}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        >

          <option value="">
            Seleccione un producto
          </option>

          {productos
            .filter((producto) => producto.estado === "ACTIVO")
            .map((producto) => (

            <option
              key={producto.id_producto}
              value={producto.id_producto}
            >
              {producto.nombre} 
            </option>

          ))}

        </select>

        <input
          type="number"
          name="cantidad"
          placeholder="Cantidad"
          value={formulario.cantidad}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          min="1"
          required
        />

        <button
          type="submit"
          className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
        >
          Registrar Venta
        </button>

      </form>

      {productoSeleccionado && (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

          <div className="bg-blue-100 text-blue-700 p-4 rounded-lg text-center font-bold">
            Precio  :  S/. {precioVenta.toFixed(2)}
          </div>

          <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg text-center font-bold">
            Stock Disponible: {stockDisponible}
          </div>

          <div className="bg-green-100 text-green-700 p-4 rounded-lg text-center font-bold">
            Total Venta: S/. {totalVenta.toFixed(2)}
          </div>

        </div>

      )}

    </div>

  );

}

export default FormularioVenta;