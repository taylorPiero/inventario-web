import { Link, useNavigate } from "react-router-dom";
import logo2 from "../assets/logo2.png";
import logo from "../assets/logo.png";
import logAbajo from "../assets/logAbajo.png";
import { FaUsers } from "react-icons/fa";

import {
  FaChartPie,
  FaBoxOpen,
  FaTags,
  FaShoppingCart,
  FaTruck,
  FaFileAlt,
  FaSignOutAlt,
  FaWarehouse,
  FaUserCircle,
  FaCog
} from "react-icons/fa";

function Layout({ children }) {

  const navigate = useNavigate();

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    //navigate("/login");
    window.location.href = "/login";

  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      <aside className="
        w-64
        h-screen
        sticky top-0
        bg-gradient-to-b
        from-slate-950
        via-slate-900
        to-blue-950
        text-white
        p-4
        flex flex-col
        overflow-y-auto
        ">

        <div className="mb-2 flex justify-center">
          <img
            src={logo2}
            alt="PMB Repuestos"
            className="w-full h-20 object-contain"
            
          />
        </div>

        <nav className="flex flex-col gap-2">

          <Link to="/" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl font-semibold hover:shadow-lg shadow-red-900/40">
            <FaChartPie />
            Dashboard
          </Link>

          <Link to="/productos" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
            <FaBoxOpen />
            Productos
          </Link>

          {(usuario?.rol === "ADMINISTRADOR" || usuario?.rol === "ALMACENERO") && (
            <Link to="/categorias" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
              <FaTags />
              Categorías
            </Link>
          )}

          {(usuario?.rol === "ADMINISTRADOR" || usuario?.rol === "VENDEDOR") && (
            <Link to="/ventas" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
              <FaShoppingCart />
              Ventas
            </Link>
          )}

          {(usuario?.rol === "ADMINISTRADOR" || usuario?.rol === "ALMACENERO") && (
            <Link to="/compras" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
              <FaWarehouse />
              Compras
            </Link>
          )}

          {(usuario?.rol === "ADMINISTRADOR" || usuario?.rol === "ALMACENERO") && (
            <Link to="/proveedores" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
              <FaTruck />
              Proveedores
            </Link>
          )}

          {usuario?.rol === "ADMINISTRADOR" && (
            <Link to="/reportes" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
              <FaFileAlt />
              Reportes
            </Link>
          )}

          {usuario?.rol === "ADMINISTRADOR" && (
            <Link to="/usuarios" className="flex items-center gap-4 hover:bg-red-600 p-3 rounded-xl transition">
              <FaCog />
              Ajustes
            </Link>
          )}

        </nav>

        <div className="mt-2">

          <div className="border border-slate-700 rounded-2xl p-2 mb-3 bg-slate-900/70">
            <img
              src={logAbajo}
              alt="PMB Repuestos"
              className="
                w-full
                h-58
                object-cover
                rounded-2xl
                shadow-lg
                shadow-red-900/30
              "
            />
          </div>

          <div className="flex items-center gap-3 mb-3 p-3 bg-slate-900 rounded-xl">
            <FaUserCircle size={28} />

            <div className="min-w-0">
              <p className="font-bold text-sm truncate">
                {usuario?.nombre}
              </p>

              <p className="text-xs text-slate-400">
                {usuario?.rol}
              </p>
            </div>
          </div>

          <button
            onClick={cerrarSesion}
            className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 p-3 rounded-xl transition font-semibold"
          >
            <FaSignOutAlt />
            Cerrar sesión
          </button>

        </div>

      </aside>

      <main className="flex-1 h-screen overflow-y-auto p-8 bg-gray-100">
        {children}
      </main>

    </div>
  );

}

export default Layout;