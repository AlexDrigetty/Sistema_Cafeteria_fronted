import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCarrito } from "../../hooks/useCarrito";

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
    <div className="text-white flex flex-col h-full justify-between">
      <div className="flex-1 flex flex-col">
        {itemsCarrito.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-12">
            <svg
              className="w-16 h-16 text-gray-600 mb-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <p className="text-gray-300 font-medium text-base">
              Aún no hay ningún pedido
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Explora la carta y agrega tus productos favoritos.
            </p>
          </div>
        ) : (
          <div className="space-y-4 overflow-y-auto">
            <ul className="divide-y divide-[#3e2c23]">
              {itemsCarrito.map((item) => (
                <li
                  key={item.id}
                  className="py-3 flex justify-between items-center"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-white">
                      {item.nombreProducto}
                    </span>
                    <span className="text-xs text-gray-400">
                      Cantidad: {item.cantidad}
                    </span>
                  </div>
                  <span className="font-bold text-amber-400">
                    ${Number(item.subtotal || 0).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {itemsCarrito.length > 0 && (
        <div className="border-t border-[#3e2c23] pt-4 mt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-300 font-medium">
              Pago total:
            </span>
            <span className="text-2xl font-extrabold text-amber-400">
              ${Number(totalCarrito || 0).toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleClickConfirmar}
            className="w-full text-white bg-green-600 hover:bg-green-700 font-semibold py-3 rounded-xl transition cursor-pointer shadow-lg active:scale-[0.98]"
          >
            Confirmar Pedido
          </button>
        </div>
      )}
    </div>
  );
}

export default ResumenPedidos;
