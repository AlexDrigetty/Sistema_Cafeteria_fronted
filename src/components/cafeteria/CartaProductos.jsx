import { useEffect, useState } from "react";
import { listarProductos } from "../../services/productosService";

function CartaProductos({ onAgregar }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarData = async () => {
      try {
        const data = await listarProductos();
        setProductos(data);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      } finally {
        setCargando(false);
      }
    };
    cargarData();
  }, []);

  if (cargando) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm animate-pulse">Cargando carta de productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-amber-400 via-amber-200 to-amber-500 tracking-tight">
          Nuestra Carta Artesanal
        </h2>
        <p className="text-gray-400 text-sm mt-2">Selecciona tus favoritos y disfrútalos al instante</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {productos.map((p) => (
          <div 
            key={p.id} 
            className="group relative bg-[#1c1410] rounded-3xl p-1 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]"
          >
            <div className="absolute inset-0 rounded-3xl bg-linear-to-b from-amber-500/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative h-full bg-[#18110e] border border-[#2a1d17] group-hover:border-amber-500/40 rounded-[22px] overflow-hidden flex flex-col justify-between transition-colors duration-300">
              
              <div className="relative h-52 w-full bg-[#130d0a] overflow-hidden flex items-center justify-center">
                {p.imagen ? (
                  <img 
                    src={p.imagen} 
                    alt={p.nombre} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-b from-transparent via-[#1a120e]/50 to-[#18110e]">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500/60 group-hover:scale-110 group-hover:text-amber-400 group-hover:border-amber-500/40 transition-all duration-500">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6v13c1.168-.523 2.754-1 4.5-1s3.332.477 4.5 1m0-13c1.168-.523 2.754-1 4.5-1s3.332.477 4.5 1v13c-1.168-.523-2.754-1-4.5-1s-3.332.477-4.5 1" />
                      </svg>
                    </div>
                    <span className="text-[11px] font-semibold tracking-widest uppercase text-amber-500/40">AmberCafe</span>
                  </div>
                )}
                
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full shadow-lg">
                  <span className="text-sm font-black text-amber-400">
                    ${Number(p.precio || 0).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-100 group-hover:text-amber-300 transition-colors duration-300">
                    {p.nombre}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                    {p.descripcion || "Preparación artesanal con granos selectos y el toque exclusivo de la casa."}
                  </p>
                </div>

                <button
                  onClick={() => onAgregar(p.id)}
                  className="relative group/btn w-full overflow-hidden rounded-xl p-px font-semibold shadow-lg cursor-pointer"
                >
                  <span className="absolute inset-0 bg-linear-to-r from-amber-600 to-amber-500 group-hover/btn:from-amber-500 group-hover/btn:to-amber-400 transition-all duration-300" />
                  
                  <span className="relative flex items-center justify-center gap-2 px-4 py-3 rounded-[11px] bg-[#211711] group-hover/btn:bg-transparent text-amber-300 group-hover/btn:text-white font-bold text-sm tracking-wide transition-all duration-300 active:scale-[0.98]">
                    <span>Agregar al pedido</span>
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartaProductos;