import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";

import DashboardPage from "./pages/DashboardPage";
import ProductosPage from "./pages/ProductosPage";
import CategoriasPage from "./pages/CategoriasPage";
import VentasPage from "./pages/VentasPage";
import LoginPage from "./pages/LoginPage";
import ProveedoresPage from "./pages/ProveedoresPage";
import ComprasPage from "./pages/ComprasPage";
import ReportesPage from "./pages/ReportesPage";
import UsuariosPage from "./pages/UsuariosPage";

function App() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const puedeEntrar = (rolesPermitidos) => {
    return usuario && rolesPermitidos.includes(usuario.rol);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={usuario ? <Navigate to="/" /> : <LoginPage />}
        />

        <Route
          path="/*"
          element={
            usuario ? (
              <Layout>
                <Routes>
                  <Route path="/" element={<DashboardPage />} />

                  <Route path="/productos" element={<ProductosPage />} />

                  <Route
                    path="/categorias"
                    element={
                      puedeEntrar(["ADMINISTRADOR", "ALMACENERO"])
                        ? <CategoriasPage />
                        : <Navigate to="/" />
                    }
                  />

                  <Route
                    path="/ventas"
                    element={
                      puedeEntrar(["ADMINISTRADOR", "VENDEDOR"])
                        ? <VentasPage />
                        : <Navigate to="/" />
                    }
                  />

                  <Route
                    path="/compras"
                    element={
                      puedeEntrar(["ADMINISTRADOR", "ALMACENERO"])
                        ? <ComprasPage />
                        : <Navigate to="/" />
                    }
                  />

                  <Route
                    path="/proveedores"
                    element={
                      puedeEntrar(["ADMINISTRADOR", "ALMACENERO"])
                        ? <ProveedoresPage />
                        : <Navigate to="/" />
                    }
                  />

                  <Route
                    path="/reportes"
                    element={
                      puedeEntrar(["ADMINISTRADOR"])
                        ? <ReportesPage />
                        : <Navigate to="/" />
                    }
                  />

                  <Route
                    path="/usuarios"
                    element={
                      puedeEntrar(["ADMINISTRADOR"])
                        ? <UsuariosPage />
                        : <Navigate to="/" />
                    }
                  />



                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;