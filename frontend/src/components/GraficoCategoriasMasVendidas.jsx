import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

import { obtenerCategoriasMasVendidasAPI } from "../services/api";

const COLORS = [
  "#EF4444",
  "#111827",
  "#6B7280",
  "#9CA3AF",
  "#D1D5DB",
  "#2563EB",
  "#0F766E",
  "#7C3AED",
  "#EA580C",
  "#0891B2"
];

function GraficoCategoriasMasVendidas() {

  const [datos, setDatos] = useState([]);
  const [verTodas, setVerTodas] = useState(false);

  const obtenerDatos = async () => {
    const data = await obtenerCategoriasMasVendidasAPI();
    setDatos(data);
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  const totalUnidades = datos.reduce(
    (total, item) => total + item.cantidad,
    0
  );

  const datosMostrados = verTodas
    ? datos
    : datos.slice(0, 10);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">

      <div className="mb-6">

            <div className="flex justify-between items-center gap-4">

                <h2 className="text-2xl font-bold text-gray-800">
                Categorías más vendidas
                </h2>

                {datos.length > 0 && (
                <button
                    onClick={() => setVerTodas(!verTodas)}
                    className="
                    text-sm
                    font-semibold
                    text-gray-400
                    hover:text-red-700
                    transition
                    whitespace-nowrap
                    "
                >
                    {verTodas ? "Ver Top 10" : "Ver todas →"}
                </button>
                )}

            </div>

            <p className="text-gray-500 mt-1">
                Distribución de ventas por categoría.
            </p>

        </div>

      {datos.length === 0 ? (

        <div className="h-80 flex items-center justify-center text-gray-500 font-semibold">
          No hay Ventas registradas por categorías vendidas todavía.
        </div>

      ) : verTodas ? (

        <div className="space-y-4 max-h-80 overflow-y-auto pr-2">

          {datos.map((item, index) => {

            const porcentaje =
              totalUnidades > 0
                ? ((item.cantidad / totalUnidades) * 100).toFixed(1)
                : 0;

            return (
              <div key={index}>
                <div className="flex justify-between mb-1 gap-4">
                  <span className="font-semibold text-gray-700">
                    {item.categoria}
                  </span>

                  <span className="text-sm font-bold text-gray-600 whitespace-nowrap">
                    {item.cantidad} ({porcentaje}%)
                  </span>
                </div>

                <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                  <div
                    className="h-3 rounded-full"
                    style={{
                      width: `${porcentaje}%`,
                      backgroundColor: COLORS[index % COLORS.length]
                    }}
                  ></div>
                </div>
              </div>
            );

          })}

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">

          <div className="relative h-72">

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={datosMostrados}
                  dataKey="cantidad"
                  nameKey="categoria"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                >
                  {datosMostrados.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-4xl font-bold text-gray-800">
                {totalUnidades}
              </p>

              <p className="text-gray-500 text-sm">
                Unidades
              </p>
            </div>

          </div>

          <div className="space-y-4">

            {datosMostrados.map((item, index) => {

              const porcentaje =
                totalUnidades > 0
                  ? ((item.cantidad / totalUnidades) * 100).toFixed(1)
                  : 0;

              return (
                <div
                  key={index}
                  className="flex justify-between items-center gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor:
                          COLORS[index % COLORS.length]
                      }}
                    />

                    <span className="font-medium text-gray-700 truncate">
                      {item.categoria}
                    </span>
                  </div>

                  <span className="font-semibold text-gray-600 whitespace-nowrap">
                    {item.cantidad} ({porcentaje}%)
                  </span>
                </div>
              );

            })}

          </div>

        </div>

      )}

    </div>
  );

}

export default GraficoCategoriasMasVendidas;