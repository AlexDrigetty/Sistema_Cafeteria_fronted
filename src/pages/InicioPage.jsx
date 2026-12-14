import CartaProductos from "../components/shop/CartaProductos";
import { useCarrito } from "../hooks/useCarrito";

function InicioPage() {
  const { handleAgregarPedido } = useCarrito();
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <CartaProductos onAgregar={handleAgregarPedido} />
    </main>
  );
}

export default InicioPage;
