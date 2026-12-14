// Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ShoppingBag, User } from "lucide-react";

function Navbar({ cantidadItems, onAbrirCarrito }) {
  const { usuario, estaAutenticado, logout } = useAuth();
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    logout();
    navigate("/"); 
  };

  return (
    <header className="bg-white text-[#1E3932] border-b border-gray-200 sticky top-0 z-40">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        {/* Logo */}
        <div className="font-extrabold text-2xl text-[#006241] tracking-tighter">
          <Link to="/">AmberCafe.</Link>
        </div>

        {/* Links */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-[#006241] transition-colors">Inicio</Link>
          <a href="#" className="hover:text-[#006241] transition-colors">Menú</a>
          <a href="#" className="hover:text-[#006241] transition-colors">Recompensas</a>
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-6">
          {estaAutenticado ? (
            <div className="flex items-center gap-4 text-sm font-medium">
              <span className="text-gray-600 hidden sm:block">
                Hola, {usuario?.nombre.split(' ')[0] || "Cliente"}
              </span>
              <button 
                onClick={handleCerrarSesion} 
                className="text-[#006241] border border-[#006241] px-4 py-1.5 hover:bg-[#006241] hover:text-white transition-colors"
              >
                Salir
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 text-sm font-medium">
              <Link to="/login" className="hidden sm:flex items-center gap-1 hover:text-[#006241]">
                <User className="w-4 h-4" /> Iniciar Sesión
              </Link>
              <Link 
                to="/registro" 
                className="border border-[#006241] text-[#006241] hover:bg-[#006241] hover:text-white px-4 py-1.5 transition-colors"
              >
                Registro
              </Link>
            </div>
          )}

          <button
            onClick={onAbrirCarrito}
            className="relative flex items-center justify-center p-2 text-[#1E3932] hover:text-[#006241] transition cursor-pointer"
          >
            <ShoppingBag className="w-6 h-6" />
            {cantidadItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#006241] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center">
                {cantidadItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;