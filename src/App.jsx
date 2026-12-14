import { Routes, Route } from "react-router-dom";
import InicioPage from "./pages/InicioPage";
import LoginPage from "./pages/LoginPage";
import RegistroPage from "./pages/RegistroPage";

import { AppLayout } from "./components/layout/AppLayout";
import { AuthLayout } from "./components/layout/AuthLayout";
import { RutaProtegida } from "./components/layout/RutasProtegidas";
import { AdminLayout } from "./components/layout/AdminLayout";

import AdminProductos from "./pages/admin/AdminProductos";
import PedidosClientes from "./pages/admin/PedidosClientes";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<InicioPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegistroPage />} />
      </Route>

      <Route element={<RutaProtegida />}>
        <Route element={<AppLayout />}></Route>
      </Route>

      <Route element={<RutaProtegida rolRequerido="ADMIN" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<PedidosClientes />} />
          <Route path="/admin/productos" element={<AdminProductos />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
