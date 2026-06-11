function FormularioProducto({
  guardarProducto,
  formulario,
  cambiarFormulario,
  categorias
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

      <h2 className="text-2xl font-semibold mb-4">
        Agregar Producto
      </h2>

      <form
        onSubmit={guardarProducto}
        className="grid grid-cols-1 md:grid-cols-6 gap-4"
      >

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formulario.nombre}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="codigo"
          placeholder="Código"
          value={formulario.codigo}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="marca"
          placeholder="Marca"
          value={formulario.marca}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="precio_compra"
          placeholder="Precio Compra"
          value={formulario.precio_compra}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="precio_venta"
          placeholder="Precio Venta"
          value={formulario.precio_venta}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formulario.stock}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        />

        <select
          name="id_categoria"
          value={formulario.id_categoria}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
          required
        >
          <option value="">Seleccionar Categoría</option>
          {categorias.map((categoria) => (
            <option key={categoria.id_categoria} value={categoria.id_categoria}>
              {categoria.nombre}
            </option>
          ))}
        </select>


        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Guardar Producto
        </button>

      </form>

    </div>

  );

}

export default FormularioProducto;