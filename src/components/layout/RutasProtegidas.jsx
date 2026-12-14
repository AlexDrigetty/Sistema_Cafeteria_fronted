import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export function RutaProtegida({ rolRequerido }) {
  const { usuario, estaAutenticado, cargandoAuth } = useAuth();

  if (cargandoAuth) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#006241] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[#006241] mt-4 font-bold animate-pulse">
          Verificando acceso...
        </p>
      </div>
    );
  }

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (rolRequerido && usuario?.rol !== rolRequerido) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
