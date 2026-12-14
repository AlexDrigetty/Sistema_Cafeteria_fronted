import { useState } from "react";
import { Outlet, useNavigate, NavLink, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import {
  LayoutDashboard,
  Coffee,
  Users,
  Settings,
  LogOut,
  Store,
  Menu,
  X,
} from "lucide-react";

export function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { name: "Órdenes", path: "/admin", icon: LayoutDashboard },
    { name: "Productos", path: "/admin/productos", icon: Coffee },
    { name: "Clientes", path: "/admin/clientes", icon: Users },
    { name: "Configuración", path: "/admin/configuracion", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1E3932] font-sans overflow-hidden">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#1E3932] text-white flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="h-16 flex items-center justify-between px-6 border-b border-[#006241]">
            <span className="text-xl font-bold tracking-wider">
              Amber<span className="text-[#A3E6CD]">Admin</span>
            </span>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden text-gray-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/admin"}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#006241] text-white"
                      : "text-gray-300 hover:bg-[#006241]/50 hover:text-white"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-[#006241]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/10 hover:text-red-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden w-full">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-bold">Panel de Control</h2>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-bold text-[#006241] border border-[#006241] hover:bg-[#006241] hover:text-white px-4 py-2 transition-colors"
          >
            <Store className="w-4 h-4" />
            <span className="hidden sm:block">Ver Tienda</span>
          </Link>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}