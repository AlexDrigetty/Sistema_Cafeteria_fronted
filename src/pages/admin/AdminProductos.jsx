import { useState, useEffect, useCallback } from "react";
import { ProductoModal } from "../../components/admin/ProductoModal";
import { EliminarProductoModal } from "../../components/admin/EliminarProductoModal";
import {
  Edit,
  Trash2,
  Plus,
  Search,
  Loader2,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { obtenerListaCategorias } from "../../services/CategoriaService";
import { obtenerProductos } from "../../services/Admin/adminProductoService";
import { getCategoryColor } from "../../utils/colores.js";

function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [cargando, setCargando] = useState(false);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);

  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      3500,
    );
  };

  useEffect(() => {
    let isMounted = true;
    obtenerListaCategorias()
      .then((data) => {
        if (isMounted) setCategorias(data);
      })
      .catch(console.error);
    return () => {
      isMounted = false;
    };
  }, []);

  const cargarProductos = useCallback(async () => {
    setCargando(true);
    try {
      const data = await obtenerProductos(page, 10, search, categoriaId);
      setProductos(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      showToast("Error al cargar productos", "error");
      throw error;
    } finally {
      setCargando(false);
    }
  }, [page, search, categoriaId]);

  useEffect(() => {
    let isMounted = true;
    const timer = setTimeout(() => {
      if (isMounted) cargarProductos();
    }, 0);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [cargarProductos]);

  const handleEliminado = (msg, type) => {
    showToast(msg, type);
    if (productos.length === 1 && page > 0) setPage(page - 1);
    else cargarProductos();
  };

  const generarPaginas = () => Array.from({ length: totalPages }, (_, i) => i);

  return (
    <div className="w-full animate-in fade-in duration-500 relative">
      <div className="fixed top-6 right-6 z-100 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-6 py-3 text-white font-bold shadow-lg flex items-center gap-2 ${
              t.type === "error" ? "bg-red-600" : "bg-[#006241]"
            }`}
          >
            {t.type === "error" ? (
              <AlertTriangle className="w-5 h-5" />
            ) : (
              <CheckCircle2 className="w-5 h-5" />
            )}
            {t.message}
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3932]">
            Gestión de Productos
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Administra el catálogo de la cafetería.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              className="pl-9 pr-10 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#006241] w-full sm:w-64 rounded-none"
            />
            {cargando && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 text-[#006241] w-4 h-4 animate-spin" />
            )}
          </div>

          <select
            value={categoriaId}
            onChange={(e) => {
              setCategoriaId(e.target.value);
              setPage(0);
            }}
            className="border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-[#006241] cursor-pointer rounded-none"
          >
            <option value="">Todas las categorías</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setProductoEditando(null);
              setModalAbierto(true);
            }}
            className="flex items-center gap-2 bg-[#006241] hover:bg-[#1E3932] text-white px-4 py-2 text-sm font-bold transition cursor-pointer rounded-none uppercase tracking-wide"
          >
            <Plus className="w-4 h-4" /> Nuevo
          </button>
        </div>
      </div>

      <div
        className={`bg-white border border-gray-200 transition-opacity duration-300 ${
          cargando ? "opacity-60 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-center text-sm text-gray-600 min-w-175">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-bold">
              <tr>
                <th className="px-6 py-4">Producto</th>
                <th className="px-6 py-4">Categoría</th>
                <th className="px-6 py-4">Precio</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {productos.length === 0 && !cargando ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-8 text-gray-500 font-bold uppercase"
                  >
                    No se encontraron productos.
                  </td>
                </tr>
              ) : (
                productos.map((prod) => (
                  <tr
                    key={prod.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-[#1E3932]">
                      {prod.nombre}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 text-xs font-bold uppercase ${getCategoryColor(
                          prod.categoria?.nombre,
                        )}`}
                      >
                        {prod.categoria?.nombre || "Sin categoría"}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-[#006241]">
                      ${prod.precio?.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-bold ${
                          prod.stock <= 10 ? "text-red-500" : "text-gray-700"
                        }`}
                      >
                        {prod.stock} un.
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() => {
                            setProductoEditando(prod);
                            setModalAbierto(true);
                          }}
                          className="text-blue-600 hover:text-blue-800 transition"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => setProductoAEliminar(prod)}
                          className="text-red-500 hover:text-red-700 transition"
                          title="Eliminar"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            disabled={page === 0 || cargando}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 border border-gray-300 text-sm font-bold text-gray-600 disabled:opacity-50 hover:bg-gray-50 cursor-pointer rounded-none"
          >
            Anterior
          </button>
          {generarPaginas().map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              className={`w-9 h-9 flex items-center justify-center text-sm font-bold border transition-colors rounded-none ${
                page === num
                  ? "bg-[#006241] text-white border-[#006241]"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
              }`}
            >
              {num + 1}
            </button>
          ))}
          <button
            disabled={page >= totalPages - 1 || cargando}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 border border-gray-300 text-sm font-bold text-gray-600 disabled:opacity-50 hover:bg-gray-50 cursor-pointer rounded-none"
          >
            Siguiente
          </button>
        </div>
      )}

      <ProductoModal
        key={productoEditando?.id || "nuevo"}
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        productoEditando={productoEditando}
        categorias={categorias}
        onGuardar={(msg) => {
          cargarProductos();
          showToast(msg);
        }}
      />
      <EliminarProductoModal
        producto={productoAEliminar}
        onCerrar={() => setProductoAEliminar(null)}
        onEliminado={handleEliminado}
      />
    </div>
  );
}
export default AdminProductos;