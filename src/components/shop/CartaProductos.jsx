import { useEffect, useState } from "react";
import { listarProductos } from "../../services/productosService";
import { Search, ShoppingBag, Loader2 } from "lucide-react";
import { obtenerListaCategorias } from "../../services/CategoriaService";

function CartaProductos({ onAgregar }) {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [buscando, setBuscando] = useState(false); 

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchDebounced, setSearchDebounced] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  useEffect(() => {
    obtenerListaCategorias().then(setCategorias).catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchDebounced(searchInput);
      setPage(0);
    }, 100);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let isMounted = true;

    const cargarData = async () => {
      setBuscando(true);

      try {
        const data = await listarProductos(
          page,
          10,
          searchDebounced,
          categoriaId,
        );
        if (isMounted) {
          setProductos(data.content);
          setTotalPages(data.totalPages);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
          setBuscando(false);
        }
      }
    };

    cargarData();
    return () => {
      isMounted = false;
    };
  }, [page, searchDebounced, categoriaId]);

  const generarPaginas = () => Array.from({ length: totalPages }, (_, i) => i);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-200 pb-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-[#1E3932]">
            Nuestra Carta
          </h2>
          <p className="text-gray-500 mt-2">Elige tus favoritos y disfruta.</p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar producto..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-10 pr-10 py-2 bg-transparent border-b-2 border-gray-300 text-sm focus:outline-none focus:border-[#006241] transition-colors rounded-none"
          />
          {buscando && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 text-[#006241] w-4 h-4 animate-spin" />
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setCategoriaId("");
            setPage(0);
          }}
          className={`px-4 py-2 text-sm font-medium transition-colors border ${
            !categoriaId
              ? "bg-[#006241] text-white border-[#006241]"
              : "bg-white text-gray-600 border-gray-300 hover:border-[#006241]"
          }`}
        >
          Todos
        </button>
        {categorias.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setCategoriaId(cat.id);
              setPage(0);
            }}
            className={`px-4 py-2 text-sm font-medium transition-colors border ${
              categoriaId === cat.id
                ? "bg-[#006241] text-white border-[#006241]"
                : "bg-white text-gray-600 border-gray-300 hover:border-[#006241]"
            }`}
          >
            {cat.nombre}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-[#006241]">
          <Loader2 className="w-8 h-8 animate-spin mb-4" />
          <p className="font-medium text-sm">Cargando productos...</p>
        </div>
      ) : (
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 transition-opacity duration-300 ${
            buscando ? "opacity-50" : "opacity-100"
          }`}
        >
          {productos.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-gray-200 flex flex-col justify-between group"
            >
              <div className="w-full h-32 bg-gray-50 flex items-center justify-center border-b border-gray-200 relative">
                <ShoppingBag className="w-8 h-8 text-gray-300" />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <span className="text-[10px] font-bold text-[#006241] uppercase tracking-wider mb-1">
                  {p.categoria?.nombre || "General"}
                </span>
                <h3 className="font-bold text-sm text-[#1E3932] leading-tight mb-3 line-clamp-2">
                  {p.nombre}
                </h3>
                <div className="mt-auto pt-2">
                  <span className="text-xl font-extrabold text-[#1E3932]">
                    ${p.precio.toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                disabled={p.stock === 0}
                onClick={() => onAgregar(p.id)}
                className="w-full py-2 bg-[#006241] text-white hover:bg-[#1E3932] transition-colors text-xs font-semibold uppercase tracking-wide disabled:bg-gray-300 rounded-none"
              >
                {p.stock === 0 ? "Agotado" : "Agregar"}
              </button>
            </div>
          ))}
        </div>
      )}

      {productos.length === 0 && !loading && (
        <div className="text-center py-20 text-gray-500 font-medium">
          No se encontraron productos para tu búsqueda.
        </div>
      )}

      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 pt-8">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1.5 border border-gray-300 text-gray-600 disabled:opacity-50 hover:bg-gray-50 text-sm rounded-none"
          >
            Anterior
          </button>
          {generarPaginas().map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              className={`w-8 h-8 flex items-center justify-center text-sm border transition-colors rounded-none ${
                page === num
                  ? "bg-[#006241] text-white border-[#006241]"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
              }`}
            >
              {num + 1}
            </button>
          ))}
          <button
            disabled={page >= totalPages - 1}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1.5 border border-gray-300 text-gray-600 disabled:opacity-50 hover:bg-gray-50 text-sm rounded-none"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
export default CartaProductos;
