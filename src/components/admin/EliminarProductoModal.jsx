import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { eliminarProducto } from "../../services/Admin/adminProductoService";

export function EliminarProductoModal({ producto, onCerrar, onEliminado }) {
  const [cargando, setCargando] = useState(false);

  if (!producto) return null;

  const handleEliminar = async () => {
    setCargando(true);
    try {
      await eliminarProducto(producto.id);
      onEliminado("Producto eliminado correctamente");
      onCerrar();
    } catch (error) {
      onEliminado("Error al eliminar el producto", "error");
      onCerrar();
      throw error;
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-60 p-4" onClick={onCerrar}>
      <div className="bg-white border border-gray-300 w-full max-w-sm p-6 text-center animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-[#1E3932] mb-2">¿Eliminar producto?</h2>
        <p className="text-sm text-gray-500 mb-6">
          Estás a punto de eliminar <strong>{producto.nombre}</strong>. Esta acción no se puede deshacer.
        </p>
        <div className="flex gap-3">
          <button onClick={onCerrar} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-bold uppercase text-sm hover:bg-gray-50 transition rounded-none" disabled={cargando}>
            Cancelar
          </button>
          <button onClick={handleEliminar} className="flex-1 px-4 py-2 bg-red-600 text-white font-bold uppercase text-sm hover:bg-red-700 transition rounded-none" disabled={cargando}>
            {cargando ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}