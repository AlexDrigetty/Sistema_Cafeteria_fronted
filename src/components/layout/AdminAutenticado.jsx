import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export function AdminAutenticado() {
  const { usuario, estaAutenticado, cargandoAuth } = useAuth();

  if (cargandoAuth) {
    return (
      <div className="min-h-screen bg-[#1a120b] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-amber-500 mt-4 animate-pulse">
          Verificando acceso...
        </p>
      </div>
    );
  }

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (usuario?.rol !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
