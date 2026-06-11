import { useEffect, useState } from "react";
import { obtenerProductosMasVendidosAPI } from "../services/api";
import { Link } from "react-router-dom";

function GraficoProductosMasVendidos() {

  const [datos, setDatos] = useState([]);

  const obtenerDatos = async () => {
    const data = await obtenerProductosMasVendidosAPI();

    const ordenados = [...data].sort(
      (a, b) => b.cantidad - a.cantidad
    );

    setDatos(ordenados);
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  const totalUnidades = datos.reduce(
    (total, item) => total + item.cantidad,
    0
  );

  const mayorCantidad =
    datos.length > 0
      ? Math.max(...datos.map((item) => item.cantidad))
      : 0;

  // 🎨 PALETA PRO
  const getColor = (index) => {
    const colors = [
      "#4F46E5", // Indigo
      "#06B6D4", // Cyan
      "#10B981", // Emerald
      "#F59E0B", // Amber
      "#64748B", // Slate
    ];

    return colors[index] || "#94A3B8";
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">

      {/* HEADER */}
      <div className="flex justify-between items-start mb-6">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Productos más vendidos
          </h2>

          <p className="text-gray-500 mt-1">
            Ranking por cantidad vendida.
          </p>
        </div>

        <div className="bg-indigo-50 text-indigo-700 px-5 py-3 rounded-2xl text-center shadow-sm">
          <p className="text-xs font-bold uppercase">
            Total unidades
          </p>

          <p className="text-2xl font-bold">
            {totalUnidades}
          </p>
        </div>

      </div>

      {/* LISTA */}
      {datos.length === 0 ? (

        <div className="h-80 flex items-center justify-center text-gray-500 font-semibold">
          No hay productos vendidos todavía.
        </div>

      ) : (

        <div className="space-y-5">

          {datos.slice(0, 5).map((producto, index) => {

            const porcentaje =
              mayorCantidad > 0
                ? (producto.cantidad / mayorCantidad) * 100
                : 0;

            const color = getColor(index);

            return (

              <div
                key={index}
                className="flex items-center gap-4"
              >

                <div className="w-10 text-center font-bold text-gray-700">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                  style={{ backgroundColor: `${color}15` }}
                >
                  📦
                </div>

                <div className="flex-1">

                  <div className="flex justify-between items-center mb-2">

                    <h3 className="font-bold text-gray-800">
                      {producto.producto}
                    </h3>

                    <span className="text-sm text-gray-500 font-semibold">
                      {producto.cantidad} unidades
                    </span>

                  </div>

                  {/* PROGRESS BAR */}
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">

                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${porcentaje}%`,
                        backgroundColor: color
                      }}
                    ></div>

                  </div>

                </div>

              </div>

            );

          })}

          <div className="mt-5 text-right">
            <Link
              to="/reportes"
              className="text-sm font-semibold text-gray-400 hover:text-red-600 transition"
            >
              Ver reporte completo →
            </Link>
          </div>

        </div>

      )}

    </div>
  );
}

export default GraficoProductosMasVendidos;