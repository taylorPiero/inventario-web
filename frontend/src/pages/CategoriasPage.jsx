import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import FormularioCategoria from "../components/FormularioCategoria";
import TablaCategorias from "../components/TablaCategorias";


import {
  obtenerCategoriasAPI,
  crearCategoriaAPI,
  actualizarCategoriaAPI,
  eliminarCategoriaAPI
} from "../services/api";

function CategoriasPage() {

  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const [formulario, setFormulario] = useState({
    nombre: ""
  });

  const [editando, setEditando] = useState(null);

    const obtenerCategorias = async () => {

    const data = await obtenerCategoriasAPI();

    setCategorias(data);

  };
  useEffect(() => {

    obtenerCategorias();

  }, []);

  const cambiarFormulario = (e) => {

    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });

  };

  const guardarCategoria = async (e) => {

    e.preventDefault();

    if (editando) {

      await actualizarCategoriaAPI(
        editando,
        formulario
      );

      Swal.fire({
        icon: "success",
        title: "Categoría actualizada",
        text: "Los cambios fueron guardados correctamente"
      });

      setEditando(null);

    } else {

      await crearCategoriaAPI(formulario);

      Swal.fire({
        icon: "success",
        title: "Categoría registrada",
        text: "La categoría fue guardada correctamente"
      });

    }

    setFormulario({
      nombre: ""
    });

    obtenerCategorias();

  };

  const editarCategoria = (categoria) => {

    setFormulario({
      nombre: categoria.nombre
    });

    setEditando(categoria.id_categoria);

  };

  const eliminarCategoria = async (id) => {

    const resultado = await Swal.fire({
      title: "¿Eliminar categoría?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) {
      return;
    }

    await eliminarCategoriaAPI(id);

    Swal.fire({
      icon: "success",
      title: "Categoría eliminada"
    });

    obtenerCategorias();

  };

  return (

    <div>

      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Categorías
      </h1>

      <FormularioCategoria
        guardarCategoria={guardarCategoria}
        formulario={formulario}
        cambiarFormulario={cambiarFormulario}
      />

      <TablaCategorias
        categorias={categorias}
        editarCategoria={editarCategoria}
        eliminarCategoria={eliminarCategoria}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

    </div>

  );

}

export default CategoriasPage;