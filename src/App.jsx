import { Routes, Route } from "react-router-dom";
import InicioPage from "./pages/InicioPage";
import LoginPage from "./pages/LoginPage";
import RegistroPage from "./pages/RegistroPage";

import { AppLayout } from "./components/layout/AppLayout";
import { AdminAutenticado } from "./components/layout/AdminAutenticado";
import PedidosClientes from "./pages/admin/PedidosClientes";
import { AdminLayout } from "./components/layout/AdminLayout";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<InicioPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegistroPage />} />
      </Route>

      {/* <Route element={<AutenticadoRuta />}>
        <Route element={<AppLayout />}>
          <Route path="/cliente" element={<ClientePage />} />
        </Route>
        </Route> */}

      <Route element={<AdminAutenticado />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<PedidosClientes />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
