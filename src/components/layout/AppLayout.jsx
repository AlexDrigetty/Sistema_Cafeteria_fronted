import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import PanelLateral from "../ui/PanelLateral";
import ResumenPedidos from "../cafeteria/ResumenPedidos";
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
    <div className="bg-[#1a120b] min-h-screen">
      {mensajeExito && (
        <div className="fixed top-6 right-9 z-50 bg-green-600 p-4 text-white rounded-xl">
          {mensajeExito}
          <button onClick={() => setMensajeExito(null)} className="ml-4">
            ✕
          </button>
        </div>
      )}
      {mensajeError && (
        <div className="fixed top-20 right-9 z-50 bg-red-600 p-4 text-white rounded-xl">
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
