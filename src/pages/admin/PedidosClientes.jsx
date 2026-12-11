import { useState, useEffect, useCallback } from "react";
import { cambiarEstadoOrden, cargarPedidosClientes } from "../../services/adminService";
import { CheckCircle2, XCircle } from "lucide-react";

const ESTADOS_CONFIG = {
  PENDIENTE:      { label: "Pendiente", color: "bg-yellow-50 text-yellow-700 border-yellow-200", siguiente: ["PAGADO", "CANCELADO"] },
  PAGADO:         { label: "Pagado", color: "bg-blue-50 text-blue-700 border-blue-200", siguiente: ["EN_PREPARACION", "CANCELADO"] },
  EN_PREPARACION: { label: "En Preparación", color: "bg-orange-50 text-orange-700 border-orange-200", siguiente: ["LISTO", "CANCELADO"] },
  LISTO:          { label: "Listo", color: "bg-purple-50 text-purple-700 border-purple-200", siguiente: ["COMPLETADO", "CANCELADO"] },
  COMPLETADO:     { label: "Completado", color: "bg-green-50 text-green-700 border-green-200", siguiente: [] },
  CANCELADO:      { label: "Cancelado", color: "bg-red-50 text-red-700 border-red-200", siguiente: [] },
};

function PedidosClientes() {
  const [ordenes, setOrdenes] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarOrdenes = useCallback(async () => {
    try {
      const data = await cargarPedidosClientes();
      setOrdenes(data);
    } catch (error) {
      console.error("Error al cargar", error);
    } finally {
      setCargando(false);
    }
  }, []);

    useEffect(() => {
    const initCarga = async () => {
      await cargarOrdenes();
    };
    
    initCarga();
  }, [cargarOrdenes]);

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoOrden(id, nuevoEstado);
      cargarOrdenes();
    } catch (error) {
      console.error("Error al editar estado", error);
      cargarOrdenes();
    }
  };

  if (cargando) return <div className="text-slate-500 text-center mt-10">Cargando órdenes...</div>;

  return (
    <div className="w-full animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Gestión de Órdenes</h1>
        <p className="text-sm text-slate-500 mt-1">Administra y actualiza el estado de los pedidos.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Fecha</th>
              <th className="px-6 py-4">Cliente</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ordenes.map((orden) => {
              const config = ESTADOS_CONFIG[orden.estado] || ESTADOS_CONFIG.PENDIENTE;
              const esFinal = config.siguiente.length === 0;

              return (
                <tr key={orden.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">#{orden.id}</td>
                  <td className="px-6 py-4">{new Date(orden.fecha).toLocaleString()}</td>
                  <td className="px-6 py-4">{orden.cliente}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">${orden.total.toFixed(2)}</td>
                  
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${config.color}`}>
                      {config.label}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4">
                    {esFinal ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        {orden.estado === "COMPLETADO" ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <XCircle className="w-4 h-4 text-red-500" />}
                        Finalizada
                      </span>
                    ) : (
                      <select
                        value=""
                        onChange={(e) => handleCambiarEstado(orden.id, e.target.value)}
                        className="bg-white border border-slate-300 text-slate-700 text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                      >
                        <option value="" disabled>Cambiar estado a...</option>
                        {config.siguiente.map((estadoPermitido) => (
                          <option key={estadoPermitido} value={estadoPermitido}>
                            {ESTADOS_CONFIG[estadoPermitido].label}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PedidosClientes;