import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { obtenerVentasPeriodoAPI } from "../services/api";

function GraficoVentasPeriodo() {
  const [periodo, setPeriodo] = useState(30);
  const [datos, setDatos] = useState([]);

  const formatearFecha = (fecha) => {
    const fechaObj = new Date(`${fecha}T00:00:00`);

    const diaSemana = fechaObj.toLocaleDateString("es-PE", {
      weekday: "short",
    });

    const dia = fechaObj.toLocaleDateString("es-PE", {
      day: "2-digit",
    });

    const mes = fechaObj.toLocaleDateString("es-PE", {
      month: "2-digit",
    });

    return `${diaSemana} ${dia}/${mes}`;
  };

  const obtenerDatos = async () => {
    const data = await obtenerVentasPeriodoAPI(periodo);

    const datosFormateados = data.map((item) => ({
      ...item,
      fechaTexto: formatearFecha(item.fecha),
    }));

    setDatos(datosFormateados);
  };

  useEffect(() => {
    obtenerDatos();
  }, [periodo]);

  const totalIngresos = datos.reduce(
    (total, item) => total + item.ingresos,
    0
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mt-8 border border-gray-100">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Ventas del período
          </h2>

          <p className="text-gray-500 mt-1">
            Ingresos registrados por día para visualizar cómo va el negocio.
          </p>

          <p className="text-sm font-semibold text-indigo-600 mt-2">
            Total del período: S/. {totalIngresos.toFixed(2)}
          </p>
        </div>

        <select
          value={periodo}
          onChange={(e) => setPeriodo(Number(e.target.value))}
          className="
            border border-gray-200
            px-4 py-2
            rounded-xl
            text-gray-700
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        >
          <option value="7">Últimos 7 días</option>
          <option value="15">Últimos 15 días</option>
          <option value="30">Últimos 30 días</option>
        </select>
      </div>

      {datos.length === 0 ? (
        <div className="h-80 flex items-center justify-center text-gray-500 font-semibold">
          No hay ventas registradas en esos dias.
        </div>
      ) : (
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={datos}
              margin={{
                top: 10,
                right: 10,
                left: -20,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="ventasGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#6366F1"
                    stopOpacity={0.25}
                  />
                  <stop
                    offset="100%"
                    stopColor="#6366F1"
                    stopOpacity={0}
                  />
                </linearGradient>

                <filter id="shadow">
                  <feDropShadow
                    dx="0"
                    dy="4"
                    stdDeviation="5"
                    floodColor="#6366F1"
                    floodOpacity="0.25"
                  />
                </filter>
              </defs>

              <CartesianGrid vertical={false} stroke="#F1F5F9" />

              <XAxis
                dataKey="fechaTexto"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#64748B",
                  fontSize: 12,
                }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#64748B",
                  fontSize: 12,
                }}
              />

              <Tooltip
                formatter={(value) => [`S/. ${value}`, "Ingresos"]}
                labelFormatter={(label) => `Fecha: ${label}`}
                cursor={{
                  stroke: "#6366F1",
                  strokeWidth: 1,
                  strokeDasharray: "4 4",
                }}
                contentStyle={{
                  borderRadius: "16px",
                  border: "none",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                  padding: "10px 14px",
                }}
              />

              <Area
                type="natural"
                dataKey="ingresos"
                stroke="#6366F1"
                strokeWidth={4}
                fill="url(#ventasGradient)"
                filter="url(#shadow)"
                dot={{
                  r: 4,
                  fill: "#6366F1",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 7,
                  fill: "#4F46E5",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default GraficoVentasPeriodo;