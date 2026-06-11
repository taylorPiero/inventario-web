import { useEffect, useState } from "react";
import GraficoVentasPeriodo from "../components/GraficoVentasPeriodo";
import GraficoProductosMasVendidos from "../components/GraficoProductosMasVendidos";
import GraficoCategoriasMasVendidas from "../components/GraficoCategoriasMasVendidas";
import GraficoVentasComprasPeriodo from "../components/GraficoVentasComprasPeriodo";
import { FaWarehouse } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  FaBoxOpen,
  FaTags,
  FaShoppingCart,
  FaDollarSign
} from "react-icons/fa";

import {
  obtenerDashboardAPI,
  obtenerUltimasVentasAPI,
  obtenerStockBajoAPI,
  obtenerUltimasComprasAPI,
  obtenerProductosAgotadosAPI
} from "../services/api";

function DashboardPage() {

  const [dashboard, setDashboard] = useState({
    productos: 0,
    categorias: 0,
    ventas: 0,
    ingresos: 0,
    valor_inventario: 0
  });

  const [ultimasVentas, setUltimasVentas] = useState([]);

  const [stockBajo, setStockBajo] = useState([]);

  const [ultimasCompras, setUltimasCompras] = useState([]);

  const [productosAgotados, setProductosAgotados] = useState([]);


  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const esAdministrador = usuario?.rol === "ADMINISTRADOR";
  const esVendedor = usuario?.rol === "VENDEDOR";
  const esAlmacenero = usuario?.rol === "ALMACENERO";


  const obtenerProductosAgotados = async () => {
    const data = await obtenerProductosAgotadosAPI();
    setProductosAgotados(data);
  };

  const obtenerUltimasCompras = async () => {
    const data = await obtenerUltimasComprasAPI();
    setUltimasCompras(data);
  };
  const obtenerDashboard = async () => {

    const data = await obtenerDashboardAPI();

    setDashboard(data);

  };

  const obtenerUltimasVentas = async () => {
    

    const data = await obtenerUltimasVentasAPI();

    setUltimasVentas(data);

  };

  const obtenerStockBajo = async () => {

    const data = await obtenerStockBajoAPI();

    setStockBajo(data);

  };

  useEffect(() => {

    obtenerDashboard();
    obtenerUltimasVentas();
    obtenerStockBajo();
    obtenerUltimasCompras();
    obtenerProductosAgotados();
  }, []);

  const columnasDashboard =
    esAdministrador
      ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
      : "grid-cols-1 md:grid-cols-2";

  return (

    <div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-700">
          Bienvenido,
          <span className="text-red-700 ml-2">
            {usuario?.nombre}
          </span>
        </h2>

        <p className="text-gray-500 mt-2">
          Aquí tienes un resumen general de tu negocio.
        </p>
      </div>

      <div className={`grid ${columnasDashboard} gap-6`}>

        {/* Productos */}
        <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-5 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

          <div className="w-18 h-19 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
            <FaBoxOpen size={34} className="text-blue-600" />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase">
              Productos
            </p>

            <h2 className="text-4xl font-bold text-gray-800 mt-1">
              {dashboard.productos}
            </h2>
            <Link
              to="/productos"
              className="text-sm font-medium text-gray-400 mt-2 inline-block hover:text-red-600 transition"
            >
              Ver detalles →
            </Link>

          </div>

        </div>

        {/* valor total stock */}
        {(esAdministrador) && (
          <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-5 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

            <div className="w-18 h-19  rounded-2xl bg-purple-100 flex items-center justify-center flex-shrink-0">
              <FaWarehouse size={34} className="text-purple-600" />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase">
                Valor total Stock
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-1">
                S/. {Number(dashboard.valor_inventario).toFixed(2)}
              </h2>
              

              <p
                className="text-sm font-medium text-gray-400 mt-2 inline-block hover:text-red-600 transition"
              >
                Ver detalles →
              </p>

            </div>

          </div>
        )}

        {/* Ventas */}
        <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-5 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

          <div className="w-18 h-19 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0">
            <FaShoppingCart size={34} className="text-orange-600" />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase">
              Ventas
            </p>

            <h2 className="text-4xl font-bold text-gray-800 mt-1">
              {dashboard.ventas}
            </h2>
            <Link
              to="/ventas"
              className="text-sm font-medium text-gray-400 mt-2 inline-block hover:text-red-600 transition"
            >
              Ver detalles →
            </Link>
          </div>

        </div>

        {/* Ingresos */}
        {(esAdministrador ) && (
          <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-5 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

            <div className="w-18 h-19 rounded-2xl bg-green-100 flex items-center justify-center flex-shrink-0">
              <FaDollarSign size={34} className="text-green-600" />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase">
                Ingresos
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-1">
                S/. {Number(dashboard.ingresos).toFixed(2)}
              </h2>
              <p
                className="text-sm font-medium text-gray-400 mt-2 inline-block hover:text-red-600 transition"
              >
                Ver detalles →
              </p>
            </div>

          </div>
        )}

      </div>
      
      {esAdministrador && (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
            <GraficoVentasPeriodo />
            <GraficoVentasComprasPeriodo />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <GraficoProductosMasVendidos />
            <GraficoCategoriasMasVendidas />
          </div>
        </>
      )}

      

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">

        <div className="bg-white p-6 rounded-xl shadow-md mt-8">

          <h2 className="text-2xl font-bold mb-4 text-center">
            Últimas Ventas
          </h2>

          <table className="w-full text-center">

            <thead>

              <tr className="bg-slate-800 text-white">

                <th className="p-3">N°</th>
                <th className="p-3">Producto</th>
                <th className="p-3">Cantidad</th>
                <th className="p-3">Fecha</th>
                <th className="p-3">Total</th>

              </tr>

            </thead>
            
            <tbody>

              {ultimasVentas.slice(0, 5).map((venta, index) => (

                <tr
                  key={venta.id_venta}
                  className="border-b hover:bg-gray-100"
                >

                  <td className="p-3">
                    {index + 1}
                  </td>

                  <td className="p-3">
                    {venta.producto}
                  </td>

                  <td className="p-3">
                    {venta.cantidad}
                  </td>

                  <td className="p-3">
                    {new Date(venta.fecha).toLocaleDateString("es-PE")}
                  </td>

                  <td className="p-3 font-bold text-sky-600">
                    S/. {venta.total}
                  </td>

                  

                </tr>

              ))}

            </tbody>

          </table>
          <div className="mt-4 text-right">
            <Link
              to="/ventas"
              className="text-sm font-semibold text-gray-400 hover:text-red-600 transition"
            >
              Ver todas las ventas →
            </Link>
          </div>

        </div>

      
      
       {/* AQUÍ VA STOCK BAJO */}
          <div className="bg-white p-6 rounded-2xl shadow-md mt-8 border border-gray-100">

            <div className="flex justify-between items-start mb-6">

              <div>
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  🚨 Alertas de inventario
                </h2>

                <p className="text-gray-500 mt-1">
                  Productos que requieren atención inmediata.
                </p>
              </div>

              <div className="bg-rose-50 text-rose-600 px-5 py-3 rounded-2xl text-center">
                <p className="text-xs font-bold uppercase">
                  Alertas
                </p>

                <p className="text-2xl font-bold">
                  {stockBajo.length}
                </p>
              </div>

            </div>

            <div className="grid grid-cols-2 gap-2 mb">

              <div className="bg-red-50 rounded-md p-1.5 text-center">
                <p className="text-[15px] font-semibold text-red-500 uppercase">
                  Agotados
                </p>

                <p className="text-xl font-bold text-red-700">
                  {productosAgotados.length}
                </p>
              </div>

              <div className="bg-orange-50 rounded-md p-1.5 text-center">
                <p className="text-[15px] font-semibold text-orange-500 uppercase">
                  Stock bajo
                </p>

                <p className="text-xl font-bold text-orange-700 mt-1">
                  {stockBajo.length}
                </p>
              </div>

            </div>


            {stockBajo.length === 0 ? (

              <div className="h-56 flex flex-col items-center justify-center">

                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center text-4xl mb-4">
                  ✅
                </div>

                <p className="text-lg font-bold text-green-600">
                  Inventario saludable
                </p>

                <p className="text-gray-500">
                  No existen productos con stock crítico.
                </p>

              </div>

            ) : (

              <div className="space-y-4">

                {stockBajo.slice(0, 5).map((producto) => {

                  const esCritico = producto.stock <= 2;

                  const porcentaje = Math.min(
                    (producto.stock / 10) * 100,
                    100
                  );

                  return (

                    <div
                      key={producto.id_producto}
                      className="
                         flex
                          items-center
                          justify-between
                          px-10 py
                          rounded-xl
                          border
                          border-gray-100
                          hover:bg-gray-50
                          transition
                      "
                    >

                      <div className="flex items-center gap-2">

                        <div className="flex items-center gap-4">

                          <div
                            className={
                              esCritico
                                ? "w-8 h-8 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-2xl"
                                : "w-8 h-8 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center text-2xl"
                            }
                          >
                            ⚠️
                          </div>

                          <div>

                            <h2 className="text-2xl font-semibold text-gray-800">
                              {producto.nombre}
                            </h2>

                              
                          </div>

                        </div>

                      </div>

                      <div className="mt-5">

                        <div className="flex justify-between mb-1 gap-4">

                          <span className="text-sm text-gray-500">
                            Stock actual
                          </span>

                          <span
                            className={
                              esCritico
                                ? "font-bold text-red-800"
                                : "font-bold text-orange-800"
                            }
                          >
                            {producto.stock} unidades
                          </span>

                        </div>

                        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">

                          <div
                            className={
                              esCritico
                                ? "h-3 rounded-full bg-gradient-to-r from-red-500 to-red-400"
                                : "h-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-400"
                            }
                            style={{
                              width: `${porcentaje}%`
                            }}
                          />

                        </div>

                      </div>

                    </div>

                  );

                })}

                {stockBajo.length > 0 && (
                  <div className="mt-4 text-right">
                    <Link
                      to="/productos"
                      className="text-sm font-semibold text-gray-400 hover:text-red-600 transition"
                    >
                      Ver todos los productos →
                    </Link>
                  </div>
                )}


              </div>

            )}

          </div>
        
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-md  overflow-x-auto mt-6 border border-gray-100">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-bold text-gray-800">
              Últimas Compras
            </h2>

            <Link
              to="/compras"
              className="text-sm font-semibold text-gray-400 hover:text-red-600 transition"
            >
              Ver todas →
            </Link>

          </div>

          <table className="w-full text-center">

            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="p-3">N°</th>
                <th className="p-3">Producto</th>
                <th className="p-3">Proveedor</th>
                <th className="p-3">Cantidad</th>
                <th className="p-3">Fecha</th>
                <th className="p-3">Total</th>
              </tr>
            </thead>

            <tbody>
              {ultimasCompras.slice(0, 5).map((compra, index) => (
                <tr
                  key={compra.id_compra}
                  className="border-b hover:bg-gray-100"
                >
                  <td className="p-3">
                    {index + 1}
                  </td>

                  <td className="p-3">
                    {compra.producto}
                  </td>

                  <td className="p-3">
                    {compra.proveedor}
                  </td>

                  <td className="p-3">
                    {compra.cantidad}
                  </td>

                  <td className="p-3">
                    {compra.fecha
                      ? compra.fecha.slice(0, 10).split("-").reverse().join("/")
                      : "Sin fecha"}
                  </td>

                  <td className="p-3 font-bold text-red-600">
                    S/. {Number(compra.total).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

    </div>
    

  );

}

export default DashboardPage;