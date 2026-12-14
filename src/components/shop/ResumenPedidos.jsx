import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCarrito } from "../../hooks/useCarrito";
import { ShoppingBag } from "lucide-react";

function ResumenPedidos({ itemsCarrito, totalCarrito, onConfirmarPedido }) {
  const { estaAutenticado } = useAuth();
  const { setCarritoAbierto } = useCarrito();
  const navigate = useNavigate();

  const handleClickConfirmar = () => {
    if (!estaAutenticado) {
      setCarritoAbierto(false);
      navigate("/login");
      return;
    }
    onConfirmarPedido();
  };

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex-1">
        {itemsCarrito.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12">
            <ShoppingBag className="w-12 h-12 text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium">Tu carrito está vacío</p>
            <p className="text-sm text-gray-400 mt-1">
              Explora la carta y agrega algo.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {itemsCarrito.map((item) => (
              <li key={item.id} className="py-5 flex gap-4 items-center">
                <div className="w-16 h-20 bg-gray-100 flex items-center justify-center border border-gray-200 shrink-0">
                  <ShoppingBag className="w-6 h-6 text-gray-400" />
                </div>

                <div className="flex-1 flex flex-col">
                  <span className="font-bold text-[#1E3932] text-sm">
                    {item.nombreProducto}
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {item.nombreCategoria || "Sin categoría"}
                  </span>
                  <span className="text-sm font-medium text-gray-700 mt-2">
                    Cant: {item.cantidad}
                  </span>
                </div>

                <div className="flex flex-col items-end shrink-0">
                  <span className="font-bold text-[#006241]">
                    ${Number(item.subtotal || 0).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {itemsCarrito.length > 0 && (
        <div className="pt-6 border-t border-gray-300">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600 font-medium">Total a pagar:</span>
            <span className="text-2xl font-extrabold text-[#1E3932]">
              ${Number(totalCarrito || 0).toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleClickConfirmar}
            className="w-full text-white bg-[#006241] hover:bg-[#1E3932] font-semibold py-3 transition-colors rounded-none uppercase tracking-wide text-sm"
          >
            Confirmar Pedido
          </button>
        </div>
      )}
    </div>
  );
}

export default ResumenPedidos;