import { useState } from "react"; 
import { crearProducto, actualizarProducto } from "../../services/Admin/adminProductoService";
import { X } from "lucide-react";

export function ProductoModal({ abierto, onCerrar, productoEditando, categorias, onGuardar }) {
  const [formData, setFormData] = useState({
    nombre: productoEditando?.nombre || "",
    precio: productoEditando?.precio || "",
    stock: productoEditando?.stock || "",
    categoriaId: productoEditando?.categoria?.id || "",
  });
  
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  if (!abierto) return null;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);
    
    try {
      const payload = {
        nombre: formData.nombre,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock),
        categoriaId: parseInt(formData.categoriaId)
      };

      if (productoEditando) {
        await actualizarProducto(productoEditando.id, payload);
        onGuardar("Producto actualizado correctamente");
      } else {
        await crearProducto(payload);
        onGuardar("Producto creado correctamente");
      }
      onCerrar();
    } catch (err) {
      if (err.response?.data?.erroresCampos) {
        setError(Object.values(err.response.data.erroresCampos).flat()[0]);
      } else {
        setError(err.response?.data?.mensaje || "Ocurrió un error inesperado.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onCerrar}>
      <div className="bg-white border border-gray-300 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
        
        <div className="flex justify-between items-center p-6 border-b border-gray-300">
          <h2 className="text-xl font-bold text-[#1E3932]">{productoEditando ? "Editar Producto" : "Nuevo Producto"}</h2>
          <button onClick={onCerrar} className="text-gray-400 hover:text-black"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 border-l-4 border-red-500">{error}</div>}

          <div>
            <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Nombre</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="w-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-[#006241] rounded-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Precio ($)</label>
              <input type="number" step="0.01" name="precio" value={formData.precio} onChange={handleChange} required className="w-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-[#006241] rounded-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Stock</label>
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} required className="w-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-[#006241] rounded-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1E3932] mb-2 uppercase tracking-wide">Categoría</label>
            <select name="categoriaId" value={formData.categoriaId} onChange={handleChange} required className="w-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-[#006241] rounded-none cursor-pointer">
              <option value="" disabled>Seleccione una categoría</option>
              {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>

          <div className="flex gap-3 border-t border-gray-200 mt-6 pt-6">
            <button type="button" onClick={onCerrar} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-bold hover:bg-gray-50 transition rounded-none uppercase">Cancelar</button>
            <button type="submit" disabled={cargando} className="flex-1 px-4 py-2 bg-[#006241] text-white text-sm font-bold hover:bg-[#1E3932] transition disabled:opacity-70 rounded-none uppercase">
              {cargando ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}