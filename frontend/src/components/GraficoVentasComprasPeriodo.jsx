import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

import { obtenerVentasComprasPeriodoAPI } from "../services/api";

function GraficoVentasComprasPeriodo() {

  const [periodo, setPeriodo] = useState(30);
  const [datos, setDatos] = useState([]);

  const formatearFecha = (fecha) => {
    const fechaObj = new Date(`${fecha}T00:00:00`);

    const diaSemana = fechaObj.toLocaleDateString("es-PE", {
      weekday: "short"
    });

    const dia = fechaObj.toLocaleDateString("es-PE", {
      day: "2-digit"
    });

    const mes = fechaObj.toLocaleDateString("es-PE", {
      month: "2-digit"
    });

    return `${diaSemana} ${dia}/${mes}`;
  };

  const obtenerDatos = async () => {
    const data = await obtenerVentasComprasPeriodoAPI(periodo);

    const datosFormateados = data.map((item) => ({
      ...item,
      fechaTexto: formatearFecha(item.fecha)
    }));

    setDatos(datosFormateados);
  };

  useEffect(() => {
    obtenerDatos();
  }, [periodo]);

  const totalVentas = datos.reduce(
    (total, item) => total + item.ventas,
    0
  );

  const totalCompras = datos.reduce(
    (total, item) => total + item.compras,
    0
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Ventas vs Compras
          </h2>

          <p className="text-gray-500 mt-1">
            Comparación de ingresos y compras por día.
          </p>

          <p className="text-sm font-semibold text-gray-500 mt-2">
            Ventas: <span className="text-indigo-600">S/. {totalVentas.toFixed(2)}</span>
            {" "} | Compras: <span className="text-red-600">S/. {totalCompras.toFixed(2)}</span>
          </p>
        </div>

        <select
          value={periodo}
          onChange={(e) => setPeriodo(Number(e.target.value))}
          className="border border-gray-200 px-4 py-2 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="7">Últimos 7 días</option>
          <option value="15">Últimos 15 días</option>
          <option value="30">Últimos 30 días</option>
        </select>

      </div>

      {datos.length === 0 ? (
        <div className="h-80 flex items-center justify-center text-gray-500 font-semibold">
          No hay datos de ventas o compras en esos dias.
        </div>
      ) : (
        <div className="w-full   min-w-0 h-80">
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart
              data={datos}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="ventasArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="comprasArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} stroke="#F1F5F9" />

              <XAxis
                dataKey="fechaTexto"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />

              <Tooltip
                formatter={(value, name) => [
                  `S/. ${Number(value).toFixed(2)}`,
                  name === "ventas" ? "Ventas" : "Compras"
                ]}
                labelFormatter={(label) => `Fecha: ${label}`}
                cursor={{
                  stroke: "#94A3B8",
                  strokeWidth: 1,
                  strokeDasharray: "4 4"
                }}
                contentStyle={{
                  borderRadius: "16px",
                  border: "none",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                  padding: "10px 14px"
                }}
              />

              <Legend />

              <Area
                type="natural"
                dataKey="ventas"
                stroke="#6366F1"
                strokeWidth={3}
                fill="url(#ventasArea)"
                activeDot={{ r: 6 }}
              />

              <Area
                type="natural"
                dataKey="compras"
                stroke="#EF4444"
                strokeWidth={3}
                fill="url(#comprasArea)"
                activeDot={{ r: 6 }}
              />

            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

    </div>
  );

}

export default GraficoVentasComprasPeriodo;