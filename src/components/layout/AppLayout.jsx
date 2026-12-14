import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import PanelLateral from "../ui/PanelLateral";
import ResumenPedidos from "../shop/ResumenPedidos";
import { useCarrito } from "../../hooks/useCarrito";

export function AppLayout() {
  const {
    carrito,
    carritoAbierto,
    setCarritoAbierto,
    cantidadTotalItems,
    handleConfirmarPedido,
    mensajeExito,
    setMensajeExito,
    mensajeError,
  } = useCarrito();

  return (
    <div className="bg-[#F8F9FA] min-h-screen font-sans">
      {mensajeExito && (
        <div className="fixed top-6 right-9 z-50 bg-[#006241] p-4 text-white rounded-xl shadow-lg flex items-center gap-4 animate-in slide-in-from-top-4">
          <span className="font-medium">{mensajeExito}</span>
          <button
            onClick={() => setMensajeExito(null)}
            className="hover:opacity-80"
          >
            ✕
          </button>
        </div>
      )}
      {mensajeError && (
        <div className="fixed top-20 right-9 z-50 bg-red-600 p-4 text-white rounded-xl shadow-lg">
          {mensajeError}
        </div>
      )}

      <Navbar
        cantidadItems={cantidadTotalItems}
        onAbrirCarrito={() => setCarritoAbierto(true)}
      />

      <Outlet />

      <PanelLateral
        abierto={carritoAbierto}
        onCerrar={() => setCarritoAbierto(false)}
        titulo="Tu Pedido"
      >
        <ResumenPedidos
          itemsCarrito={carrito?.items || []}
          totalCarrito={carrito?.total || 0}
          onConfirmarPedido={handleConfirmarPedido}
        />
      </PanelLateral>
    </div>
  );
}
