import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import FormularioVenta from "../components/FormularioVenta";
import TablaVentas from "../components/TablaVentas";

import {
  obtenerVentasAPI,
  crearVentaAPI,
  obtenerProductosAPI,
  anularVentaAPI
} from "../services/api";

function VentasPage() {

  const [ventas, setVentas] = useState([]);
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [mostrarAnuladas, setMostrarAnuladas] = useState(false);

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const [formulario, setFormulario] = useState({
    id_producto: "",
    cantidad: ""
  });

  const obtenerVentas = async () => {

    const data = await obtenerVentasAPI();

    setVentas(data);

  };

  const obtenerProductos = async () => {

    const data = await obtenerProductosAPI();

    setProductos(data);

  };

  useEffect(() => {

    obtenerVentas();
    obtenerProductos();

  }, []);

  const cambiarFormulario = (e) => {

    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });

  };

  const guardarVenta = async (e) => {

    e.preventDefault();

    const respuesta = await crearVentaAPI({
      id_producto: parseInt(formulario.id_producto),
      cantidad: parseInt(formulario.cantidad),
      id_usuario: usuario.id_usuario
    });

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
      title: "Venta registrada correctamente",
      html: `
        <p><strong>Producto:</strong> ${respuesta.producto}</p>
        <p><strong>Cantidad:</strong> ${respuesta.cantidad}</p>
        <p><strong>Total:</strong> S/. ${respuesta.total}</p>
      `
    });

    setFormulario({
      id_producto: "",
      cantidad: ""
    });

    obtenerVentas();
    obtenerProductos();

  };


  const anularVenta = async (id) => {

    const resultado = await Swal.fire({
      title: "¿Anular venta?",
      text: "El stock será devuelto al producto",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, anular",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) return;

    const respuesta = await anularVentaAPI(id);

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
      title: "Venta anulada",
      text: "El stock fue devuelto correctamente"
    });

    setVentas((ventasActuales) =>
      ventasActuales.map((venta) =>
        venta.id_venta === id
          ? { ...venta, estado: "ANULADA" }
          : venta
      )
    );

    obtenerVentas();
    obtenerProductos();

  };


  return (

    <div>

      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Ventas
      </h1>

      <FormularioVenta
        guardarVenta={guardarVenta}
        formulario={formulario}
        cambiarFormulario={cambiarFormulario}
        productos={productos}
      />

      <TablaVentas
        ventas={ventas}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        anularVenta={anularVenta}
        mostrarAnuladas={mostrarAnuladas}
        setMostrarAnuladas={setMostrarAnuladas}
      />

    </div>

  );

}

export default VentasPage;