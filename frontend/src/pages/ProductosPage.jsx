import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import Dashboard from "../components/Dashboard";
import FormularioProducto from "../components/FormularioProducto";
import TablaProductos from "../components/TablaProductos";

import {
  obtenerProductosAPI,
  crearProductoAPI,
  actualizarProductoAPI,
  eliminarProductoAPI,
  obtenerCategoriasAPI,
  reactivarProductoAPI
} from "../services/api";

function ProductosPage() {

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);  
  const [mostrarInactivos, setMostrarInactivos] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    codigo: "",
    marca: "",
    precio_compra: "",
    precio_venta: "",
    stock: "",
    id_categoria: ""
  });
  const [editando, setEditando] = useState(null);

  const [busqueda, setBusqueda] = useState("");

  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const esVendedor = usuario?.rol === "VENDEDOR";

  const obtenerProductos = async () => {

    const data = await obtenerProductosAPI();

    setProductos(data);

  };

  const obtenerCategorias = async () => {

    const data = await obtenerCategoriasAPI();

    setCategorias(data);

  };

  useEffect(() => {

    obtenerProductos();
    obtenerCategorias();

  }, []);

  const cambiarFormulario = (e) => {

    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });

  };

  const guardarProducto = async (e) => {

    e.preventDefault();

    if (
      !formulario.nombre ||
      !formulario.codigo ||
      !formulario.marca ||
      !formulario.precio_compra ||
      !formulario.precio_venta ||
      !formulario.stock ||
      !formulario.id_categoria
    ) {

      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Debe completar todos los campos"
      });

      return;
    }

    if (
      parseFloat(formulario.precio_venta) <
      parseFloat(formulario.precio_compra)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Precio inválido",
        text: "El precio de venta no puede ser menor que el precio de compra"
      });

      return;
    }

    const producto = {
      ...formulario,
      precio_compra: parseFloat(formulario.precio_compra),
      precio_venta: parseFloat(formulario.precio_venta),
      stock: parseInt(formulario.stock),
      id_categoria: parseInt(formulario.id_categoria)
    };

    if (editando) {

      await actualizarProductoAPI(editando, producto);

      Swal.fire({
        icon: "success",
        title: "Producto actualizado",
        text: "Los cambios fueron guardados correctamente"
      });

      setEditando(null);

    } else {

      await crearProductoAPI(producto);

      Swal.fire({
        icon: "success",
        title: "Producto registrado",
        text: "El producto fue guardado correctamente"
      });

    }

    setFormulario({
      nombre: "",
      codigo: "",
      marca: "",
      precio_compra: "",
      precio_venta: "",
      stock: "",
      id_categoria: ""
    });

    obtenerProductos();

  };

  const eliminarProducto = async (id) => {

    const resultado = await Swal.fire({
      title: "¿Eliminar producto?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) {
      return;
    }

    await eliminarProductoAPI(id);

    Swal.fire({
      icon: "success",
      title: "Producto eliminado"
    });

    obtenerProductos();

  };

  const reactivarProducto = async (id) => {

    const respuesta = await reactivarProductoAPI(id);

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
      title: "Producto reactivado"
    });

    obtenerProductos();

  };

  const editarProducto = (producto) => {

    setFormulario({
      nombre: producto.nombre,
      codigo: producto.codigo,
      marca: producto.marca,
      precio_compra: producto.precio_compra,
      precio_venta: producto.precio_venta,
      stock: producto.stock,
      id_categoria: producto.id_categoria
    });

    setEditando(producto.id_producto);

  };

  return (

    <div>

      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Productos
      </h1>

      {!esVendedor && (
        <>
          <Dashboard productos={productos} />

          <FormularioProducto
            guardarProducto={guardarProducto}
            formulario={formulario}
            cambiarFormulario={cambiarFormulario}
            categorias={categorias}
          />
        </>
      )}

      <TablaProductos
        productos={productos}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        editarProducto={editarProducto}
        eliminarProducto={eliminarProducto}
        reactivarProducto={reactivarProducto}
        mostrarInactivos={mostrarInactivos}
        setMostrarInactivos={setMostrarInactivos}
      />

    </div>

  );

}

export default ProductosPage;