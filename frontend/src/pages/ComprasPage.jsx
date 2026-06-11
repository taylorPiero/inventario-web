import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import FormularioCompra from "../components/FormularioCompra";
import TablaCompras from "../components/TablaCompras";

import {
  obtenerComprasAPI,
  crearCompraAPI,
  obtenerProductosAPI,
  obtenerProveedoresAPI,
  obtenerCategoriasAPI,
  anularCompraAPI,
  buscarProveedorAPI
} from "../services/api";

function ComprasPage() {

  const [compras, setCompras] = useState([]);
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const [formulario, setFormulario] = useState({
    tipo_proveedor: "existente",
    id_proveedor: "",
    nuevo_proveedor: "",
    nuevo_proveedor_telefono: "",
    nuevo_proveedor_correo: "",
    nuevo_proveedor_direccion: "",

    tipo_producto: "existente",
    id_producto: "",
    nuevo_producto: "",
    nuevo_codigo: "",
    nueva_marca: "",

    tipo_categoria: "existente",
    id_categoria: "",
    nueva_categoria: "",

    cantidad: "",
    total_compra: "",
    costo_unitario: "",
    precio_venta: ""
  });

  const obtenerCompras = async () => {
    const data = await obtenerComprasAPI();
    setCompras(data);
  };

  const obtenerProductos = async () => {
    const data = await obtenerProductosAPI();
    setProductos(data);
  };

  const obtenerProveedores = async () => {
    const data = await obtenerProveedoresAPI();
    setProveedores(data);
  };

  const obtenerCategorias = async () => {
    const data = await obtenerCategoriasAPI();
    setCategorias(data);
  };

  useEffect(() => {
    obtenerCompras();
    obtenerProductos();
    obtenerProveedores();
    obtenerCategorias();
  }, []);

  const cambiarFormulario = (e) => {

    console.log(e.target.name, e.target.value);
    const { name, value } = e.target;

    const nuevoFormulario = {
      ...formulario,
      [name]: value
    };

    if (
      name === "cantidad" ||
      name === "total_compra"
    ) {

      const cantidad = parseFloat(
        name === "cantidad" ? value : nuevoFormulario.cantidad
      );

      const totalCompra = parseFloat(
        name === "total_compra" ? value : nuevoFormulario.total_compra
      );

      if (cantidad > 0 && totalCompra > 0) {

        const costoUnitario = totalCompra / cantidad;

        nuevoFormulario.costo_unitario = costoUnitario.toFixed(2);

        if (!nuevoFormulario.precio_venta) {
          nuevoFormulario.precio_venta = (costoUnitario * 1.20).toFixed(2);
        }

      }

    }

    setFormulario(nuevoFormulario);

  };

  const guardarCompra = async (e) => {

    e.preventDefault();

    if (
      parseInt(formulario.cantidad) <= 0 ||
      parseFloat(formulario.total_compra) <= 0 ||
      parseFloat(formulario.costo_unitario) <= 0
    ) {

      Swal.fire({
        icon: "warning",
        title: "Datos inválidos",
        text: "La cantidad, el total de compra y el costo unitario deben ser mayores a cero"
      });

      return;

    }

    const datosCompra = {
      cantidad: parseInt(formulario.cantidad),
      costo_unitario: parseFloat(formulario.costo_unitario),
      id_usuario: usuario.id_usuario
    };

    if (formulario.tipo_proveedor === "existente") {
      datosCompra.id_proveedor = parseInt(formulario.id_proveedor);
    } else {
      datosCompra.nuevo_proveedor = formulario.nuevo_proveedor;
      datosCompra.nuevo_proveedor_telefono = formulario.nuevo_proveedor_telefono;
      datosCompra.nuevo_proveedor_correo = formulario.nuevo_proveedor_correo;
      datosCompra.nuevo_proveedor_direccion = formulario.nuevo_proveedor_direccion;
    }

    if (formulario.tipo_producto === "existente") {
      datosCompra.id_producto = parseInt(formulario.id_producto);
    } else {
      datosCompra.nuevo_producto = formulario.nuevo_producto;
      datosCompra.nuevo_codigo = formulario.nuevo_codigo;
      datosCompra.nueva_marca = formulario.nueva_marca;
      datosCompra.precio_venta = parseFloat(formulario.precio_venta);

      if (formulario.tipo_categoria === "existente") {
        datosCompra.id_categoria = parseInt(formulario.id_categoria);
      } else {
        datosCompra.nueva_categoria = formulario.nueva_categoria;
      }
    }

    if (formulario.tipo_proveedor === "nuevo") {

      const proveedorExistente =
        await buscarProveedorAPI(
          formulario.nuevo_proveedor
        );

         console.log(
            "Proveedor encontrado:",
            proveedorExistente
          );

      if (proveedorExistente?.id_proveedor) {

        const resultado = await Swal.fire({
          icon: "question",
          title: "Proveedor existente",
          html: `
            <b>${proveedorExistente.nombre}</b><br>
            ${proveedorExistente.telefono || ""}<br>
            ${proveedorExistente.correo || ""}<br>
            ${proveedorExistente.direccion || ""}
            <br><br>
            ¿Desea utilizar este proveedor?
          `,
          showCancelButton: true,
          confirmButtonText: "Sí, utilizar",
          cancelButtonText: "Cancelar"
        });

        if (!resultado.isConfirmed) {
          return;
        }

        datosCompra.id_proveedor =
          proveedorExistente.id_proveedor;

        delete datosCompra.nuevo_proveedor;
        delete datosCompra.nuevo_proveedor_telefono;
        delete datosCompra.nuevo_proveedor_correo;
        delete datosCompra.nuevo_proveedor_direccion;
      }
    }


    const respuesta = await crearCompraAPI(datosCompra);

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
      title: "Compra registrada",
      text: `Total: S/. ${respuesta.total}`
    });

    setFormulario({
      tipo_proveedor: "existente",
      id_proveedor: "",
      nuevo_proveedor: "",
      nuevo_proveedor_telefono: "",
      nuevo_proveedor_correo: "",
      nuevo_proveedor_direccion: "",

      tipo_producto: "existente",
      id_producto: "",
      nuevo_producto: "",
      nuevo_codigo: "",
      nueva_marca: "",

      tipo_categoria: "existente",
      id_categoria: "",
      nueva_categoria: "",

      cantidad: "",
      total_compra: "",
      costo_unitario: "",
      precio_venta: ""
    });

    obtenerCompras();
    obtenerProductos();

  };

  const anularCompra = async (id) => {

    const resultado = await Swal.fire({
      title: "¿Anular compra?",
      text: "El stock agregado será descontado del producto",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, anular",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) return;

    const respuesta = await anularCompraAPI(id);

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
      title: "Compra anulada",
      text: "El stock fue descontado correctamente"
    });

    setCompras((comprasActuales) =>
      comprasActuales.map((compra) =>
        compra.id_compra === id
          ? { ...compra, estado: "ANULADA" }
          : compra
      )
    );

    obtenerProductos();

  };


  const verificarProveedorExistente = async () => {

    if (
      formulario.tipo_proveedor !== "nuevo" ||
      !formulario.nuevo_proveedor.trim()
    ) {
      return;
    }

    const proveedorExistente = await buscarProveedorAPI(
      formulario.nuevo_proveedor
    );

    if (!proveedorExistente?.id_proveedor) {
      return;
    }

    const resultado = await Swal.fire({
      icon: "question",
      title: "Proveedor existente",
      html: `
        <b>${proveedorExistente.nombre}</b><br>
        ${proveedorExistente.telefono || ""}<br>
        ${proveedorExistente.correo || ""}<br>
        ${proveedorExistente.direccion || ""}
        <br><br>
        ¿Desea utilizar este proveedor?
      `,
      showCancelButton: true,
      confirmButtonText: "Sí, utilizar",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) {
      return;
    }

    setFormulario((formularioActual) => ({
      ...formularioActual,
      tipo_proveedor: "existente",
      id_proveedor: proveedorExistente.id_proveedor,
      nuevo_proveedor: "",
      nuevo_proveedor_telefono: "",
      nuevo_proveedor_correo: "",
      nuevo_proveedor_direccion: ""
    }));

  };



  return (

    <div>

      <h1 className="text-4xl font-bold mb-8 text-blue-700">
        Compras
      </h1>

      <FormularioCompra
        guardarCompra={guardarCompra}
        formulario={formulario}
        cambiarFormulario={cambiarFormulario}
        proveedores={proveedores}
        productos={productos}
        categorias={categorias}
        verificarProveedorExistente={verificarProveedorExistente}
      />

      <TablaCompras
        compras={compras}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        anularCompra={anularCompra}
      />

    </div>

  );

}

export default ComprasPage;