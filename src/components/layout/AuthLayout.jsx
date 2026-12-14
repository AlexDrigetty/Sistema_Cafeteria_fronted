import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar reutilizado (pero sin el carrito si quisieras, aquí lo dejo) */}
      <Navbar cantidadItems={0} onAbrirCarrito={() => {}} />

      <div className="flex flex-1 overflow-hidden">
        {/* Lado Izquierdo: Imagen (Oculto en móviles) */}
        <div className="hidden lg:block lg:w-1/2 relative bg-gray-100">
          <img 
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop" 
            alt="Cafeteria" 
            className="absolute inset-0 w-full h-full object-cover grayscale-20%"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-12 left-12 text-white z-10">
            <h1 className="text-4xl font-serif font-bold mb-2">El arte del café.</h1>
            <p className="text-lg opacity-90">Únete a nosotros y descubre nuevos sabores.</p>
          </div>
        </div>

        {/* Lado Derecho: Formulario */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}