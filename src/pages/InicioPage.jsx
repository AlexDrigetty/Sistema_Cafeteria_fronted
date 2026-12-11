import CartaProductos from "../components/cafeteria/CartaProductos";
import { useCarrito } from "../hooks/useCarrito";

function InicioPage() {
  const { handleAgregarPedido } = useCarrito();
  return (
    <main className="max-w-6xl mx-auto px-6 py-8 text-black">
      <CartaProductos onAgregar={handleAgregarPedido} />
    </main>
  );
}

export default InicioPage;
