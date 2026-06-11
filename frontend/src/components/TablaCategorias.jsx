import Buscador from "./Buscador";

function TablaCategorias({
  categorias,
  editarCategoria,
  eliminarCategoria,
  busqueda,
  setBusqueda,
  reactivarCategoria
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-md">

      <Buscador
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

      <table className="w-full">

        <thead>

          <tr className="bg-blue-600 text-white">

            <th className="p-3 text-center">N°</th>
            <th className="p-3 text-center">Nombre</th>
            <th className="p-3 text-center">Acciones</th>

          </tr>

        </thead>

        <tbody>

          {categorias
            .filter((categoria) =>
              categoria.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
              categoria.estado?.toLowerCase().includes(busqueda.toLowerCase())
            )
            .map((categoria, index) => (

            <tr
              key={categoria.id_categoria}
              className="border-b"
            >

              <td className="p-3 text-center">
                {index + 1}
              </td>

              <td className="p-3 text-center">
                {categoria.nombre}
              </td>

              <td className="p-3 text-center">

                <button
                  onClick={() => editarCategoria(categoria)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg mr-2"
                >
                  Editar
                </button>

                <button
                  onClick={() => eliminarCategoria(categoria.id_categoria)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Eliminar
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default TablaCategorias;