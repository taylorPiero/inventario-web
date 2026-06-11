function FormularioCategoria({
  guardarCategoria,
  formulario,
  cambiarFormulario
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

      <h2 className="text-2xl font-semibold mb-4">
        Categorías
      </h2>

      <form
        onSubmit={guardarCategoria}
        className="flex gap-4"
      >

        <input
          type="text"
          name="nombre"
          placeholder="Nombre de categoría"
          value={formulario.nombre}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg flex-1"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
        >
          Guardar
        </button>

      </form>

    </div>

  );

}

export default FormularioCategoria;