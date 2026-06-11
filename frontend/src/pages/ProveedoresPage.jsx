import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import FormularioProveedor from "../components/FormularioProveedor";
import TablaProveedores from "../components/TablaProveedores";

import {
  obtenerProveedoresAPI,
  crearProveedorAPI,
  actualizarProveedorAPI,
  eliminarProveedorAPI,
  reactivarProveedorAPI
} from "../services/api";

function ProveedoresPage() {

  const [proveedores, setProveedores] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const [formulario, setFormulario] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    direccion: ""
  });

  const [editando, setEditando] = useState(null);

  const obtenerProveedores = async () => {
    const data = await obtenerProveedoresAPI();
    setProveedores(data);
  };

  useEffect(() => {
    obtenerProveedores();
  }, []);

  const cambiarFormulario = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const guardarProveedor = async (e) => {
    e.preventDefault();

    if (editando) {
      await actualizarProveedorAPI(editando, formulario);

      Swal.fire({
        icon: "success",
        title: "Proveedor actualizado",
        text: "Los cambios fueron guardados correctamente"
      });

      setEditando(null);
    } else {
      await crearProveedorAPI(formulario);

      Swal.fire({
        icon: "success",
        title: "Proveedor registrado",
        text: "El proveedor fue guardado correctamente"
      });
    }

    setFormulario({
      nombre: "",
      telefono: "",
      correo: "",
      direccion: ""
    });

    obtenerProveedores();
  };

  const editarProveedor = (proveedor) => {
    setFormulario({
      nombre: proveedor.nombre,
      telefono: proveedor.telefono || "",
      correo: proveedor.correo || "",
      direccion: proveedor.direccion || ""
    });

    setEditando(proveedor.id_proveedor);
  };

  const eliminarProveedor = async (id) => {
    const resultado = await Swal.fire({
      title: "¿Eliminar proveedor?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) {
      return;
    }

    await eliminarProveedorAPI(id);

    Swal.fire({
      icon: "success",
      title: "Proveedor eliminado"
    });

    obtenerProveedores();
  };

  const reactivarProveedor = async (id) => {

        const respuesta = await reactivarProveedorAPI(id);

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
            title: "Proveedor reactivado"
        });

        setProveedores((proveedoresActuales) =>
            proveedoresActuales.map((proveedor) =>
            proveedor.id_proveedor === id
                ? { ...proveedor, estado: "ACTIVO" }
                : proveedor
            )
        );

    };


  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Proveedores
      </h1>

      <FormularioProveedor
        guardarProveedor={guardarProveedor}
        formulario={formulario}
        cambiarFormulario={cambiarFormulario}
      />

      <TablaProveedores
        proveedores={proveedores}
        editarProveedor={editarProveedor}
        eliminarProveedor={eliminarProveedor}
        reactivarProveedor={reactivarProveedor}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />
    </div>
  );
}

export default ProveedoresPage;