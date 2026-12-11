import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Navbar({ cantidadItems, onAbrirCarrito }) {
  const { usuario, estaAutenticado, logout } = useAuth();
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    logout();
    navigate("/"); 
  };

  return (
    <header className="bg-[#1f1611] text-white border-b border-[#3e2c23] px-8 py-4 sticky top-0 z-40">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <div className="font-bold text-2xl text-amber-500 tracking-wide">
          <Link to="/">AmberCafe</Link>
        </div>

        <nav className="hidden sm:flex gap-8 text-sm font-medium text-gray-300">
          <Link to="/" className="hover:text-amber-400 transition">
            Inicio
          </Link>
          <a href="#" className="hover:text-amber-400 transition">
            Pedidos
          </a>
        </nav>
        <div className="flex items-center gap-4">
          {estaAutenticado ? (
            <div className="flex items-center gap-4">
              <span>hola, {usuario?.nombre || usuario?.email}</span>
              <button onClick={handleCerrarSesion} className="text-sm font-bold">
                salir
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-gray-300 hover:text-amber-400 transition"
              >
                Login
              </Link>
              <Link
                to="/registro"
                className="text-sm font-medium bg-amber-600/20 text-amber-400 border border-amber-500/30 hover:bg-amber-600 hover:text-white px-4 py-1.5 rounded-lg transition"
              >
                Registro
              </Link>
            </>
          )}

          <button
            onClick={onAbrirCarrito}
            className="relative flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white p-2.5 rounded-full transition shadow cursor-pointer"
            aria-label="Abrir carrito"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {cantidadItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow">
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
