import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { loginAPI } from "../services/api";

function LoginPage() {

  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    usuario: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });

  };

  const iniciarSesion = async (e) => {

    e.preventDefault();

    const data = await loginAPI(formulario);

    if (data.error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: data.error
      });

      return;
    }

    localStorage.setItem(
      "usuario",
      JSON.stringify(data.usuario)
    );

    Swal.fire({
      icon: "success",
      title: "Bienvenido",
      text: data.usuario.nombre,
      timer: 1500,
      showConfirmButton: false
    });

    window.location.href = "/";
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-red-700 mb-2">
          PMB Repuestos
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Iniciar sesión
        </p>

        <form
          onSubmit={iniciarSesion}
          className="space-y-5"
        >

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Usuario
            </label>

            <input
              type="text"
              name="usuario"
              value={formulario.usuario}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />

          </div>

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Contraseña
            </label>

            <input
              type="password"
              name="password"
              value={formulario.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />

          </div>

          <button
            type="submit"
            className="w-full bg-red-700 text-white p-3 rounded-xl hover:bg-red-800 transition font-bold"
          >
            Ingresar
          </button>

        </form>

      </div>

    </div>

  );

}

export default LoginPage;