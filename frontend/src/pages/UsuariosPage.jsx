import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { crearUsuarioAPI, 
        desactivarUsuarioAPI,
        reactivarUsuarioAPI } from "../services/api";

function UsuariosPage() {

  const [usuarios, setUsuarios] = useState([]);
  const [mostrarInactivos, setMostrarInactivos] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    usuario: "",
    password: "",
    rol: "VENDEDOR"
    });

    const cambiarFormulario = (e) => {
    setFormulario({
        ...formulario,
        [e.target.name]: e.target.value
    });
    };

    const guardarUsuario = async (e) => {
    e.preventDefault();

    const respuesta = await crearUsuarioAPI(formulario);

    if (respuesta.error) {
        Swal.fire({
        icon: "error",
        title: "Error",
        text: respuesta.error
        });

        return;
    }

    Swal.fire({
        icon: "success",
        title: "Usuario creado correctamente"
    });

    setFormulario({
        nombre: "",
        usuario: "",
        password: "",
        rol: "VENDEDOR"
    });

    obtenerUsuarios();
    };

    useEffect(() => {

        obtenerUsuarios();

    }, []);

    const obtenerUsuarios = async () => {

        try {

        const response = await fetch(
            "http://127.0.0.1:8000/usuarios"
        );

        const data = await response.json();

        setUsuarios(data);

        } catch (error) {

        console.error(error);

        }

    };


    const desactivarUsuario = async (id) => {
        const resultado = await Swal.fire({
            title: "¿Desactivar usuario?",
            text: "El usuario ya no podrá iniciar sesión.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, desactivar",
            cancelButtonText: "Cancelar"
        });

        if (!resultado.isConfirmed) return;

        const respuesta = await desactivarUsuarioAPI(id);

        if (respuesta.error) {
            Swal.fire({
            icon: "error",
            title: "Error",
            text: respuesta.error
            });

            return;
        }

        Swal.fire({
            icon: "success",
            title: "Usuario desactivado"
        });

        obtenerUsuarios();
        };

        const reactivarUsuario = async (id) => {
        const respuesta = await reactivarUsuarioAPI(id);

        if (respuesta.error) {
            Swal.fire({
            icon: "error",
            title: "Error",
            text: respuesta.error
            });

            return;
        }

        Swal.fire({
            icon: "success",
            title: "Usuario reactivado"
        });

        obtenerUsuarios();
        };



  return (

    <div>

      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Gestión de Usuarios
      </h1>



        <div className="bg-white p-6 rounded-2xl shadow-md mb-8">

            <h2 className="text-2xl font-bold mb-6">
                Nuevo Usuario
            </h2>

            <form
                onSubmit={guardarUsuario}
                className="grid grid-cols-1 md:grid-cols-5 gap-4"
            >
                <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={formulario.nombre}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg"
                required
                />

                <input
                type="text"
                name="usuario"
                placeholder="Usuario"
                value={formulario.usuario}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg"
                required
                />

                <input
                type="password"
                name="password"
                placeholder="Contraseña"
                value={formulario.password}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg"
                required
                />

                <select
                name="rol"
                value={formulario.rol}
                onChange={cambiarFormulario}
                className="border p-3 rounded-lg"
                >
                <option value="ADMINISTRADOR">Administrador</option>
                <option value="VENDEDOR">Vendedor</option>
                <option value="ALMACENERO">Almacenero</option>
                </select>

                <button
                type="submit"
                className="bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-bold"
                >
                Guardar
                </button>
            </form>

        </div>


      <div className="bg-white p-6 rounded-2xl shadow-md overflow-x-auto">


        <h2 className="text-2xl font-bold mb-6">
          Usuarios Registrados
        </h2>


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
                ? "Ver usuarios activos"
                : "Ver usuarios inactivos"}
            </button>

        </div>


        <table className="min-w-[850px] w-full text-center">
            

          <thead>

            <tr className="bg-slate-800 text-white">

              <th className="p-3">ID</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Usuario</th>
              <th className="p-3">Rol</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Acciones</th>

            </tr>

          </thead>

          <tbody>

            {usuarios
                .filter((usuario) =>
                    mostrarInactivos
                    ? usuario.estado === "INACTIVO"
                    : usuario.estado === "ACTIVO"
                )
                .map((usuario) => (
              <tr
                key={usuario.id_usuario}
                className="border-b hover:bg-gray-100"
              >

                <td className="p-3">
                  {usuario.id_usuario}
                </td>

                <td className="p-3">
                  {usuario.nombre}
                </td>

                <td className="p-3">
                  {usuario.usuario}
                </td>

                <td className="p-3">
                  {usuario.rol}
                </td>

                <td className="p-3">

                  <span
                    className={
                      usuario.estado === "ACTIVO"
                        ? "bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold"
                        : "bg-red-100 text-red-700 px-3 py-1 rounded-full font-bold"
                    }
                  >
                    {usuario.estado}
                  </span>

                </td>


                <td className="p-3">

                    {usuario.estado === "ACTIVO" ? (

                        <button
                        onClick={() => desactivarUsuario(usuario.id_usuario)}
                        className="
                            bg-red-600
                            text-white
                            px-4 py-2
                            rounded-lg
                            hover:bg-red-700
                            transition
                        "
                        >
                        Desactivar
                        </button>

                    ) : (

                        <button
                        onClick={() => reactivarUsuario(usuario.id_usuario)}
                        className="
                            bg-green-600
                            text-white
                            px-4 py-2
                            rounded-lg
                            hover:bg-green-700
                            transition
                        "
                        >
                        Reactivar
                        </button>

                    )}

                </td>






              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default UsuariosPage;