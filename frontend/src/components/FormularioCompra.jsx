function Campo({ label, children }) {
  return (
    <div className="w-full">
      <label className="block text-sm font-bold text-gray-700 mb-1">
        {label}
      </label>

      {children}
    </div>
  );
}

function FormularioCompra({
  guardarCompra,
  formulario,
  cambiarFormulario,
  proveedores,
  productos,
  categorias,
  verificarProveedorExistente
}) {

const costoUnitario = parseFloat(formulario.costo_unitario) || 0;
const precioVenta = parseFloat(formulario.precio_venta) || 0;
const cantidad = parseInt(formulario.cantidad) || 0;

const gananciaUnidad = precioVenta - costoUnitario;
const gananciaTotal = gananciaUnidad * cantidad;
const margen = costoUnitario > 0
  ? (gananciaUnidad / costoUnitario) * 100
  : 0;



  /*const Campo = ({ label, children }) => (
    <div className="w-full">
      <label className="block text-sm font-bold text-gray-700 mb-1">
        {label}
      </label>

      {children}
    </div>
  );*/

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

      <h2 className="text-2xl font-semibold mb-4">
        
        Registrar Compra
      </h2>

      <form onSubmit={guardarCompra} className="space-y-6">

        {/* PROVEEDOR */}
        <div className="border rounded-xl p-4">
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            Datos del Proveedor
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <Campo label="Tipo de proveedor">
              <select
                name="tipo_proveedor"
                value={formulario.tipo_proveedor}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg w-full"
              >
                <option value="existente">Proveedor existente</option>
                <option value="nuevo">Nuevo proveedor</option>
              </select>
            </Campo>

            {formulario.tipo_proveedor === "existente" ? (
              <Campo label="Proveedor">
                <select
                  name="id_proveedor"
                  value={formulario.id_proveedor}
                  onChange={cambiarFormulario}
                  className="border p-3 rounded-lg w-full"
                  required
                >
                  <option value="">Seleccione proveedor</option>

                  {proveedores.map((proveedor) => (
                    <option
                      key={proveedor.id_proveedor}
                      value={proveedor.id_proveedor}
                    >
                      {proveedor.nombre}
                    </option>
                  ))}
                </select>
              </Campo>
            ) : (
              <>
                <Campo label="Nombre del proveedor">
                  <input
                    type="text"
                    name="nuevo_proveedor"
                    placeholder="Ejemplo: Repuestos Lima"
                    value={formulario.nuevo_proveedor}
                    onChange={cambiarFormulario}
                    onBlur={verificarProveedorExistente}
                    className="border p-3 rounded-lg w-full"
                    required
                  />
                </Campo>

                <Campo label="Teléfono">
                  <input
                    type="text"
                    name="nuevo_proveedor_telefono"
                    placeholder="Ejemplo: 999888777"
                    value={formulario.nuevo_proveedor_telefono}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                  />
                </Campo>

                <Campo label="Correo">
                  <input
                    type="email"
                    name="nuevo_proveedor_correo"
                    placeholder="Ejemplo: ventas@proveedor.com"
                    value={formulario.nuevo_proveedor_correo}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                  />
                </Campo>

                <Campo label="Dirección">
                  <input
                    type="text"
                    name="nuevo_proveedor_direccion"
                    placeholder="Ejemplo: Av. Principal 123"
                    value={formulario.nuevo_proveedor_direccion}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                  />
                </Campo>
              </>
            )}

          </div>
        </div>

        {/* PRODUCTO */}
        <div className="border rounded-xl p-4">
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            Datos del Producto
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <Campo label="Tipo de producto">
              <select
                name="tipo_producto"
                value={formulario.tipo_producto}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg w-full"
              >
                <option value="existente">Producto existente</option>
                <option value="nuevo">Nuevo producto</option>
              </select>
            </Campo>

            {formulario.tipo_producto === "existente" ? (
              <Campo label="Producto">
                <select
                  name="id_producto"
                  value={formulario.id_producto}
                  onChange={cambiarFormulario}
                  className="border p-3 rounded-lg w-full"
                  required
                >
                  <option value="">Seleccione producto</option>

                  {productos.map((producto) => (
                    <option
                      key={producto.id_producto}
                      value={producto.id_producto}
                    >
                      {producto.nombre}
                    </option>
                  ))}
                </select>
              </Campo>
            ) : (
              <>
                <Campo label="Nombre del producto">
                  <input
                    type="text"
                    name="nuevo_producto"
                    placeholder="Ejemplo: Rodajes"
                    value={formulario.nuevo_producto}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                    required
                  />
                </Campo>

                <Campo label="Código">
                  <input
                    type="text"
                    name="nuevo_codigo"
                    placeholder="Ejemplo: ROD001"
                    value={formulario.nuevo_codigo}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                    required
                  />
                </Campo>

                <Campo label="Marca">
                  <input
                    type="text"
                    name="nueva_marca"
                    placeholder="Ejemplo: Honda"
                    value={formulario.nueva_marca}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                    required
                  />
                </Campo>

                <Campo label="Tipo de categoría">
                  <select
                    name="tipo_categoria"
                    value={formulario.tipo_categoria}
                    onChange={cambiarFormulario}
                    className="border p-3 rounded-lg w-full"
                  >
                    <option value="existente">Categoría existente</option>
                    <option value="nueva">Nueva categoría</option>
                  </select>
                </Campo>

                {formulario.tipo_categoria === "existente" ? (
                  <Campo label="Categoría">
                    <select
                      name="id_categoria"
                      value={formulario.id_categoria}
                      onChange={cambiarFormulario}
                      className="border p-3 rounded-lg w-full"
                      required
                    >
                      <option value="">Seleccione categoría</option>

                      {categorias.map((categoria) => (
                        <option
                          key={categoria.id_categoria}
                          value={categoria.id_categoria}
                        >
                          {categoria.nombre}
                        </option>
                      ))}
                    </select>
                  </Campo>
                ) : (
                  <Campo label="Nombre de nueva categoría">
                    <input
                      type="text"
                      name="nueva_categoria"
                      placeholder="Ejemplo: Rodajes"
                      value={formulario.nueva_categoria}
                      onChange={cambiarFormulario}
                      className="border p-3 rounded-lg w-full"
                      required
                    />
                  </Campo>
                )}
              </>
            )}

          </div>
        </div>

        {/* COMPRA */}
        <div className="border rounded-xl p-4">
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            Datos de la Compra
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            <Campo label="Cantidad comprada">
              <input
                type="number"
                name="cantidad"
                placeholder="Ejemplo: 30"
                value={formulario.cantidad}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg w-full"
                min="1"
                required
              />
            </Campo>

            <Campo label="Total pagado">
              <input
                type="number"
                name="total_compra"
                placeholder="Ejemplo: 325"
                value={formulario.total_compra}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg w-full"
                min="0.01"
                step="0.01"
                required
              />
            </Campo>

            <Campo label="Costo unitario">
              <input
                type="number"
                name="costo_unitario"
                placeholder="Automático"
                value={formulario.costo_unitario}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg bg-gray-100 w-full"
                min="0.01"
                step="0.01"
                required
              />
            </Campo>

            {formulario.tipo_producto === "nuevo" && (
              <Campo label="Precio de venta">
                <input
                  type="number"
                  name="precio_venta"
                  placeholder="Puedes modificarlo"
                  value={formulario.precio_venta}
                  onChange={cambiarFormulario}
                  className="border p-3 rounded-lg w-full"
                  min="0.01"
                  step="0.01"
                  required
                />
              </Campo>
            )}

          </div>
        </div>

        {formulario.tipo_producto === "nuevo" && precioVenta > 0 && costoUnitario > 0 && (

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">

            <h3 className="text-lg font-bold mb-4 text-blue-700">
              Ganancia estimada
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">

              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-sm text-gray-500">Costo unitario</p>
                <p className="text-xl font-bold text-gray-700">
                  S/. {costoUnitario.toFixed(2)}
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-sm text-gray-500">Ganancia por unidad</p>
                <p className="text-xl font-bold text-green-600">
                  S/. {gananciaUnidad.toFixed(2)}
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-sm text-gray-500">Ganancia total</p>
                <p className="text-xl font-bold text-blue-600">
                  S/. {gananciaTotal.toFixed(2)}
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-sm text-gray-500">Margen</p>
                <p className="text-xl font-bold text-purple-600">
                  {margen.toFixed(2)}%
                </p>
              </div>

            </div>

          </div>

        )}





        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-bold"
          >
            Guardar Compra
          </button>
        </div>

      </form>

    </div>
  );

}

export default FormularioCompra;