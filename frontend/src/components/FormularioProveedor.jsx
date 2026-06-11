function FormularioProveedor({
  guardarProveedor,
  formulario,
  cambiarFormulario
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

      <h2 className="text-2xl font-semibold mb-4">
        Registrar Proveedor
      </h2>

      <form
        onSubmit={guardarProveedor}
        className="grid grid-cols-1 md:grid-cols-5 gap-4"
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
          name="telefono"
          placeholder="Teléfono"
          value={formulario.telefono}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
        />

        <input
          type="email"
          name="correo"
          placeholder="Correo"
          value={formulario.correo}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="direccion"
          placeholder="Dirección"
          value={formulario.direccion}
          onChange={cambiarFormulario}
          className="border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Guardar
        </button>

      </form>

    </div>

  );

}

export default FormularioProveedor;